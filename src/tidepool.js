import { makeArena, addStem, sense, makeDish, step, embryo, current, TAU } from './tidepool-model.js';
import { NEON } from './palette.js';

const arena = new URLSearchParams(location.search).get('go') === 'embryo';
const fresh = arena ? makeArena : makeDish;
document.title = (arena ? 'Embryo arena' : 'Tidepool') + ' · Moiré Cells';
const root = document.createElement('main');
root.id = 'pool';
root.innerHTML = `<style>
#pool { position:fixed; inset:0; overflow:auto; padding:18px max(14px, (100vw - 1300px)/2) 60px; background:radial-gradient(ellipse at top left,#062028,var(--bg) 62%); }
#pool * { box-sizing:border-box; }
#pool header,#pool .row,#pool nav { display:flex; align-items:center; gap:8px; flex-wrap:wrap }
#pool header,#pool .row { justify-content:space-between }
#pool header { margin-bottom:18px }
#pool h1,#pool h2 { margin:0; font-size:clamp(25px,4vw,40px); letter-spacing:.14em; text-transform:uppercase; color:#effdff; text-shadow:0 0 14px var(--neon-a) }
#pool h2 { font-size:19px }
#pool small,#pool a,#pool #reads { color:var(--neon); text-transform:uppercase; letter-spacing:.12em; font-size:12px }
#pool p { font:15px/1.45 system-ui; margin:9px 0 14px }
#pool .layout { display:grid; grid-template-columns:minmax(0,min(100% - 344px,132vh)) 320px; gap:24px; align-items:start; justify-content:center }
#stage { position:sticky; top:0; background:var(--bg); z-index:1 }
#pool canvas { position:static; height:auto; border:1px solid #25505b; border-radius:14px; background:#02070d }
#pool button { background:#09121c; color:var(--ink); border:1px solid #375161; border-radius:8px; padding:10px 12px; font:600 13px var(--mono); cursor:pointer }
#pool button:hover,#pool button[aria-pressed=true],#pool #pause { color:var(--neon); border-color:var(--neon); background:#08242e }
#pool section { border-bottom:1px solid var(--line); padding:0 0 12px; margin-bottom:16px }
#pool #signals button,#pool #names button { flex:1; padding:10px 6px }
#pool button:disabled { opacity:.45; cursor:default }
#pool label { display:grid; grid-template-columns:68px 1fr 54px; margin:9px 0; align-items:center }
#pool input { width:100%; accent-color:var(--neon) }
#pool output { text-align:right }
#pool #brain { margin:10px 0; cursor:auto; touch-action:auto }
#pool #bar { padding:10px 0 }
#pool #status,#pool #call { color:var(--epi); font:13px/1.6 var(--mono) }
@media(max-width:900px){
 #pool .layout { display:block }
 #pool aside { margin:auto; max-width:540px }
 #pool #stage { max-width:min(100%,65vh); margin:auto }
 #pool #brain { max-width:380px }
 #pool header { gap:10px }
}
</style>
<header><div><small><a href="?go=home">‹ Moiré Cells</a> &nbsp; / &nbsp; a brain nursery</small><h1>Tidepool</h1></div>
<nav><button id="pause">Pause</button><button id="speed">1× speed</button><button id="reset">Start over</button></nav></header>
<div class="layout"><div id="stage">
<canvas id="pond" width="1200" height="795" aria-label="Four stem cells chase lettered fruit. Drag a fruit or tap the pool to move the chosen fruit."></canvas>
<div class="row" id="bar"><span id="pool-hint">Drag a fruit or tap the pool to move the target.</span><span id="clock"></span></div>
</div><aside>
<section><div class="row"><small>Three signals</small><span id="reads"></span></div>
<p>The odd signal marks the fruit to chase. Flip one and give the cells two seconds to catch on.</p>
<nav id="signals"><button>A</button><button>B</button><button>C</button><button id="auto">Cycle</button></nav>
<p id="call"></p>
<button id="reverse">Reverse tide ↻</button>
</section>
<section><div class="row"><h2 id="who">Pip</h2><span id="count"></span></div>
<canvas id="brain" width="640" height="340" aria-label="Eight regulators and the selected cell’s learned map of the current"></canvas>
<nav id="names"><button>Pip</button><button>Rue</button><button>Fen</button><button>Mica</button></nav>
<p id="status"></p>
</section>
<section><small>Inside a stem cell</small>
<p>Eight regulators compare A with B, A with C and B with C. Their answers pick a fruit. When all three signals agree, the swimmers drift and explore.</p>
<p>Each trip grows a private map. Every dot remembers a push of water at that spot. Bright dots are helping steer right now. Reverse the tide once the map fills up and watch the drift error jump as the old predictions fail.</p>
<p>Four simulated cells, no division. Each keeps up to 384 memories. This CPU toy borrows the Moiré Cells signal rules and adds a steering reflex and a growing map.</p>
</section></aside></div>`;
if (arena) {
  const find = id => root.querySelector(id);
  find('h1').textContent = 'Embryo arena';
  find('#pond').setAttribute('aria-label','Drag a cell or a beacon. Tap open water to add a stem.');
  find('#auto').hidden = true;
  find('aside p').textContent = 'Switch beacons on or off. Each swimmer hears the circles it enters.';
  find('#reverse').insertAdjacentHTML('beforebegin',`
    <label>Range <input type="range" min="40" max="460" step="5" id="range"><output id="radius"></output></label>
    <label>Current <input type="range" min="0" max="2" step=".1" id="force"><output id="flow"></output></label>`);
  find('#reverse').insertAdjacentHTML('afterend',' <button id="freeze">Freeze learning</button>');
  find('#status').insertAdjacentHTML('afterend',`<nav><button id="forget">Clear map</button><button id="remove">Remove cell</button></nav>`);
  find('#bar').insertAdjacentHTML('afterend',`<nav><button id="save">Checkpoint</button><button id="restore" disabled>Restore</button><button id="step">Step 1 tick</button><span id="saved"></span></nav>`);
  find('section:last-child p').textContent = 'One signal draws the cell into a curl. Two push it out of the overlap. Three or none leave it exploring. The eight regulators take time to catch up.';
  find('section:last-child p:last-child').textContent = 'Keep one to four swimmers. A checkpoint holds the arena until you reload. Restore pauses it. Try reversing the current with learning frozen, then restore and try with learning on.';
}
document.body.replaceChildren(root);
document.body.dataset.stage = arena ? 'embryo' : 'tidepool';
window.__moireBooted = true;

const el = id => document.getElementById(id);
const pond = el('pond'), ctx = pond.getContext('2d'), b = el('brain').getContext('2d');
const colors = [4,2,1,5].map(i => NEON.job[i].join(','));
const white = '226,248,255', letters = 'ABC';
let saved, moving=null;
let d=fresh(), chosen = 0, paused = false, speed = 1, drag = -1;
const tint = (rgb,a) => 'rgba('+rgb+','+a+')';

function circle(g,x,y,r,color,fill=false) {
  g.beginPath();
  g.arc(x,y,r,0,TAU);
  if (fill) { g.fillStyle=color; g.fill(); }
  else { g.strokeStyle=color; g.stroke(); }
}
function line(g,x,y,u,v,col) {
  g.beginPath(); g.moveTo(x,y); g.lineTo(u,v); g.strokeStyle=col; g.stroke();
}
function label(g,str,x,y,size=15) {
  const scale = g === ctx && pond.clientWidth < 550 ? 1.4 : 1;
  g.font='bold '+size*scale+'px monospace';
  g.textAlign='center';
  g.fillStyle='#edfcff';
  g.fillText(str,x,y);
}
function halo(x,y,r,col,a) {
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,tint(col,a));
  gradient.addColorStop(1,tint(col,0));
  circle(ctx,x,y,r,gradient,true);
}

// Cache the interference pattern and streamlines. Only the tracer tips move.
const bed=document.createElement('canvas');
bed.width=pond.width; bed.height=pond.height;
const bg=bed.getContext('2d');
bg.scale(1.5,1.5);
bg.fillStyle='#030811';
bg.fillRect(0,0,800,530);
for (let i=0;i<2;i++) {
  bg.save();
  bg.translate(400,265);
  bg.rotate(i*.09);
  for (let j=-54;j<=54;j++) for (let k=-46;k<=46;k++)
    circle(bg,11*k+5.5*(j%2),9.53*j,.85,tint(colors[i],.18),true);
  bg.restore();
}
const tracers=[];
for (let i=0;i<90;i++) {
  let x=(i*179.53)%800, y=(i*71.37)%530;
  bg.beginPath(); bg.moveTo(x,y);
  for (let j=0;j<110;j++) {
    const [u,v]=current(x,y,1);
    if (j%25===0) tracers.push([x,y,u,v]);
    x+=u*.055; y+=v*.055;
    bg.lineTo(x,y);
  }
  bg.strokeStyle=tint(colors[0],.075); bg.stroke();
}
function draw() {
  ctx.setTransform(1.5,0,0,1.5,0,0);
  ctx.drawImage(bed,0,0,800,530);
  const t=d.tick/60,focus=d.cells[chosen];
  ctx.lineWidth=1;
  tracers.forEach(([x,y,u,v],i)=>{
    const f=((t*.6+i*.618)%1)-.5;
    if(d.force===0)return;
    const h=f*d.tide*(d.force??1);
    line(ctx,x+h*u,y+h*v,x+(h+.13)*u,y+(h+.13)*v,tint(white,.4*(1-4*f*f)));
  });
  d.fruit.forEach(({x,y,old,burst},i)=>{
    const on=arena ? d.word[i]==='1' : i===focus.target, age=d.tick-burst;
    const col=arena ? NEON.band[i+1].join(',') : NEON.core.join(',');
    if(arena && on){
      circle(ctx,x,y,d.range,tint(col,.055),true);
      circle(ctx,x,y,d.range,tint(col,.65));
    }
    if (age<45) circle(ctx,...old,14+age,tint(col,1-age/45));
    halo(x,y,on?68:34,col,on?.58:.19);
    if (on) for (let k=0;k<2;k++)
      circle(ctx,x,y,32+k*8+4*Math.sin(5*t),tint(col,.8-.4*k));
    for (let k=0;k<8;k++) {
      const a=k*TAU/8+t*.3;
      circle(ctx,x+17*Math.cos(a),y+17*Math.sin(a),3.7,tint(col,on?1:.45),true);
    }
    circle(ctx,x,y,13,'#05211c',true);
    circle(ctx,x,y,13,tint(col,.9));
    label(ctx,letters[i],x,y+6,18);
  });
  for (const c of d.cells) {
    const col=colors[c.id],{x,y}=c;
    for (let i=1;i<c.trail.length;i++) {
      ctx.lineWidth=1+i*.075;
      line(ctx,...c.trail[i-1],...c.trail[i],tint(col,i*.012));
    }
    ctx.save(); ctx.translate(x,y); ctx.rotate(Math.atan2(c.vy,c.vx));
    halo(0,0,42,col,.48);
    ctx.lineWidth=1.2;
    if (c===focus) circle(ctx,0,0,27,tint(white,.7));
    for (let k=-1;k<=1;k++) {
      ctx.beginPath(); ctx.moveTo(-11,k*5);
      for (let j=1;j<=14;j++) ctx.lineTo(-11-3*j,k*(5+j*.7)+Math.sin(j*.52-t*8+k)*j*.5);
      ctx.strokeStyle=tint(col,.8); ctx.stroke();
    }
    ctx.scale(1.15,.88);
    circle(ctx,0,0,17,'#05101c',true);
    ctx.shadowColor=tint(col,.98); ctx.shadowBlur=6;
    ctx.lineWidth=1.8;
    circle(ctx,0,0,17,tint(col,1));
    circle(ctx,0,0,14,tint(col,.45));
    circle(ctx,1,0,5,tint(col,.8),true);
    for(let i=0;i<8;i++) circle(ctx,10*Math.cos(i*TAU/8),10*Math.sin(i*TAU/8),
      .7+1.6*c.g[i],tint(white,.35+.65*c.g[i]),true);
    ctx.restore();
    label(ctx,c.name+(d.tick-c.last<50?' +1':''),x,y<42?y+42:y-31);
  }
  b.setTransform(2,0,0,2,0,0);
  b.clearRect(0,0,320,170);
  const nodes=[[24,55],[24,109],[58,39],[58,82],[58,125],[94,39],[94,82],[94,125]];
  nodes.forEach(([x,y],i)=>{
    for(let j=0;j<3;j++){
      const q=nodes[(embryo.gi[i]>>(5*j)&31)-1];
      if(q) line(b,...q,x,y,tint(white,.34));
    }
  });
  const col=colors[focus.id];
  nodes.forEach(([x,y],i)=>{
    circle(b,x,y,9,tint(col,.12+.88*focus.g[i]),true);
    circle(b,x,y,9,tint(col,.8));
  });
  line(b,119,17,119,150,tint(white,.26));
  for (const p of focus.units) {
    const x=129+p.x*.22,y=17+p.y*.23;
    line(b,x,y,x+p.u*.12,y+p.v*.12,tint(col,.4+p.w*.6));
    circle(b,x,y,1.4+p.w*2,p.w>.1?tint(white,1):tint(col,.7),true);
  }
  circle(b,129+focus.x*.22,17+focus.y*.23,7,tint(white,1));
  label(b,'Comparisons',60,156,12); label(b,'Current memory',218,156,12);
  el('clock').textContent=(arena ? d.tick+' ticks' : Math.floor(t)+' s')+' · '+d.cells.length+(d.cells.length===1?' cell':' cells')
  el('count').textContent=(8+focus.units.length)+' / 392 units'
  el('who').textContent=focus.name
  el('reads').textContent=sense(d,focus)+' → '+focus.code
  el('call').textContent=(focus.target<0?'Exploring':'Chasing '+letters[focus.target])+' · '+(d.auto?'next signal in '+Math.ceil(16-t%16)+' s':'manual signals')
  el('status').textContent=focus.meals+' fruit caught · '+focus.units.length+' memories · '+Math.round(focus.error)+' px/s drift error'
  if(arena){
    el('status').textContent=focus.units.length+' memories · '+Math.round(focus.error)+' px/s drift error'
    el('call').textContent='Local input → comparisons · '+(d.frozen?'map frozen':'learning')
    el('range').value=d.range
    el('radius').textContent=d.range+' px'
    el('force').value=d.force
    el('flow').textContent=(d.tide*d.force).toFixed(1)+'×'
    el('freeze').setAttribute('aria-pressed',d.frozen)
    el('remove').disabled=d.cells.length===1
    el('reverse').textContent='Reverse tide '+(d.tide>0?'↻':'↺')
    el('pool-hint').textContent=d.cells.length===4?'Four-cell limit. Drag a cell or beacon.':'Drag cells or beacons. Tap open water to add a stem.'
    Array.from(el('names').children).forEach((btn,i)=>{
      btn.hidden=!d.cells[i]
      if(d.cells[i])btn.textContent=d.cells[i].name
    })
  }
  Array.from(el('signals').children).forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',i===3?d.auto:d.word[i]==='1')
    if(i<3)btn.textContent=letters[i]+' '+d.word[i]
  })
  Array.from(el('names').children).forEach((btn,i)=>btn.setAttribute('aria-pressed',chosen===i))
}
function toggle(){paused=!paused;el('pause').textContent=paused?'Resume':'Pause'}
el('pause').onclick=toggle
el('speed').onclick=()=>{speed=speed===4?1:speed*2;el('speed').textContent=speed+'× speed'}
el('reset').onclick=()=>{d=fresh();chosen=0;drag=-1;moving=null;acc=0;if(paused)toggle();el('reverse').textContent='Reverse tide ↻';draw()}
el('reverse').onclick=()=>{d.tide*=-1;el('reverse').textContent='Reverse tide '+(d.tide>0?'↻':'↺');draw()}
el('auto').onclick=()=>{d.auto=!d.auto;draw()}
for(let i=0;i<4;i++){
  el('names').children[i].onclick=()=>{chosen=i;draw()}
  if(i<3)el('signals').children[i].onclick=()=>{
    d.auto=false;const w=d.word.split('');w[i]=1-w[i];d.word=w.join('');draw()
  }
}
if(arena){
  for(const id of ['range','force']) el(id).oninput=e=>{d[id]=Number(e.target.value);draw()}
  el('freeze').onclick=()=>{d.frozen=!d.frozen;draw()}
  el('save').onclick=()=>{
    saved=structuredClone({d,chosen})
    el('saved').textContent='Saved tick '+d.tick
    el('restore').disabled=false
  }
  el('restore').onclick=()=>{
    if(!paused)toggle()
    const restored=structuredClone(saved)
    d=restored.d;chosen=restored.chosen
    acc=0;moving=null;drag=-1;draw()
  }
  el('step').onclick=()=>{if(!paused)toggle();step(d);draw()}
  el('forget').onclick=()=>{
    Object.assign(d.cells[chosen],{units:[],dx:0,dy:0,correction:0})
    draw()
  }
  el('remove').onclick=()=>{
    if(d.cells.length>1)d.cells.splice(chosen,1)
    chosen=0;moving=null;draw()
  }
}
function point(e){
  const r=pond.getBoundingClientRect()
  return [(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*530/r.height]
}
pond.onpointerdown=e=>{
  const [x,y]=point(e),near=o=>Math.hypot(x-o.x,y-o.y)<31
  if(arena){
    const i=d.cells.findIndex(near)
    if(i>=0){chosen=i;moving=d.cells[i]}
    else moving=d.fruit.find(near)
    if(!moving && d.cells.length<4){
      addStem(d,x,y);chosen=d.cells.length-1;moving=d.cells[chosen]
    }
    if(moving){pond.setPointerCapture(e.pointerId);pond.onpointermove(e)}
    return
  }
  drag=d.fruit.findIndex(near)
  if(drag<0){
    const cell=d.cells.find(near)
    if(cell){chosen=d.cells.indexOf(cell);draw();return}
    drag=d.cells[chosen].target
    if(drag<0)return
  }
  pond.setPointerCapture(e.pointerId);pond.onpointermove(e)
}
pond.onpointermove=e=>{
  if(!moving && drag<0)return
  const [x,y]=point(e)
  if(moving?.trail)moving.trail.length=0
  Object.assign(moving || d.fruit[drag],{x:Math.max(33,Math.min(x,767)),y:Math.max(33,Math.min(y,497))});draw()
}
pond.onlostpointercapture=()=>{drag=-1;moving=null}
let prev=0,acc=0
function frame(now){
  if(now-prev>=32){
    if(!paused&&!document.hidden){
      acc+=Math.min(100,now-prev)*.06*speed
      while(acc>=1){step(d);acc--}
      draw()
    }
    prev=now
  }
  requestAnimationFrame(frame)
}
draw();requestAnimationFrame(frame)
