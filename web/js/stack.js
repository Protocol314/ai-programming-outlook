window.mountStack = function(el){
 const levels=tr([
 ["The user’s request","What counts as success?","You asked me to show which builds passed. If a retry is still running, should a previous success count?"],
 ["Language and code","Which rule captures the request?","I used only the last attempt on the latest commit. Including the previous commit changes 1,836 of 390,625 synthetic results."],
 ["Operating system and apps","Where do we run and recover the work?","Even after a temporary dashboard disappears, the next developer needs to reopen the inputs and rules behind each result."],
 ["Chips and infrastructure","Which resources are worth paying for?","My choice of language tells me little about actual compute demand. Sizing hardware takes measurements after deployment."]
 ],[
 ['사용자의 요청','무엇을 성공으로 볼 것인가','나는 “모두 통과”라는 요청을 받았다. 재시도가 진행 중인 빌드는 성공으로 표시해도 될까?'],
 ['언어와 코드','어떤 규칙으로 번역할 것인가','나는 최신 커밋의 마지막 시도만 인정하는 규칙을 썼다. 직전 커밋까지 허용하면 합성 입력 390,625개 중 1,836개의 판정이 달라진다.'],
 ['운영체제와 앱','어디에서 실행하고 복구할 것인가','일회용 현황판이 사라져도 판정에 쓴 입력과 규칙은 다음 담당자가 다시 열 수 있어야 한다.'],
 ['칩과 인프라','어떤 자원에 비용을 지불할 것인가','내가 언어를 고른 기록만으로는 실제 연산량을 알 수 없다. 장비 수요를 파악하려면 배포 뒤의 부하가 필요하다.']
 ])
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const r=(x,y,w,h,c,rad=0,st='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}" stroke="${st}" stroke-width="${sw}"/>`
 const dot=(x,y,rad,color)=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${color}"/>`
 const path=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
 const grad=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".85"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
 const defs=`<defs>${grad('paper','#ffffff','#e0f2eb')}${grad('sea','#19c59b','#00775b')}${grad('dark','#245e54','#092b26')}${grad('base','#337b67','#155443')}${grad('steel','#f4fffa','#97bfb4')}${grad('edge','#3d8175','#0b4036')}${grad('gold','#fff0ab','#d6a04f')}${grad('glass','#d4fcf2','#96dfcf')}
 <filter id="stackshadow" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>
 <pattern id="silicon" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5v5" stroke="#fff" stroke-opacity=".2" stroke-width=".5" fill="none"/></pattern></defs>`
 const plane=(content,y=0)=>`<g transform="translate(0 ${y}) matrix(.93 .377 -.93 .377 0 0) translate(-95 -95)">${content}</g>`
 const block=(x,y,w,h,fill,side,ht,rad=2,edge='none')=>rep(ht,i=>plane(r(x,y,w,h,side,rad),ht-i))+plane(r(x,y,w,h,fill,rad,edge,1))
 const slab=(fill,side,edge,ht=8)=>plane(r(4,6,182,182,'#0c3e35',13),17).replace('<g ','<g opacity=".23" filter="url(#stackshadow)" ')+block(0,0,190,190,fill,side,ht,10,edge)
 const panel=slab('url(#paper)','#adcac1','#7ca696',7)+plane(
   path('M1 29H189','#adcac1',1)+rep(3,i=>dot(15+i*10,15,3.2,['#1d9d80','#6ecfb2','#b0d8cb'][i]))+
   r(133,12,41,5,'#bedbd3',2.5)+r(15,44,160,95,'#f9fffc',6,'#a2cdbf')+
   r(15,151,160,24,'#fefffe',6,'#9dc8bc')+path('M25 159l5 4-5 4','#00745e',2.5)+r(37,161,48,4,'#afc8c1',2)+dot(162,163,8,'#029776')+path('M162 167v-8m-3 3 3-3 3 3','#fff',1.7)+
   r(31,62,54,7,'#5e9284',3)+r(31,77,111,5,'#b1d7ce',2)+r(31,88,88,5,'#b1d7ce',2)+r(32,106,37,16,'#c7eee1',3)+r(75,106,30,16,'#e4f2ee',3)
  )+block(111,55,52,48,'url(#sea)','#007258',5,10)+plane(path('M124 70l12 9-12 9m16 0h10','#fff',4),-1)
 const code=slab('url(#dark)','#071e1e','#41756c',9)+plane(
  r(9,9,172,172,'none',5,'#51877c',.8)+path('M27 15V174 M10 31H180','#55857d',.7)+
  rep(3,i=>dot(18+i*8,20,2.2,'#71e5bd'))+r(106,18,34,5,'#347d69',1.5)+r(145,18,23,5,'#347d69',1.5)+
  rep(11,i=>r(17,42+i*11.5,4,3,'#95cfc0',1))+
  rep(11,i=>{
   let x=35+[0,11,11,23,11,0,0,10,22,10,0][i], y=41+i*11.5
   const colors=['#62ebbb','#9cd3c9','#f2c87c','#569a90','#f9fffc']
   return rep([4,3,3,2,1,2,4,3,2,3,1][i],j=>{const w=13+((i*31+j*23)%17),a=x;x+=w+6;return r(a,y,w,4,colors[(j*3+i*2)%5],1.5)})
  })+r(123,163,44,4,'#46b992',1.5)
 )+block(125,100,51,46,'url(#sea)','#03534a',4,5)+plane(path('M144 110q-8 0-8 7v2q0 4-5 4 5 0 5 4v2q0 7 8 7M157 110q8 0 8 7v2q0 4 5 4-5 0-5 4v2q0 7-8 7','#e0fff7',3.5))
 const traces=(col,detail)=>rep(4,j=>`<g transform="rotate(${j*90} 95 95)">${rep(12,i=>{
   let x=62+6*i,end=13+(i%4)*6,dx=i<6?-(6-i)*5:(i-5)*5
   return path(`M${x} 65V${end+11}l${dx} -12v-5`,col,.9)+dot(x+dx,end-6,1.8,detail)
 })}</g>`)
 const pins=rep(4,j=>`<g transform="rotate(${j*90} 95 95)">${rep(16,i=>r(64+i*4,54,1.9,8,'#ffdb83',.6))}</g>`)
 const corners=col=>[13,177].map(x=>[13,177].map(y=>dot(x,y,5,col)+dot(x,y,2.9,'#19473c')+dot(x,y,1.5,'#e6f3ed')).join('')).join('')
 const os=slab('url(#glass)','#57aa98','#419c8a')+plane(traces('#53af9a','#009272')+corners('#f2fffd')+
  rep(4,j=>`<g transform="rotate(${j*90} 95 95)">${r(28,27,25,22,'#a6e5d6',3,'#407e75')+rep(3,i=>r(33,32+5*i,15,2,'#478f81'))}</g>`)
 )+block(54,54,82,82,'url(#paper)','#6fa99f',7,5,'#77b4a8')+plane(r(64,64,62,62,'none',5,'#58a696',1)+rep(3,j=>path(`M75 ${93+j*8}l20 10 20-10`,'#007b60',3.7))+`<path d="M75 93l20-11 20 11-20 10z" fill="#029676"/>`)
 const pcb=slab('url(#base)','#112f2a','#457c6b',10)+plane(traces('#73b99c','#f0ce82')+corners('#ebcb8e')+pins+
    rep(29,i=>r(32+i*4.4,178,2.9,11,'url(#gold)',.25))+rep(4,j=>`<g transform="rotate(${j*90} 95 95)">${rep(5,i=>r(19,34+i*4,12,2.4,'#99e2ba',.2))}</g>`)
  )+rep(4,j=>[0,1,2].map(i=>{let [x,y,w,h]=[[19,60+i*25,16,18],[64+i*24,18,18,15],[154,56+i*27,16,18],[60+i*26,150,18,14]][j];return block(x,y,w,h,'#183934','#011d1a',3,1,'#699385')+plane(r(x+2,y+2,w-4,2,'#53756d'))}).join(''))+
  block(58,58,74,74,'url(#steel)','#24433c',7,4,'#fcfffa')+plane(r(65,65,60,60,'#062f2a',2)+r(71,71,48,48,'url(#sea)',2)+r(71,71,48,48,'url(#silicon)')+path('M73 94H117M95 72V117M73 82H117M73 107H117','#afd7b9',.9)+dot(68,68,1.8,'#fde395'),-1)
 const boards=[panel,code,os,pcb],ys=[108,194,280,366]
 const guides=[-134,-55,55,134].map(x=>path(`M${242+x} 117V358`,'#86b5a5',1)).join('')
 const art=`<svg class="st-svg" viewBox="0 0 526 462" aria-hidden="true">${defs}<g class="st-guides" stroke-dasharray="3 5">${guides}</g>${[3,2,1,0].map(i=>`<g transform="translate(242 ${ys[i]})"><g class="st-layer" data-layer="${i}" style="--dy:${(1.5-i)*72+6}px">${boards[i]}</g></g>`).join('')}<g class="st-ids">${ys.map((y,i)=>`<g transform="translate(0 ${y})" class="st-id" data-step="${i}">${path('M389 0h31l17-17h21','currentColor',1.1)+dot(389,0,3.7,'currentColor')+r(458,-28,33,22,'currentColor',5)}<text fill="#fff" font-size="12" font-family="monospace" x="474.5" y="-13" text-anchor="middle">0${i+1}</text></g>`).join('')}</g></svg>`
 el.innerHTML=`<div class="st-map"><div class="st-art">${art}
  <div class="st-switch" role="group" aria-label="${tr('Layer view','계층 표시')}"><button aria-pressed="true">${tr('Explode','분해')}</button><button aria-pressed="false">${tr('Stack','결합')}</button></div>
 </div><div class="st-key"><h2>${tr('Who decides?','결정권의 흐름')}</h2>${levels.map(([name,question,detail],i)=>`<button class="st-option" aria-expanded="false" data-item="${i}"><span class="st-num">0${i+1}</span><span class="st-copy"><strong>${name}</strong><span class="st-question">${question}</span><span class="st-detail">${detail}</span></span><svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7l5 5 5-5"/></svg></button>`).join('')}</div></div>`
 const options=el.querySelectorAll('.st-option'),modes=el.querySelectorAll('.st-switch button')
 let selected=-1
 function choose(i){
   selected=i===selected?-1:i
   options.forEach((b,j)=>{
    b.setAttribute('aria-expanded',j===selected)
    el.querySelector('[data-layer="'+j+'"]').classList.toggle('st-up',j===selected)
    el.querySelector('[data-step="'+j+'"]').classList.toggle('st-up',j===selected)
   })
 }
 function setMode(combined){
  el.querySelector('.st-map').classList.toggle('st-combined',combined)
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',combined===(i===1)))
 }
 modes.forEach((b,i)=>b.onclick=()=>setMode(i===1))
 options.forEach((b,j)=>b.onclick=()=>choose(j))
 el.querySelectorAll('.st-layer,.st-id').forEach(g=>g.onclick=()=>{setMode(false);choose(+(g.dataset.layer||g.dataset.step))})
 choose(0)
}
