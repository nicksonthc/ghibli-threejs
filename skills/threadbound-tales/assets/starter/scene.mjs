import * as THREE from 'three';
import { createTextileKit } from '../lib/textile-kit.mjs';
import { studyState, ease, seededRandom, clamp } from '../lib/story-core.mjs';

const query = new URLSearchParams(location.search);
if (query.has('capture')) document.body.classList.add('capture');
const errorBox = document.querySelector('#error');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
} catch (error) {
  errorBox.style.display = 'block';
  errorBox.textContent = 'This scene needs WebGL 2. ' + error.message;
  throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.body.prepend(renderer.domElement);
renderer.domElement.setAttribute('aria-label', 'A felt fox watches a golden thread reveal a stitched sunrise in a quilted forest.');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#687b8b');
scene.fog = new THREE.FogExp2('#687b8b', .025);
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .1, 100);
const fill = new THREE.HemisphereLight('#e6e1ce', '#345747', 2);
scene.add(fill);
const sun = new THREE.DirectionalLight('#ffd59c', 3.5);
sun.position.set(-4, 8, 3); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = sun.shadow.camera.bottom = -11;
sun.shadow.camera.right = sun.shadow.camera.top = 11;
sun.shadow.normalBias = .025; sun.shadow.bias = -.00015;
sun.shadow.radius = 4;
scene.add(sun, sun.target);
const kit = createTextileKit(THREE), random = seededRandom(47);
const quilt = kit.quilt(22, 24);
scene.add(quilt.group);

const hero = kit.fox();
hero.group.position.set(-1.65, quilt.height(-1.65, 2.3), 2.3);
hero.group.rotation.y = .48; scene.add(hero.group);
const trees = [];
for (let i = 0; i < 12; i++) {
  const tree = kit.tree(i * 32 + 8);
  const side = i % 2 ? -1 : 1;
  tree.position.set(side * (3.5 + random() * 4), 0, -8 + random() * 12);
  tree.position.y = quilt.height(tree.position.x, tree.position.z);
  tree.scale.setScalar(.8 + random() * .7); scene.add(tree);
  trees.push(tree);
}
for (let i = 0; i < 26; i++) {
  const item = kit.leaf(i % 3 ? '#75946a' : '#b79c67', .25 + random() * .3);
  const x = (random() - .5) * 15, z = (random() - .5) * 16;
  item.position.set(x, quilt.height(x, z) + .04, z);
  item.rotation.set(-.35, random() * Math.PI, (random() - .5) * .8); scene.add(item);
}

const pathPoints = Array.from({length:70}, (_,i) => {
  const t = i / 69, z = 2.5 - t * 12;
  const x = -.9 + Math.sin(t * Math.PI * 2) * 1.6 + t;
  return [x, quilt.height(x, z) + .07, z];
});
const thread = kit.thread(pathPoints, .032); scene.add(thread.object);
const endLight = new THREE.PointLight('#ffbd62', 0, 2.5, 2); scene.add(endLight);

const sunrise = new THREE.Group();
sunrise.position.set(1.3, .8, -10.8);
const gold = kit.cloth('#e3ac54', 4, {emissive:'#f1ad40',emissiveIntensity:.8});
const arcs = [];
for (let i = 0; i < 6; i++) {
  const radius = 1 + i * .11;
  const points = Array.from({length:80},(_,j)=>{
    const a = Math.PI * j / 79;
    return [-Math.cos(a) * radius, Math.sin(a) * radius, 0];
  });
  const arc = kit.stitches(kit.curve(points), 54, .019, gold);
  sunrise.add(arc); arcs.push(arc);
}
scene.add(sunrise);
const cloudMaterial = kit.cloth('#e4d5bd', 4);
for (let i=0;i<5;i++){
  const cloud = new THREE.Group();
  for(let j=0;j<4;j++) kit.puff(cloud,cloudMaterial,[(j-1.5)*.6,Math.sin(j)*.15,0],[.65,.3+random()*.2,.4]);
  cloud.position.set(-8+i*3.8,4.2+random(),-10-random()*3); scene.add(cloud);
}

let current = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let anchorTime = performance.now(), anchorFilm = 0, state;
const playButton=document.querySelector('#play'), timeOutput=document.querySelector('#time');
const dusk=new THREE.Color('#566c83'), dawn=new THREE.Color('#d7ad91');
function renderAt(time) {
  state = studyState(time); current = state.time;
  hero.body.scale.y = .64 * (1 + state.breath);
  hero.head.rotation.y = state.headTurn;
  hero.eyes.forEach(eye => eye.scale.y = .065 * (1 - .96 * state.blink));
  hero.scarf.rotation.y = Math.sin(current * 1.2) * .035;
  const tip = thread.setProgress(state.thread); endLight.position.copy(tip).add(new THREE.Vector3(0,.12,0));
  endLight.intensity = state.thread > 0 ? .65 : 0;
  arcs.forEach((arc,i) => { arc.count = Math.floor(54 * ease((state.dawn - i * .045) / .7)); });
  sunrise.visible = state.dawn > 0;
  sun.intensity = 1.8 + state.dawn * 2.2;
  sun.color.set('#ffd59c'); fill.intensity = 1.4 + state.dawn * .6;
  scene.background.copy(dusk).lerp(dawn, state.dawn); scene.fog.color.copy(scene.background);
  const portrait = camera.aspect < .8;
  camera.fov = portrait ? 55 : 40; camera.updateProjectionMatrix();
  const move = ease(current / 18);
  camera.position.set(portrait ? .4 : 6.2 - move*.6, portrait ? 4.2 : 4.6, portrait ? 12 : 10.4 - move*.5);
  camera.lookAt(portrait ? -.4 : -.15, 1.05, -1.9);
  renderer.render(scene, camera);
  timeOutput.value = current.toFixed(1) + ' / 18s';
  playButton.textContent = playing ? 'Pause' : 'Play';
  return {...state};
}
function pause() { playing = false; renderAt(current); }
function play() {
  if (current >= 18) current=0;
  anchorFilm=current; anchorTime=performance.now(); playing=true; renderAt(current);
}
function seek(time) {
  if (!Number.isFinite(time)) throw new Error('Time must be finite');
  playing=false; return renderAt(clamp(time,0,18));
}
playButton.addEventListener('click',()=>playing ? pause() : play());
document.querySelector('#replay').addEventListener('click',()=>{current=0;play();});
addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(2600000/(innerWidth*innerHeight))));
  renderer.setSize(innerWidth,innerHeight);renderAt(current);
});
renderer.domElement.addEventListener('webglcontextlost',event=>{
  event.preventDefault();playing=false;errorBox.style.display='block';
  errorBox.textContent='The graphics context was interrupted. Reload to continue.';
});
window.threadbound = {
  duration:18, seek, renderAt, play, pause, renderer,
  getState:()=>({...state,playing}),
};
if(query.has('still')) seek(Number(query.get('still')) || 0); else renderAt(0);
renderer.setAnimationLoop(now=>{
  if(playing){
    renderAt(Math.min(18,anchorFilm+(now-anchorTime)/1000));
    if(current>=18){playing=false;renderAt(18);}
  }
});
addEventListener('pagehide',()=>{renderer.setAnimationLoop(null);kit.dispose();renderer.dispose();},{once:true});
