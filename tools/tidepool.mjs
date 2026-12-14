import { strict as assert } from 'node:assert';
import { makeDish, step, listen, limit } from '../src/tidepool-model.js';
import { readFileSync } from 'node:fs';
const expected = JSON.parse(readFileSync(new URL('../experiments/conditions/tidepool/replay.json', import.meta.url)));
const words=Array.from({length:8},(_,i)=>i.toString(2).padStart(3,'0'))
for(const w of words)for(const v of words){
  const c=makeDish().cells[0]
  for(let i=0;i<480;i++)listen(c,w)
  for(let i=0;i<240;i++)listen(c,v)
  assert.equal(c.code,''+(v[0]^v[1])+(v[0]^v[2])+(v[1]^v[2]))
}
function run(seed,muted){
  const d=makeDish(seed)
  d.muted=muted
  let sum=0
  for(let t=0;t<7200;t++){
    step(d)
    if(t>=3600)sum+=d.cells.reduce((s,c)=>s+c.error,0)
  }
  assert.equal(d.cells.length,4)
  for(const c of d.cells)assert(c.units.length===limit&&Number.isFinite(c.x+c.y))
  return {seed,muted,meals:d.cells.map(c=>c.meals),error:sum/14400,units:8+d.cells[0].units.length}
}
const results=[1,2,3].map(seed=>[run(seed,false),run(seed,true)])
const a=makeDish(),b=makeDish()
b.word='010'
for(let t=0;t<240;t++){step(a);step(b)}
assert(a.cells.every((c,i)=>c.target===0&&b.cells[i].target===1&&Math.abs(c.x-b.cells[i].x)>100))
console.log(JSON.stringify(results,null,2))
for (const [i,pair] of results.entries()) {
  for (const [j,run] of pair.entries()) {
    const baseline = expected[i][j];
    assert.deepEqual(run.meals, baseline.meals);
    assert.equal(run.units, baseline.units);
    assert(Math.abs(run.error - baseline.error) < 1e-6);
  }
}
