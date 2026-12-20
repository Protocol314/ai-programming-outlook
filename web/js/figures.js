window.mountFigure=function(el,id){
 const qs=sel=>el.querySelector(sel)
 const num=n=>n.toLocaleString(tr("en-US",'ko-KR'),{maximumFractionDigits:2})
 const info=(hd,body)=>`<div class="fg-info"><h3>${hd}</h3><p>${body}</p></div>`
 const note=str=>`<p class="fg-foot fg-note">${str}</p>`
 const value=(label,n,unit='')=>`<div class="fg-value"><span>${label}</span><div class="fg-out"><b>${n}</b>${unit}</div></div>`
 const tabs=(caption,items)=>`<div class="fg-tabs" role="group" aria-label="${caption}">${items.map(item=>`<button>${item}</button>`).join('')}</div>`
 const pair=(a,b,x,y)=>`<div class="fg-pair"><div>${info(a,b)}</div><div>${info(x,y)}</div></div>`
 const slider=(label,lo,hi,v,step=1)=>`<label class="fg-param">${label}<output></output><input type="range" min="${lo}" max="${hi}" aria-label="${label}" value="${v}" step="${step}"></label>`
 function select(fn,index=0){
  const buttons=Array.from(el.querySelectorAll('button'))
  const paint=i=>{buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));fn(i)}
  buttons.forEach((b,i)=>b.onclick=()=>paint(i))
  paint(index)
 }
 function vary(fn){
  const inputs=Array.from(el.querySelectorAll('input'))
  const update=()=>fn(...inputs.map(t=>+t.value))
  inputs.forEach(t=>t.oninput=update)
  update()
 }
 const bar=(amount,color='')=>`<div class="fg-bar"><i class="${color}" style="width:${amount}%"></i></div>`
 if(id===2){
  const rows=tr([
   ["Intent and specification","Human review","Does the contract capture the requirement?","For an array lookup, the caller must show that the index is below the length. To go beyond bounds checking, the contract must also promise to return the element at that index.","requires · ensures"],
   ["Source to MIR","Trusted front end","Did the compiler preserve the meaning?","The proof assumes a correct translation into the intermediate representation. If the front end translates “less than” as “less than or equal to,” a valid proof can establish the wrong property.","Rattle → MIR"],
   ["Contract and MIR behavior","Proof check","Which claim was checked?","Rattle generates proof obligations about the behavior of the intermediate representation. AnTT checks the proofs. We must trust the checker and the definitions in the specification.","MIR → AnTT"],
   ["MIR to executable","Back-end theorem","Does the guarantee survive compilation?","Under conditions including the absence of external code, the verified back end carries MIR guarantees through to the executable. External functions narrow the guarantee because their contracts are taken as axioms.","MIR → x86-64"],
   ["Model and hardware","Assumptions","Does the machine match the model?","The argument reaches formal models of x86 and Linux. Separate tests must check whether the actual device and kernel satisfy those assumptions and whether the job finishes under resource pressure.","x86-64 · Linux"]
  ],[
  ['의도와 명세','사람이 검토','계약이 요구사항을 담았는가','배열 접근 함수에서 호출자는 인덱스가 길이보다 작음을 보여야 한다. 결과가 그 위치의 값이라는 약속까지 적어야 범위 검사를 넘어선다.','requires · ensures'],
  ['소스와 MIR','전단을 신뢰','소스가 정확히 번역됐는가','표면 언어에서 중간 표현으로 옮기는 컴파일러 전단의 정확성을 가정한다. 만약 미만을 이하로 옮기면 증명이 제대로 끝나도 다른 뜻을 검증한 셈이다.','Rattle → MIR'],
  ['계약과 MIR의 동작','증명 검사','어떤 명제를 검사했는가','Rattle이 중간 표현의 동작에 대한 증명 의무를 만든다. AnTT가 증명을 확인한다. 검사기 자체와 명세의 정의는 신뢰해야 한다.','MIR → AnTT'],
  ['MIR과 실행 파일','후단 정리','기계어로 바꾼 뒤에도 같은가','외부 코드가 없는 등 적용 조건을 만족하면 검증된 후단이 MIR의 보장을 실행 파일의 동작까지 연결한다. 외부 함수를 쓰면 계약을 공리로 받아들이며 범위가 줄어든다.','MIR → x86-64'],
  ['모델과 실물','환경을 가정','실제 장비가 모델과 일치하는가','논증은 x86과 Linux의 형식 모델에 도달한다. 실제 장치와 커널이 그 가정을 만족하는지, 자원 부족에도 업무가 완료되는지는 별도 시험이 필요하다.','x86-64 · Linux']
  ])
  el.innerHTML=`<div class="fg-lab"><div class="fg-ladder">${rows.map(([a,b])=>`<button class="fg-rung"><span>${a}</span><span>${b}</span></button>`).join('')}</div><div class="fg-target" aria-live="polite"></div></div>`
  select(i=>{qs('.fg-target').innerHTML=`<div class="fg-block fg-mono">${rows[i][4]}</div>`+info(rows[i][2],rows[i][3])},2)
 }
 if(id===4){
  el.innerHTML=`<div class="fg-lab"><div><div class="fg-split"><span class="fg-label">${tr('Speed','속도')} (m/s)</span><span class="fg-tick">0 - 5 s</span></div><svg class="fg-graph" viewBox="0 0 395 216" role="img" aria-label="${tr('Speed and interval length','속도와 구간 길이')}"></svg></div><div>${slider(tr("Stop time",'정지 시점'),.5,4.5,4,.5)}${slider(tr("Initial speed",'처음 속도'),1,20,10)}<div class="fg-values" aria-live="polite"></div><div class="fg-note fg-detail"></div></div></div>${note(tr("The sensor sends a reading only when speed changes. The sample mean weights the two readings equally. The time-weighted mean accounts for how long each speed lasts.",'값이 바뀔 때만 속도를 기록한다. 표본 평균은 메시지 두 개에 같은 가중치를 주고, 시간 평균은 각 속도를 유지한 시간을 반영한다.'))}`
  vary((t,s)=>{
    const out=el.querySelectorAll('output')
    out[0].textContent=t+tr(" s",'초');out[1].textContent=s+' m/s'
    const x=35+t*68,y=185-s*8
    const svg=qs('.fg-graph')
    svg.setAttribute('aria-label',tr(`Moving at ${s} m/s for ${t} s, then stopped. Time-weighted mean ${num(t*s/5)} m/s, sample mean ${num(s/2)} m/s.`,s+' m/s로 '+t+'초간 이동한 뒤 정지. 시간 평균 '+num(t*s/5)+' m/s, 표본 평균 '+num(s/2)+' m/s'))
    svg.innerHTML=`<g stroke="#dae5e0">${[0,5,10,15,20].map(a=>`<path d="M35 ${185-a*8}H375"/><text x="22" y="${189-a*8}" text-anchor="end" style="font:12px monospace" stroke="none" fill="#527165">${a}</text>`).join('')}</g>
    ${[0,1,2,3,4,5].map(a=>`<text x="${35+68*a}" y="207" text-anchor="middle" style="font:12px monospace" fill="#527165">${a}s</text>`).join('')}
    <path fill="#d4f3e6" d="M35 185V${y}H${x}V185Z"/><path fill="none" stroke="#008265" stroke-width="3" d="M35 ${y}H${x}V185H375"/>
    <path fill="none" stroke="#007960" stroke-width="1.8" stroke-dasharray="9 4" d="M35 ${185-8*t*s/5}H375"/>
    <path fill="none" stroke="#566f80" stroke-width="2" stroke-dasharray="2 3" d="M35 ${185-s*4}H375"/>
    <g fill="white" stroke="#008265" stroke-width="3"><circle cx="35" cy="${y}" r="5"/><circle cx="${x}" cy="185" r="5"/></g>`
    qs('.fg-values').innerHTML=value(tr("Time average",'시간 평균'),num(t*s/5),'m/s')+value(tr("Sample mean",'표본 평균'),num(s/2),'m/s')
    qs('.fg-detail').textContent=tr("Distance ",'이동 거리 ')+num(t*s)+tr(" m ÷ 5 s = ",' m ÷ 5초 = ')+num(t*s/5)+' m/s'
  })
 }
 if(id===7){
  const steps=tr([
   ["Draft","Before approval","Show the order details and the proposed refund.","Check the order ID, past refunds, and remaining balance.","The draft can be discarded. No request has reached the payment processor."],
   ["Sent","Response unknown","The tab closed just after sending. No confirmation remains on screen.","Keep the request key, approved amount, and time sent. Check the payment processor’s records before retrying.","The refund may already have gone through. A new request could refund the same amount twice."],
   ["Pending","Request received","Show the pending status and the amount requested.","Store the reference number and pending status. Check for a final result.","The processor has received the request. The customer may still be waiting for the money."],
   ["Refunded","Ledger updated","The receipt can be displayed again.","Keep the transaction ID, final amount, and processing time.","Even after the screen disappears, the service can reconstruct the receipt and the amount available for another partial refund."]
  ],[
   ['승인 전','요청 초안','주문 내역과 환불 예정 금액을 보여 준다.','주문 식별자, 기존 환불 내역과 남은 금액을 확인한다.','초안만 폐기할 수 있다. 아직 결제사에 보낸 요청이 없다.'],
   ['전송 직후','응답 미확인','전송 뒤 탭이 닫혔다. 화면에는 승인 결과가 남아 있지 않다.','요청 키와 승인 금액, 전송 시각을 보관한다. 결제사가 처리했는지 먼저 대조한다.','성공 표시가 없어도 처리는 끝났을 수 있다. 곧바로 새 요청을 보내면 중복 환불 위험이 생긴다.'],
   ['처리 대기','결제사 접수','대기 상태와 신청 금액을 표시한다.','접수 번호와 미결 상태를 저장하고 처리 결과를 조회한다.','서비스가 요청을 받은 것과 고객이 환불받은 것은 서로 다른 상태다.'],
   ['환불 완료','원장 반영','완료 영수증을 다시 그릴 수 있다.','거래 식별자와 확정 금액, 처리 시각을 보존한다.','화면을 없애도 영수증과 다음 부분 환불 가능 금액을 재구성할 수 있다.']
  ])
  el.innerHTML=tabs(tr("Refund stage",'환불 단계'),steps.map(a=>a[0]))+'<div class="fg-target" aria-live="polite"></div>'
  select(i=>{const s=steps[i]
   qs('.fg-target').innerHTML=pair(tr("Disposable screen",'일회용 화면'),s[2],tr("Transaction service",'거래 서비스'),s[3])+note(`<strong>${s[1]}</strong> · ${s[4]}`)
  },1)
 }
 if(id===8){
  const rows=[[tr("Single site",'단일 사이트'),204,67.2,65.7],[tr("Multiple sites",'복수 사이트'),96,52.1,55.2],[tr("All",'전체'),300,62.3,62.3]]
  el.innerHTML=`<div class="fg-split">${tabs(tr("Number of sites",'사이트 수'),rows.map(r=>r[0]))}<span class="fg-label"></span></div><div class="fg-rows" style="margin:22px 0 14px" aria-live="polite"></div><div class="fg-scale"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div><p class="fg-note fg-foot"></p>`
  select(i=>{
   const row=rows[i]
   qs('.fg-label').textContent=row[1]+tr(" tasks · up to 50 steps",'개 과제 · 최대 50단계')
   qs('.fg-rows').innerHTML=['Codex · GPT 6.1 Sol','Claude Code · Claude Opus 5.5'].map((s,j)=>`<div><div class="fg-split" style="margin-bottom:8px;font-size:14px"><span>${s}</span><strong>${row[j+2]}%</strong></div>${bar(row[j+2],j===0?'':'second')}</div>`).join('')
   qs('.fg-note').textContent=[tr("Codex led by 1.5 percentage points on single-site tasks.",'단일 사이트에서는 Codex의 성공률이 1.5%포인트 높았다.'),tr("Claude Code led by 3.1 percentage points on multi-site tasks. The tasks differ between groups, so we cannot isolate the effect of site count.",'복수 사이트에서는 Claude Code가 3.1%포인트 높았다. 단일 사이트와 과제 구성이 달라 사이트 수만의 효과는 분리할 수 없다.'),tr("Both scored 62.3% overall. The lead changes hands between single-site and multi-site tasks.",'전체는 62.3%로 같다. 단일 사이트와 복수 사이트로 나누면 두 구성의 순위가 뒤집힌다.')][i]
  },2)
 }
 if(id===9){
  el.innerHTML=`<div class="fg-lab"><div><div class="fg-key"><span>${tr('Language A','언어 A')}</span><span>${tr('Language B','언어 B')}</span></div><div class="fg-rows" style="margin:22px 0"></div></div><div>${slider(tr("Follow-ups per task in A",'A의 작업당 재질문'),0,20,10)}${slider(tr("Follow-ups per task in B",'B의 작업당 재질문'),0,20,1)}<p class="fg-note fg-detail"></p></div></div>${note(tr("Each language has 100 tasks. Request counts include the initial prompt. Request shares reveal neither the number of deployments nor runtime on customer hardware.",'두 언어 모두 100건씩 작업하고 최초 요청까지 센다. 모델이 받은 요청 비율에서는 배포 횟수나 고객 장비의 실행 시간을 알아낼 수 없다.'))}`
  vary((a,b)=>{
   const out=el.querySelectorAll('output')
   out[0].textContent=a+tr("",'회');out[1].textContent=b+tr("",'회')
   qs('.fg-rows').innerHTML=[[tr("Tasks",'작업'),100,100],[tr("Requests",'요청'),(1+a)*100,(1+b)*100]].map(([label,x,y])=>`<div><div class="fg-split" style="font-size:14px;margin-bottom:8px"><b>${label}${tr(""," 수")}</b><span>${num(x)}${tr("","건")} / ${num(y)}${tr("","건")}</span></div><div class="fg-bar" style="height:23px"><i style="width:${x/(x+y)*100}%"></i><i class="second" style="width:${y/(x+y)*100}%"></i></div><div class="fg-scale" style="margin-top:6px"><span>${(100*x/(x+y)).toFixed(1)}%</span><span>${(100*y/(x+y)).toFixed(1)}%</span></div></div>`).join('')
   qs('.fg-detail').textContent=tr("Language A accounts for 50% of tasks and ",'언어 A의 작업 비중은 50%이고 요청 비중은 ')+(100*(a+1)/(2+a+b)).toFixed(1)+tr("% of requests.",'%다.')
  })
 }
if(id===12){
  const views=tr([
   [[["Net loss of youth jobs","285,000","South Korea · ages 15 to 29"],["Industries with high AI exposure","268,000","About 94% of the net decline"],["Youth jobs in programming","-16.6%","By employer industry"]],"Bank of Korea · June 2022 to June 2026. The data show where job losses were concentrated. They do not tell us how many jobs were lost because of AI."],
   [[["High AI exposure","-4.2%","Employment, ages 22 to 25"],["Low AI exposure","-1.3%","Employment, ages 22 to 25"],["Gap in growth rates","2.9 pp","Larger decline in the high-exposure group"]],"Stanford Digital Economy Lab · US employment in November 2026 compared with a year earlier. The groups span multiple occupations."],
   [[["Firms studied","5,414","Multinational companies"],["Quarterly tech hiring","Approx. -29%","Estimate one year after contract review"],["Total tech headcount","Unclear","Hiring and headcount measure different things"]],"Raymond and Dillon, working paper · The estimate applies to firms that adopted Copilot earlier because of their contract review schedules."]
  ],[
   [[['청년 일자리 순감소','28.5만 개','한국 · 15~29세'],['AI 고노출 업종 순감소','26.8만 개','전체 순감소분의 약 94%'],['프로그래밍업 청년 고용','-16.6%','고용주 업종 기준']], '한국은행 · 2022년 6월부터 2026년 6월까지. 감소분이 어디에 집중됐는지 보여 준다. 이 중 AI가 원인인 비율은 별도 문제다.'],
   [[['AI 노출도 상위 직종','-4.2%','22~25세 고용'],['AI 노출도 하위 직종','-1.3%','22~25세 고용'],['두 집단 증감률 차이','2.9%p','상위 직종의 더 큰 하락 폭']],'스탠퍼드 디지털경제연구소 · 미국 2026년 11월, 전년 같은 달 대비. 여러 직종을 아우르는 비교다.'],
   [[['조사 대상','5,414곳','다국적 기업'],['분기 기술직 채용','약 -29%','계약 검토 1년 후 추정치'],['전체 기술직 인원','변화 불명확','채용과 재직은 다른 지표']],'Raymond와 Dillon의 연구 초고 · 계약 검토 일정 때문에 Copilot을 더 일찍 도입한 기업에 대한 추정이다.']
  ])
  el.innerHTML=tabs(tr("Employment data",'고용 자료'),[tr("Korea",'한국 고용'),tr("US",'미국 고용'),tr("Hiring",'기업 채용')])+'<div class="fg-target" aria-live="polite"></div>'
  select(i=>{qs('.fg-target').innerHTML=`<div class="fg-grid">${views[i][0].map(([k,v,d])=>`<article><h3>${k}</h3><b>${v}</b><p>${d}</p></article>`).join('')}</div>`+note(views[i][1])})
 }
 if(id===16){
  const forecasts=tr([
   ["High","Task-specific interfaces and disposable code","At least three providers offer the feature generally, and at least two organizations publicly report repeated use."],
   ["High","Generated runtime environments and policies","At least two operations teams publish accounts of repeated deployments and recovery over six months or more."],
   ["Open","AI-written contracts and proofs as release criteria","At least two commercial projects adopt formal release requirements and block deployments when proofs fail."],
   ["Low","A custom kernel for each task by default on PCs","At least two major PC operating systems enable this by default for ordinary users and publish recovery procedures for physical machines."],
   ["Low","One model provider’s language dominates public software development","Two independent sources show the language accounts for over half of new active projects for a full year."],
   ["Low","Most users complete their main PC tasks in chat alone","In each of two representative panels, a majority complete their main tasks for a month without separate apps, direct manipulation, or a browser."]
  ],[
   ['높음','작업별 화면과 일회용 코드','공급자 3곳 이상이 일반 기능으로 제공하고 조직 2곳 이상이 반복 사용을 공개한다.'],
   ['높음','업무별 실행 환경과 정책 생성','운영팀 2곳 이상이 6개월 넘게 반복해서 배포하고 복구한 경험을 공개한다.'],
   ['경합','AI가 작성한 계약과 증명으로 출시 판정','상용 프로젝트 2개 이상이 정식 출시 조건으로 채택하고 증명 실패 시 실제로 배포를 막는다.'],
   ['낮음','작업별 커널 합성이 PC의 기본 동작으로 정착','주요 PC 운영체제 2종 이상이 일반 사용자에게 기본 제공하고 실물 기기의 복구 절차를 공개한다.'],
   ['낮음','한 모델 회사의 독자 언어가 공개 개발을 지배','독립된 두 자료에서 해당 언어가 새 활성 프로젝트의 과반을 1년간 차지한다.'],
   ['낮음','대화만으로 PC 업무를 마치는 사용자가 과반','대표성 있는 패널 두 곳에서 과반이 한 달간 별도 앱이나 직접 조작 화면, 브라우저 없이 주요 업무를 마친다.']
  ])
  const ranks=tr(['All','High','Open','Low'],['전체','높음','경합','낮음'])
  el.innerHTML=tabs(tr('Likelihood','전망별 분류'),ranks)+'<div class="fg-list"></div>'+note(tr("Review date · December 20, 2029. High means there are several paths to adoption. Open depends on cost and uptake. Low requires clearing several hurdles at once. Without public evidence, the outcome stays unverified.",'판정일 2029년 12월 20일 · 높음은 실현 경로가 여럿인 경우, 경합은 비용과 채택이 관건인 경우, 낮음은 여러 제약을 함께 풀어야 하는 경우다. 공개 자료가 없으면 미확인으로 남긴다.'))
  select(i=>{
   const list=qs('.fg-list')
   list.innerHTML=forecasts.filter(a=>!i||a[0]===ranks[i]).map(([rank,title,criterion],j)=>`<button aria-expanded="${!j}"><span class="fg-pill ${rank===ranks[2]?'mid':rank===ranks[3]?'low':''}">${rank}</span><span><b>${title}</b><small>${criterion}</small></span></button>`).join('')
   list.querySelectorAll('button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true'))
  })
 }
 if(id===17){
  const weeks=tr([
   ["Decide","Find the smallest input that produces different decisions for the same request.","Agree on real examples to accept, reject, or put on hold.","A retry has started and no result has come back. Can we deploy now?"],
   ["Compare","Run the current method and an alternative on the same records. Compare the results.","Record time, cost, rework count, and reasons for accepting differences.","Can a success on the previous commit hide a missing test on this one?"],
   ["Recover","Reproduce delayed responses and missing records.","Document when to stop, who handles recovery, and what matched the server state.","When the test server stops, which record is the last one we can trust?"],
   ["Hand off","Repeat the work in a fresh environment using only the saved records.","List what the next person could not restore and estimate the loss.","Without the original AI, can we find and change the rule that turned the light green?"]
  ],[
   ['판정','같은 요청에서 서로 다른 결론이 나오는 최소 입력을 만든다.','정상, 거부, 보류로 갈리는 실제 사례를 합의한다.','재시도를 시작했는데 아직 결과가 돌아오지 않았다. 지금 배포해도 되는가?'],
   ['비교','같은 기록을 현재 방식과 대안에 넣고 결과를 비교한다.','시간과 비용, 다시 고친 횟수, 차이를 허용한 이유를 정리한다.','지난 커밋의 성공을 인정하면 이번 커밋에서 누락된 테스트가 가려지는가?'],
   ['복구','응답이 늦어지거나 기록이 사라지는 상황을 재현한다.','중단 조건과 복구 담당자, 서버 상태와 대조한 결과를 남긴다.','테스트 서버가 멈췄을 때 마지막으로 신뢰할 수 있는 기록은 어느 것인가?'],
   ['인계','저장된 기록만 받은 새 환경에서 작업을 다시 수행한다.','다음 담당자가 되살리지 못한 기능과 예상 손실을 기록한다.','처음 작업한 AI와 대화할 수 없어도 초록불이 켜진 근거를 찾고 바꿀 수 있는가?']
  ])
  el.innerHTML=`<div class="fg-weeks" role="group" aria-label="${tr('Week','주차')}">${weeks.map(([w],i)=>`<button><span class="fg-round">${i+1}</span>${w}</button>`).join('<i></i>')}</div><div class="fg-target" aria-live="polite"></div>`
  select(i=>{const w=weeks[i];qs('.fg-target').innerHTML=pair(tr("My task",'내가 할 일'),w[1],tr("What the team keeps",'팀이 남길 것'),w[2])+note(`<strong>${tr('Week '+(i+1),(i+1)+'주 차')}</strong> · ${w[3]}`)})
 }
}
