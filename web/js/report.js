(() => {
 const links=document.querySelectorAll('.langs a')
 const back=document.querySelector('.back')
 const sections=[...document.querySelectorAll('#toc,main section,main section>[id]')]
 const bar=document.querySelector('.top')
 const start=back.getAttribute('href').slice(0,-2)
 const update=()=>{
  let a=0,b=sections.length
  const edge=bar.offsetHeight+26
  while(a<b){
   const i=(a+b)>>1
   if(sections[i].getBoundingClientRect().top<=edge)a=i+1
   else b=i
  }
  const node=sections[a-1]
  const hash=node?'#'+node.id:''
  const id=node?.closest('section')?.id.slice(4)
  back.setAttribute('href',start+(Number(id)>0?id:'01'))
  links.forEach(l=>l.setAttribute('href','report-'+l.lang+'.html'+hash))
 }
 links.forEach(l=>{if(l.lang===document.documentElement.lang)l.onclick=e=>e.preventDefault()})
 window.addEventListener('scroll',update,{passive:true})
 window.addEventListener('pageshow',update)
 window.addEventListener('resize',update)
 update()
})()
