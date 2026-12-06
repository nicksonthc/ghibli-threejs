import assert from 'node:assert/strict';
import { seededRandom,createTrack,studyState } from '../assets/lib/story-core.mjs';

const a=seededRandom(12),b=seededRandom(12),c=seededRandom(13);
const first=Array.from({length:100},()=>a());
assert.deepEqual(first,Array.from({length:100},()=>b()));
assert.notDeepEqual(first,Array.from({length:100},()=>c()));
assert(first.every(x=>x>=0&&x<1));
const scalar=createTrack([[0,2],[4,8],[9,5]]);
assert.equal(scalar(-1),2);assert.equal(scalar(2),5);assert.equal(scalar(20),5);
const vector=createTrack([[0,[0,0,0]],[2,[2,4,6]]]);
assert.deepEqual(vector(1),[1,2,3]);
const copy=vector(2);copy[0]=999;
assert.deepEqual(vector(2),[2,4,6]);
assert.throws(()=>createTrack([[1,0],[1,2]]));
assert.throws(()=>createTrack([[0,[1,2]],[1,[1]]]));
assert.throws(()=>scalar(NaN));
assert.throws(()=>studyState(Infinity));
assert.equal(studyState(-4).time,0);
assert.equal(studyState(500).time,18);
const before=studyState(11);studyState(0);studyState(18);
assert.deepEqual(studyState(11),before);
let previous=0;
for(let t=0;t<=18;t+=.05){
  const state=studyState(t);
  assert(state.thread>=previous);assert(state.dawn>=0&&state.dawn<=1);
  assert(Object.values(state).every(Number.isFinite));
  previous=state.thread;
}
console.log('PASS: seeded layout, track boundaries, invalid input, persistent reveal, deterministic seeking');
