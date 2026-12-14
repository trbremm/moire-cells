// CPU arena. Frozen eight-regulator listener from Creepy Crawlers, quiet-computer-001.
// Q1 junctions at 60 Hz with one paid count per active sender split two ways.
// Source 26 is junction hearing, 1..8 are last tick's regulator values.
const embryo={"gb":[-1.350639820098877,1.303268551826477,4.003900527954102,2.6552138328552246,0.8697635531425476,-1.7021602392196655,4.216799736022949,-8.0],"gw":[8.0,8.0,8.0,-8.0,-8.0,-8.0,8.0,-8.0,8.0,8.0,8.0,-8.0,-8.0,5.866645336151123,-8.0,-8.0,4.539745807647705,8.0,-8.0,7.745937347412109,-8.0,5.132075786590576,8.0,-3.6097443103790283],"gi":[27482,27482,2106,2106,2106,5251,5251,5251],"gx":[0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5],"gm":[0,0,0,0],"sg":[0,1.267506718635559,0.7131277753207222,0],"sh":[0,0,255,0]}
const TAU=Math.PI*2, limit=384
function listen(c,word){
  let x=0,y=0
  for(let i=0;i<3;i++) if(+word[i]){
    x+=Math.round(8*Math.cos(TAU*i/3))
    y+=Math.round(8*Math.sin(TAU*i/3))
  }
  const r=Math.hypot(x,y),[,theta,width]=embryo.sg
  const h=1-Math.exp(-r*Math.exp((Math.cos(Math.atan2(y,x)-theta)-1)/width**2)*60/(65536*16*.0002))
  c.g=c.g.map((old,i)=>{
    let v=embryo.gb[i]
    for(let k=0;k<3;k++){
      const s=embryo.gi[i]>>(5*k)&31
      v+=embryo.gw[3*i+k]*(s===26?h:c.g[s-1])
    }
    return old+(1/(1+Math.exp(-v))-old)/18
  })
  c.code=c.g.slice(5).map(v=>+(v>.5)).join('')
  return ['110','101','011'].indexOf(c.code)
}
function makeDish(seed=1){
  let n=seed
  const rand=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
  return {tick:0,tide:1,word:'100',auto:true,muted:false,rand,
    fruit:[[165,155],[640,165],[410,420]].map(([x,y])=>({x,y,burst:-100})),
    cells:['Pip','Rue','Fen','Mica'].map((name,i)=>({
      name,x:[285,510,260,540][i],y:[255,290,380,375][i],g:embryo.gx.slice(),id:i,
      vx:0,vy:0,dx:0,dy:0,angle:rand()*TAU,units:[],trail:[],meals:0,
      target:-1,code:'000',error:0,correction:0
    }))}
}
function current(x,y,tide){
  const u=(x-400)/104,v=(y-265)/93
  return [tide*(51*Math.sin(v)*Math.cos(u)+13*Math.cos(v*2)),tide*(-46*Math.cos(v)*Math.sin(u)+9*Math.sin(u*2))]
}
// Sparse spatial basis. Each new unit is centred on a visited place.
// A cell learns the difference between its commanded and actual velocity.
function adapt(c,tick,muted,frozen){
  const a=c.units
  if(!frozen && tick%18===0 && a.length<limit)
    a.push({x:c.x,y:c.y,u:0,v:0,w:0})
  let total=.08,u=0,v=0
  for(const p of a){
    const d=((p.x-c.x)**2+(p.y-c.y)**2)/4900
    p.w=d>=1?0:(1-d)**2
    total+=p.w
    u+=p.w*p.u
    v+=p.w*p.v
  }
  c.dx=muted?0:u/total
  c.dy=muted?0:v/total
  c.correction=Math.hypot(c.dx,c.dy)
}
// The arena uses stationary, individually switchable sources. Unlike the race,
// every cell receives a different word according to its own location.
export function makeArena() {
  const d = makeDish();
  delete d.rand; // No respawning fruit. The entire arena can be cloned for replay.
  d.cells.length = 2;
  d.fruit = [[260,195],[540,195],[400,365]].map(([x,y])=>({x,y,burst:-100}));
  return Object.assign(d,{arena:true,auto:false,word:'111',range:190,force:1,frozen:false});
}

export function addStem(d,x,y) {
  if (!d.arena || d.cells.length >= 4) return;
  const c = makeDish().cells.find(stem => !d.cells.some(o=>o.id===stem.id));
  d.cells.push(Object.assign(c,{x,y}));
}

export function sense(d,c) {
  if (!d.arena) return d.word;
  return d.fruit.map((f,i)=>Math.hypot(c.x-f.x,c.y-f.y)<=d.range ? d.word[i] : '0').join('');
}

function step(d){
  const t=++d.tick
  if(d.auto && t%960===0)d.word=['100','010','001','011','101','110'][Math.floor(t/960)%6]
  for(const c of d.cells){
    const word=sense(d,c)
    c.target=listen(c,word)
    if(t%3===0)adapt(c,t,d.muted,d.frozen)
    const f=d.fruit[c.target]
    // Steer only to a sensed beacon. If two are heard, head out of their overlap.
    const repel=d.arena && f && word[c.target]==='0'
    if(repel){
      const heard=d.fruit.filter((_,i)=>word[i]==='1')
      if(heard.length) c.angle=Math.atan2(c.y-heard.reduce((s,p)=>s+p.y,0)/heard.length,
                                         c.x-heard.reduce((s,p)=>s+p.x,0)/heard.length)
    }
    else if(f)c.angle=Math.atan2(f.y-c.y,f.x-c.x)+(d.arena?1.12:0)+.19*Math.sin(t*.046+c.id*2)
    else c.angle+=.018*(c.id%2?1:-1)
    const speed=f?66+c.id*2:22
    let ux=speed*Math.cos(c.angle)-c.dx,uy=speed*Math.sin(c.angle)-c.dy
    for(const o of d.cells)if(o!==c){
      const x=c.x-o.x,y=c.y-o.y,r=Math.hypot(x,y)||1
      if(r<42){ux+=x/r*(42-r)*3;uy+=y/r*(42-r)*3}
    }
    const scale=Math.max(1,Math.hypot(ux,uy)/118)
    ux/=scale;uy/=scale
    const [fx,fy]=current(c.x,c.y,d.tide*(d.force??1))
    const ox=c.x,oy=c.y
    c.x+=(ux+fx)/60;c.y+=(uy+fy)/60
    const mx=(c.x-ox)*60-ux,my=(c.y-oy)*60-uy
    c.vx=ux+mx;c.vy=uy+my
    c.error=Math.hypot(mx-c.dx,my-c.dy)
    if(t%3===0){
      if(!d.frozen)for(const p of c.units)if(p.w){
        p.u+=.19*p.w*(mx-p.u)
        p.v+=.19*p.w*(my-p.v)
      }
      c.trail.push([c.x,c.y]);if(c.trail.length>48)c.trail.shift()
    }
    c.x=Math.max(23,Math.min(777,c.x));c.y=Math.max(23,Math.min(507,c.y))
    if(!d.arena && f && Math.hypot(f.x-c.x,f.y-c.y)<29){
      c.meals++;c.last=t;f.burst=t;f.old=[f.x,f.y]
      for(let j=0;j<20;j++){
        f.x=64+d.rand()*672;f.y=60+d.rand()*410
        if(d.cells.every(o=>Math.hypot(o.x-f.x,o.y-f.y)>165)&&d.fruit.every(o=>o===f||Math.hypot(o.x-f.x,o.y-f.y)>85))break
      }
    }
  }
}

export { makeDish, step, listen, current, embryo, limit, TAU };
