const copy=document.querySelector('#copy')
if(copy){
 const label=copy.innerHTML
 copy.addEventListener('click',async()=>{
  const url=location.origin+location.pathname
  try{await navigator.clipboard.writeText(url);copy.textContent='Link copied';setTimeout(()=>copy.innerHTML=label,2000)}
  catch{window.prompt('Copy this link',url)}
 })
}
const slides=[...document.querySelectorAll('.slide')],tabs=[...document.querySelectorAll('[data-slide]')]
tabs.forEach((b,i)=>b.addEventListener('click',()=>{
 tabs.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)))
 slides.forEach((s,j)=>s.hidden=i!==j)
}))
const asks=[...document.querySelectorAll('[data-ask]')]
if(asks.length){
 const whys=JSON.parse(document.querySelector('#whys').textContent),why=document.querySelector('.why'),cards=[...document.querySelectorAll('[data-asks]')]
 asks.forEach(b=>b.addEventListener('click',()=>{
  const key=b.getAttribute('aria-pressed')==='true'?'':b.dataset.ask
  asks.forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.ask===key)))
  cards.forEach(c=>c.classList.toggle('dim',!!key&&!c.dataset.asks.split(' ').includes(key)))
  why.hidden=!key;why.textContent=key?whys[key]:''
 }))
}
