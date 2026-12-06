import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const args=process.argv.slice(2), options={};
for(let i=0;i<args.length;i+=2){
  if(!args[i].startsWith('--') || !args[i+1]) throw new Error('Use --key value arguments');
  options[args[i].slice(2)]=args[i+1];
}
const url=new URL(options.url || 'http://127.0.0.1:8000/starter/');
if(!['http:','https:'].includes(url.protocol) || !['localhost','127.0.0.1','[::1]'].includes(url.hostname)){
  throw new Error('Capture expects a local HTTP scene');
}
url.searchParams.set('capture','1');url.searchParams.set('still','0');
const out=path.resolve(options.out || './threadbound-captures');
const times=(options.times || '0,6,12,18').split(',').map(Number);
const width=Number(options.width || 1440),height=Number(options.height || 900);
if(times.some(t=>!Number.isFinite(t)||t<0)||!times.length||
  !Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1) throw new Error('Invalid capture dimensions or times');
const require=createRequire(path.resolve(process.cwd(),'package.json'));
let modulePath;
try {modulePath=process.env.PLAYWRIGHT_MODULE || require.resolve('playwright');}
catch {throw new Error('Install playwright in the working project, or set PLAYWRIGHT_MODULE to its module entry file');}
const pw=await import(pathToFileURL(modulePath).href);
const chromium=pw.chromium || pw.default.chromium;
const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH}:{})});
const report={url:url.href,width,height,frames:[],errors:[]};
try {
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  page.on('pageerror',e=>report.errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text());});
  page.on('requestfailed',r=>report.errors.push(r.url()+': '+r.failure()?.errorText));
  page.on('response',r=>{if(r.status()>=400)report.errors.push(r.status()+' '+r.url());});
  await page.goto(url.href,{waitUntil:'networkidle',timeout:60000});
  await page.waitForFunction(()=>window.threadbound?.getState(),null,{timeout:30000});
  await fs.mkdir(out,{recursive:true});
  for(const t of times){
    const state=await page.evaluate(t=>{
      const api=window.threadbound; api.seek(t);
      return {...api.getState(),calls:api.renderer.info.render.calls,triangles:api.renderer.info.render.triangles};
    },t);
    const filename='frame-'+t.toFixed(3).replace('.','-')+'.png';
    await page.screenshot({path:path.join(out,filename)});
    report.frames.push({requestedTime:t,file:filename,...state});
  }
  // Sample one time again after visiting a different time. Compare actual canvas pixels.
  const repeat=times[Math.floor(times.length/2)];
  report.seekReproducible=await page.evaluate(t=>{
    const api=window.threadbound;
    api.seek(t);const a=api.renderer.domElement.toDataURL();
    api.seek(t===0 ? api.duration : 0);
    api.seek(t);return a===api.renderer.domElement.toDataURL();
  },repeat);
  if(!report.seekReproducible)report.errors.push('Repeated seek changed the image');
  // Compare chronological playback state with a paused sampled frame.
  await page.evaluate(()=>{window.threadbound.seek(0);window.threadbound.play();});
  await page.waitForTimeout(350);
  const advanced=await page.evaluate(()=>{window.threadbound.pause();return window.threadbound.getState().time;});
  report.playbackAdvanced=advanced>0;
  if(!report.playbackAdvanced)report.errors.push('Playback did not advance');
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
  if(report.errors.length)throw new Error(report.errors.join('\n'));
  console.log(JSON.stringify({out,frames:report.frames.length,seekReproducible:report.seekReproducible,playbackAdvanced:report.playbackAdvanced}));
} finally {await browser.close();}
