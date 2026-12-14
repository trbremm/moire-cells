import { makeArena, addStem, sense, step } from '../src/tidepool-model.js';
import assert from 'node:assert/strict';

const d = makeArena();
assert.notEqual(sense(d,d.cells[0]),sense(d,d.cells[1]));
for (const x of [100,350,600]) addStem(d,x,400);
assert.equal(d.cells.length,4);
const advance = (world,n) => { for(let i=0;i<n;i++) step(world); };
advance(d,600);
const replay = structuredClone(d);
const frozen = structuredClone(d);
frozen.frozen = true;
const memory = world => world.cells.map(c=>c.units.map(({x,y,u,v})=>[x,y,u,v]));
const before = memory(frozen);
for(const world of [d,replay,frozen]){
  world.tide = -1;
  advance(world,1200);
}
assert.deepEqual(d,replay);
assert.deepEqual(before,memory(frozen));
assert.notDeepEqual(d.cells.map(c=>c.x),frozen.cells.map(c=>c.x));
advance(d,6000);
assert(d.cells.every(c=>c.units.length===384 && Number.isFinite(c.x+c.y)));
console.log('Arena replay, learning freeze and limits passed');
