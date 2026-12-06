import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require=createRequire(path.resolve(process.cwd(),'package.json'));
const entry=process.env.PLAYWRIGHT_MODULE || require.resolve('playwright');
const pw=await import(pathToFileURL(entry).href);
const browser=await (pw.chromium || pw.default.chromium).launch({
  headless:true,...(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH}:{}),
});
try {
  const page=await browser.newPage();
  const errors=[];
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('pageerror',e=>errors.push(e.message));
  const file=path.resolve(process.argv[2] || 'assets/starter/index.html');
  await page.goto(pathToFileURL(file).href);
  const hint=await page.locator('#error').innerText();
  assert.match(hint,/local (HTTP )?server/i,'Direct file opening must explain how to launch the local server. Observed errors: '+errors.join('; '));
  assert(await page.locator('#error').isVisible(),'Launch instructions must be visible');
  assert.equal(await page.evaluate(()=>Boolean(window.threadbound)),false);
  assert.equal(errors.length,0,'File mode must avoid blocked module requests');
  const url=process.argv[3] || 'http://127.0.0.1:8000/starter/';
  await page.goto(url+'?still=9');
  await page.waitForFunction(()=>Boolean(window.threadbound),null,{timeout:30000});
  assert(await page.locator('canvas').isVisible(),'HTTP mode must render a canvas');
  assert.equal(await page.evaluate(()=>window.threadbound.getState().time),9);
  assert.equal(errors.length,0,'HTTP startup must be clean');
  await page.route('**/three.module.js',route=>route.abort());
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#error').textContent.includes('npm install'));
  assert(await page.locator('#error').isVisible(),'Dependency failures must explain recovery');
  console.log('PASS: file launch guidance, HTTP scene startup, visible dependency-error recovery');
} finally {await browser.close();}
