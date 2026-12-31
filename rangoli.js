// A rangoli like this is a line that loops around dots. Between two neighbouring dots the line either
// crosses (0), runs straight past both (1), or turns back (2). Change one and the whole line reroutes.
const D=[[1,0],[0,1],[-1,0],[0,-1]],m=n=>(n%4+4)%4
export function make(size,shape,seed){
  const c=(size-1)/2,dots=new Map(),edges=new Map()
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const a=Math.abs(x-c),b=Math.abs(y-c)
    if(shape==='diamond'?a+b<=c+.01:shape==='round'?a*a+b*b<=(c+.3)**2:true)dots.set(x+','+y,[x,y])
  }
  const id=(x,y,d)=>d===0?`${x},${y},h`:d===2?`${x-1},${y},h`:d===1?`${x},${y},v`:`${x},${y-1},v`
  for(const [x,y] of dots.values())for(const d of [0,1])if(dots.has((x+D[d][0])+','+(y+D[d][1])))edges.set(id(x,y,d),0)
  // the same edge turned a quarter each time, so every change keeps the pattern symmetric
  const orbit=k=>{let [x,y,t]=k.split(',');x=+x+(t==='h'?.5:0);y=+y+(t==='v'?.5:0);const out=new Set()
    for(let i=0;i<4;i++){[x,y]=[2*c-y,x];t=t==='h'?'v':'h';out.add(`${Math.floor(x)},${Math.floor(y)},${t}`)}
    return [...out].filter(e=>edges.has(e))}
  let s=seed;const rnd=()=>(s=s*16807%2147483647)/2147483647
  const done=new Set();for(const k of edges.keys()){if(done.has(k))continue;const r=rnd(),v=r<.7?0:r<.87?1:2;for(const e of orbit(k)){edges.set(e,v);done.add(e)}}
  return {size,dots,edges,orbit,id}
}
export function trace({dots,edges,id}){
  const used=new Set(),lines=[]
  for(const [x0,y0] of dots.values())for(let k0=0;k0<4;k0++){
    if(used.has(`${x0},${y0},${k0}`))continue
    let x=x0,y=y0,cw=1,from=k0;const pts=[]
    for(;;){
      const corner=cw>0?from:m(from-1),key=`${x},${y},${corner}`
      if(used.has(key))break
      used.add(key)
      const to=m(from+cw),d=D[to],nx=x+d[0],ny=y+d[1],state=dots.has(nx+','+ny)?edges.get(id(x,y,to)):2
      const side=D[m(to-cw)],on=D[m(to+cw)]
      if(state===2){const r=dots.has(nx+','+ny)?.4:.52;pts.push([x+d[0]*r,y+d[1]*r,on[0],on[1]]);from=to}
      else if(state===1){pts.push([x+d[0]*.5+side[0]*.36,y+d[1]*.5+side[1]*.36,d[0],d[1]]);x=nx;y=ny;from=m(to+2)}
      else{const q=Math.SQRT1_2;pts.push([x+d[0]*.5,y+d[1]*.5,(d[0]+on[0])*q,(d[1]+on[1])*q]);x=nx;y=ny;from=m(to+2);cw=-cw}
    }
    if(pts.length>1)lines.push(pts)
  }
  return lines.sort((a,b)=>b.length-a.length)
}
// evenly spaced points along the smooth closed line
export function sample(pts,step=.02){
  const out=[]
  pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),h=L*.42,n=Math.max(2,Math.round(L*1.1/step))
    const p=[[a[0],a[1]],[a[0]+a[2]*h,a[1]+a[3]*h],[b[0]-b[2]*h,b[1]-b[3]*h],[b[0],b[1]]]
    for(let j=0;j<n;j++){const t=j/n,u=1-t,w=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];out.push([0,1].map(q=>w.reduce((z,v,r)=>z+v*p[r][q],0)))}})
  return out
}
