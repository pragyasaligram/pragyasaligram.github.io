import {make,trace,sample} from './rangoli.js'
const calm=matchMedia('(prefers-reduced-motion: reduce)')
for(const canvas of document.querySelectorAll('canvas[data-rangoli]')){
  const ctx=canvas.getContext('2d'),spec=JSON.parse(canvas.dataset.rangoli),count=document.querySelector('#count')
  let k=make(...spec),run=0,ratio=1,side=0
  const unit=()=>side/(k.size+.5),at=v=>(v+.75)*unit()
  // powder: a handful of grains dropped along the line, thicker in the middle
  const grains=(x,y,r,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,d=r*Math.random()**.7,s=(.35+Math.random()*.8)*ratio;ctx.globalAlpha=.5+Math.random()*.5;ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,s,s)}}
  const dots=()=>{for(const [x,y] of k.dots.values())grains(at(x),at(y),unit()*.075,Math.round(60+unit()*.6))}
  function draw(ms){
    const me=++run,lines=trace(k),pts=lines.flatMap(l=>sample(l,.022)),w=Math.max(1.5*ratio,unit()*.042),per=Math.max(8,Math.round(w*2.6))
    if(count)count.textContent=lines.length===1?'Right now it’s one line that never lifts.':`Right now it takes ${lines.length} lines.`
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#fbf3ea';dots()
    let i=0,start
    const lay=to=>{for(;i<to;i++)grains(at(pts[i][0]),at(pts[i][1]),w,per)}
    if(calm.matches||!ms)return lay(pts.length)
    const step=t=>{if(me!==run)return;start??=t;const p=Math.min(1,(t-start)/ms),e=p<.5?2*p*p:1-(2-2*p)**2/2;lay(Math.round(e*pts.length));if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step)
  }
  const fit=()=>{const w=canvas.clientWidth;ratio=Math.min(2,devicePixelRatio||1);if(Math.round(w*ratio)===side)return false;side=canvas.width=canvas.height=Math.round(w*ratio);return true}
  fit();draw(3800)
  let wait;new ResizeObserver(()=>{clearTimeout(wait);wait=setTimeout(()=>fit()&&draw(0),120)}).observe(canvas)
  const near=e=>{const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*ratio/unit()-.75,y=(e.clientY-b.top)*ratio/unit()-.75;let best,far=.45
    for(const id of k.edges.keys()){const [a,c,t]=id.split(','),d=Math.hypot(+a+(t==='h'?.5:0)-x,+c+(t==='v'?.5:0)-y);if(d<far){far=d;best=id}}return best}
  canvas.addEventListener('click',e=>{const id=near(e);if(!id)return;const v=(k.edges.get(id)+1)%3;for(const o of k.orbit(id))k.edges.set(o,v);draw(900)})
  canvas.addEventListener('pointermove',e=>{canvas.style.cursor=near(e)?'pointer':'default'})
  document.querySelector('#again')?.addEventListener('click',()=>{let n;do n=make(spec[0],spec[1],1+Math.floor(Math.random()*2e9));while(trace(n).length>1);k=n;draw(2600)})
  // pointing at a project redraws the floor with that project's pattern
  let shown='';for(const a of document.querySelectorAll('a[data-rangoli]')){const show=()=>{if(shown===a.dataset.rangoli)return;shown=a.dataset.rangoli;k=make(...JSON.parse(shown));draw(1300)};a.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&show());a.addEventListener('focus',show)}
}
