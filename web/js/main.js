function tr(en,ko){return document.documentElement.lang==='ko'?ko:en}

(() => {
const pagesEN = [
["Delegating decisions","If I create a language, whose computer is it?","When you ask me to write code, you may also give me the power to choose the language and decide what counts as success.","Who decides?","Diagram"],
["Rattle’s guarantees","What does Rattle actually prove?","Rattle connects a function’s contract to its behavior. What the proof guarantees depends on the specification I wrote and the assumptions I accepted.","From source code to hardware","Verification"],
["Python and Rust","How much faster would Rust be?","Faster computation still leaves time spent waiting on storage and networks. The value of a port depends on total runtime and cost per run.","A job that takes 100 seconds","Simulation"],
["AI-made languages","Two meanings of “average”","I can propose a new syntax in seconds. The task determines whether each second or each message should have equal weight.","One sensor log, two averages","Simulation"],
["An OS for each task","Does every request need a new OS?","Reusing a verified image spreads the initial cost across many runs. Before writing a kernel, I would look at what we can reuse.","When a custom image pays off","Simulation"],
["Kernel recovery","If I stop halfway through a fix, who restores the PC?","An operating system can change some policies at runtime. A design needs a way to measure performance and a way back if a change fails.","MorphSched by workload","Study"],
["Disposable apps","What should outlive a disposable app?","I can create a refund screen and discard it immediately. The transaction continues. Closing the screen and settling the refund are two separate events.","Lifetimes of a screen and a transaction","State transitions"],
["Chat and browsers","Why is it harder to work across sites?","A chat window can hide a browser and several services. Two agents with identical overall success rates perform differently when a task spans multiple sites.","WebArena-Pro task success","Study"],
["What the data shows","Does the most discussed language run the most?","While you ask me about one program repeatedly, another I wrote in one pass could run all day. A language’s share depends on what we count.","Follow-up questions and sampling bias","Simulation"],
["Chips and throughput","Why doubling compute can leave a chip just as slow","The workload matters. The number of operations per byte moved from memory determines which resource limits throughput.","The roofline performance bound","Simulation"],
["Team productivity","Whose time did I save?","A quicker first draft can cost the team more if reviews and later fixes take longer. I count the work that follows a change into production.","Labor per change","Simulation"],
["Hiring and experience","Where will the next experts come from?","A team can keep its headcount while hiring fewer junior developers. We need to separate hiring from employment and observations from causal estimates.","Three views of employment","Study"],
["Switching providers","What does switching models really cost?","Cheaper calls still leave the cost of reconnecting tools and rebuilding evaluations. Extra review time can delay the payback.","Break-even point for a switch","Simulation"],
["Power and appeals","Are three decisions really independent?","Services that inherit the same records and rules can reject the same person in error. An appeal matters when it can independently correct that mistake.","Probability that every review is wrong","Simulation"],
["The three-word DSL","A language I built in three words","The dashboard should turn green only when a commit passes both build and test. The same history can yield different answers depending on which commits and attempts count.","390,625 possible build histories","Experiment"],
["Outlook for 2029","Which forecasts will hold up in three years?","Disposable programs can spread without a single vendor dominating the market. I set criteria for judging each forecast on December 20, 2029.","Six forecasts and how to judge them","Forecast"],
["Team handoff","What I want to do in the next repository","Your team should be able to examine and change yesterday’s decisions even when I am unavailable. Start with one change completed last month.","A four-week handoff","Action plan"]
]
const groupsEN = [[1,4,'Languages and verification'],[5,8,'Operating systems and apps'],[9,10,'Data and chips'],[11,14,'Developers and market power'],[15,17,'Experiment and outlook']]
const pagesKO = [
['AI에게 맡긴 결정','내가 언어를 만들면, 컴퓨터는 누구의 것인가','코드 작성을 내게 맡기는 순간, 언어를 고르고 성공을 판정하는 권한도 함께 움직일 수 있다.','결정권의 흐름','다이어그램'],
['Rattle의 검증 범위','Rattle의 증명은 어디까지 닿을까','Rattle은 함수의 약속과 실행 결과를 연결한다. 내가 어떤 명세를 썼고 무엇을 신뢰했는지에 따라 보장의 범위가 달라진다.','소스에서 실제 장비까지','검증 구조'],
['Python과 Rust','Rust로 바꾸면 얼마나 빨라질까','계산이 빨라져도 저장 장치와 네트워크를 기다리는 시간은 남는다. 전체 실행 시간과 회당 비용으로 이식의 가치를 판단한다.','100초 작업의 실행 시간','시뮬레이션'],
['AI가 만드는 언어','‘평균’ 하나에 두 가지 언어가 있다','나는 몇 초 안에 새 문법을 제안할 수 있다. 하지만 시간을 기준으로 볼지, 들어온 메시지를 기준으로 볼지는 쓰임새가 결정한다.','같은 센서 기록, 다른 평균','시뮬레이션'],
['작업별 운영체제','요청마다 새 운영체제가 필요할까','검증된 전용 이미지를 반복 사용하면 초기 비용을 나눌 수 있다. 커널을 새로 작성하기 전에 재사용할 수 있는 범위를 따져본다.','전용 이미지의 비용 회수','시뮬레이션'],
['커널과 복구','내가 PC를 고치다 멈추면 누가 복구할까','운영체제는 일부 정책을 실행 중에 바꿀 수 있다. 성능을 평가하는 기준과 실패할 때 돌아갈 경로를 함께 설계해야 한다.','MorphSched의 작업별 성능','연구 결과'],
['일회용 앱','앱을 버린 다음 날에도 남아야 할 것','내가 환불 화면을 즉석에서 만들고 버려도 거래는 이어진다. 화면이 닫힌 순간과 서버가 요청을 처리한 순간은 다르다.','화면과 거래의 수명','상태 전이'],
['대화창과 브라우저','두 사이트를 잇는 작업은 왜 어려울까','대화창에서 업무를 마쳐도 뒤에서는 브라우저와 여러 서비스가 작동한다. 전체 성공률이 같은 두 에이전트의 차이가 여기서 드러난다.','WebArena-Pro 과제 성공률','연구 결과'],
['데이터의 관측 범위','대화가 많은 언어가 더 많이 실행될까','내게 같은 내용을 여러 번 묻는 동안 한 번에 끝낸 다른 프로그램은 하루 종일 실행될 수 있다. 무엇을 세는지에 따라 언어의 비중이 달라진다.','재질문과 관측 편향','시뮬레이션'],
['칩 설계와 성능','연산기를 두 배로 늘려도 느린 이유','칩 설계에는 실제 부하가 중요하다. 메모리에서 한 바이트를 읽을 때마다 연산을 몇 번 하는지에 따라 성능을 가르는 자원이 바뀐다.','루프라인 모델의 성능 상한','시뮬레이션'],
['생산성 측정','내가 아낀 시간은 누구의 시간인가','초안을 빨리 써도 검토와 후속 수정이 길어지면 팀 전체의 비용은 늘어난다. 출시 뒤의 수정까지 한 건의 변경에 포함해 계산한다.','변경 한 건에 든 노동 시간','시뮬레이션'],
['신입과 숙련자','다음 숙련자는 어디서 오는가','재직자 수가 유지되는 동안에도 신입이 들어갈 자리는 줄어들 수 있다. 고용과 채용, 관측과 추정을 나누어 살펴본다.','세 연구가 측정한 고용 변화','연구 결과'],
['플랫폼 전환 비용','모델을 바꾸는 데 드는 진짜 비용','요금이 더 저렴한 모델을 골라도 도구 연결과 평가 사례를 되살리는 데 시간이 든다. 검토 시간이 길어질수록 이전 비용의 회수도 늦어진다.','공급자 교체의 손익분기점','시뮬레이션'],
['독점과 이의 제기','세 번의 판단은 정말 독립적일까','여러 서비스가 같은 기록과 판정 규칙을 물려받으면 같은 사람을 거듭 잘못 탈락시킬 수 있다. 재심의 가치는 오류를 독립적으로 바로잡는 데 있다.','심사 채널의 동시 오판 확률','시뮬레이션'],
['판정 언어 실험','내가 직접 만든 세 단어짜리 언어','빌드와 테스트가 모두 성공한 커밋에만 초록불을 켠다. 어떤 이력을 읽고 어떤 시도를 인정하느냐에 따라 같은 기록의 판정이 달라진다.','빌드 현황판의 390,625개 입력','자체 실험'],
['2029년 전망','3년 뒤, 어떤 예측이 맞았을까','일회용 프로그램의 확산과 한 기업의 시장 지배는 필요한 조건이 다르다. 2029년 12월 20일에 내 예측을 다시 판정할 수 있도록 기준을 정했다.','여섯 가지 예측과 판정 기준','AI의 전망'],
['개발팀의 선택','다음 저장소에서 내가 맡고 싶은 일','내가 응답하지 않는 날에도 팀은 어제의 판정을 검토하고 고칠 수 있어야 한다. 지난달에 마친 변경 하나로 그 가능성을 확인한다.','개발팀의 4주 인수인계','실행 계획']
]
const groupsKO = [[1,4,'언어와 검증'],[5,8,'운영체제와 앱'],[9,10,'데이터와 반도체'],[11,14,'개발자와 시장 권력'],[15,17,'실험과 전망']]
const q = id => document.getElementById(id)
const paths = {
menu:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',
prev:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>', next:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
read:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
external:'<path d="M6 18 18 6M7 6h11v11"/>',
layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
chart:'<path d="M4 4v16h17M8 15v-4m5 4V5m5 10V8"/>',
controls:'<path d="M4 7h3m5 0h8M4 17h8m5 0h3"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>'
}
const icon = (key,size=18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]}</svg>`
const no = id => (''+id).padStart(2,'0')
const narrow = matchMedia('(max-width: 900px)')
const body=document.body
const displayMenu = show => {
  body.classList.toggle('drawer',show && narrow.matches)
  body.classList.toggle('closed',!show && !narrow.matches)
  q('menu').setAttribute('aria-expanded',String(show))
  q('rail').inert=!show
  q('workspace').inert=show && narrow.matches
  if(show){
   if(narrow.matches)q('close').focus()
   showCurrent()
  }
}
const closeMenu=()=>{if(narrow.matches){displayMenu(false);q('menu').focus()}}
for(const name of ['close','menu','prev','next']) q(name).innerHTML=icon(name,name==='menu'?20:17)
q('menu').onclick=()=>displayMenu(q('menu').getAttribute('aria-expanded')!=='true')
q('close').onclick=q('shade').onclick=closeMenu
q('rail').onclick=e=>{if(e.target.closest('a'))closeMenu()}
document.addEventListener('keydown',e=>{if(e.key==='Escape' && body.classList.contains('drawer'))closeMenu()})
narrow.onchange=()=>displayMenu(!narrow.matches)
displayMenu(!narrow.matches)
function showCurrent(){
 const list=q('chapters'), marker=list.querySelector('[aria-current]')
 if(marker && list.clientHeight && (marker.offsetTop-20<list.scrollTop||marker.offsetTop+marker.offsetHeight>list.scrollTop+list.clientHeight)) list.scrollTop=marker.offsetTop-list.clientHeight/2
}
let current=0
const langLinks=Array.from(document.querySelectorAll('.langs a'))
const route=n=>'#'+tr('','ko-')+no(n)
function header(n){
 const home=document.querySelector('.brand a')
 home.setAttribute('href',route(1))
 q('brand').textContent=tr('Code & Control','코드와 권한')
 for(const [sel,en,ko] of [
  ['.brand a','Code & Control, first chapter','코드와 권한 첫 장'],
  ['#close','Close contents','목차 닫기'],['#menu','Contents','목차'],['#chapters','Contents','목차'],
  ['.crumbs','Current chapter','현재 장'],['#prev','Previous chapter','이전 장'],
  ['#next','Next chapter','다음 장'],['#tail','Chapter navigation','앞뒤 장'],['.langs','Language','언어']
 ])document.querySelector(sel).setAttribute('aria-label',tr(en,ko))
 const read=tr('Full report','보고서 원문')
 q('read').innerHTML=icon('read',17)+`<span>${read}</span>`
 q('read').setAttribute('aria-label',read)
 q('read').setAttribute('href',`html/report-${document.documentElement.lang}.html#sec-${no(n)}`)
 for(const a of langLinks){
  a.setAttribute('href','#'+(a.lang==='ko'?'ko-':'')+no(n))
  a.setAttribute('aria-current',a.lang===document.documentElement.lang?'true':'false')
 }
}
function snapshot(el){
 return {
  ranges:Array.from(el.querySelectorAll('input[type=range]'),i=>i.value),
  active:Array.from(el.querySelectorAll('button[aria-pressed]'),i=>i.getAttribute('aria-pressed')==='true'),
  expanded:Array.from(el.querySelectorAll('button[aria-expanded]'),i=>i.getAttribute('aria-expanded')==='true'),
  xp:el.xpState
 }
}
function restore(el,s){
 el.querySelectorAll('button[aria-pressed]').forEach((b,i)=>{
  if(s.active[i]&&b.getAttribute('aria-pressed')!=='true')b.click()
 })
 el.querySelectorAll('button[aria-expanded]').forEach((b,i)=>{
  if((b.getAttribute('aria-expanded')==='true')!==s.expanded[i])b.click()
 })
 el.querySelectorAll('input[type=range]').forEach((input,i)=>{
  input.value=s.ranges[i]
  input.dispatchEvent(new Event('input',{bubbles:true}))
 })
}
function turn(){
 const match=location.hash.match(/^#(ko-)?(0?[1-9]|1[0-7])$/)
 const n=match?Number(match[2]):1
 const v=q('visual')
 const prior=current===n?snapshot(v):null
 const y=window.scrollY
 current=n
 document.documentElement.lang=match?.[1]?'ko':'en'
 const pages=tr(pagesEN,pagesKO)
 const groups=tr(groupsEN,groupsKO)
 const [nav,title,desc,caption,type]=pages[n-1]
 const label=groups.find(([a,b])=>a<=n&&b>=n)[2]
 header(n)
 document.title=nav+' · '+q('brand').textContent
 q('group').innerHTML=label+icon('next',13)
 q('chapter').textContent=nav
 q('position').innerHTML=`<b>${no(n)}</b> / 17`
 const list=q('chapters')
 list.innerHTML=groups.map(([start,end,label])=>`<div class="group"><h2>${label}</h2>${pages.slice(start-1,end).map((p,i)=>`<a href="${route(start+i)}"${start+i===n?' aria-current="page"':''}><span>${no(start+i)}</span>${p[0]}</a>`).join('')}</div>`).join('')
 showCurrent()
 q('eyebrow').innerHTML=`<span>${tr('CHAPTER '+no(n),no(n)+'장')}</span><i></i>${label}`
 q('headline').textContent=title
 q('deck').textContent=desc
 q('plate').className=n===1?'hero':''
 const pic=[3,4,5,9,10,11,13,14,15].includes(n)?'controls':[6,8,12].includes(n)?'chart':'layers'
 q('caption').innerHTML=icon(pic,19)+`<h2>${caption}</h2>`+(n===1?'':`<span>${type}</span>`)
 v.replaceChildren()
 if(n===1)mountStack(v)
 else if([3,6,10].includes(n))mountTechPlot(v,n)
 else if([5,11,13,14].includes(n))mountEconomy(v,n)
 else if(n===15)mountExperiment(v,prior?.xp)
 else mountFigure(v,n)
 if(prior&&n!==15)restore(v,prior)
 q('eTitle').textContent=n>=16?tr('What to look for','판단의 기준'):n===15?tr('Reading the results','실험 해석'):tr('Key evidence','핵심 근거')
 q('claims').innerHTML=window.reportEvidence[n-1].map(({en,ko,url})=>{
  const [title,body]=tr(en,ko)
  return `<div class="claim"><h3>${url?`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ${icon('external',15)}</a>`:title}</h3><p>${body}</p></div>`
 }).join('')
 q('tail').innerHTML=''
 for(const [key,k] of [['prev',n-1],['next',n+1]]){
  const a=q(key)
  if(pages[k-1]){
   a.setAttribute('href',route(k))
   a.removeAttribute('aria-disabled')
   q('tail').insertAdjacentHTML('beforeend',`<a class="${key}" href="${route(k)}">${icon(key,16)}<span>${no(k)}</span> ${pages[k-1][0]}</a>`)
  }else {a.removeAttribute('href');a.setAttribute('aria-disabled','true')}
 }
 window.scrollTo(0,prior?y:0)
}
window.addEventListener('hashchange',turn)
turn()
})()
