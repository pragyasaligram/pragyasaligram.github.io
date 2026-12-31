const copy=document.querySelector('#copy')
copy?.addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(location.origin+location.pathname);copy.textContent='Link copied'}
 catch{window.prompt('Copy this link',location.href)}
})
const filters=[...document.querySelectorAll('[data-slide]')]
filters.forEach((b,i)=>b.onclick=()=>{
 filters.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)))
 document.querySelectorAll('.slide').forEach((s,j)=>s.hidden=i!==j)
})
