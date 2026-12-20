(() => {
  const num = n => n.toLocaleString(tr('en-US','ko-KR'), {maximumFractionDigits:3});
  const compact = n => Math.abs(n)>=1000000 ? num(n/1000000)+'M' : Math.abs(n)>=1000 ? num(n/1000)+'k' : num(n);
  const won = n => tr('KRW '+compact(n),num(n/10000)+'만 원');
  const mins = n => num(n)+tr(' min','분');
  const metric = (label,value,detail,bad=false) => `<div class="ec-metric"><span>${label}</span><strong class="${bad?'ec-loss':''}">${value}</strong><small>${detail}</small></div>`;
  const key = (name,color) => `<span class="ec-key"><i style="background:${color}"></i>${name}</span>`;
  const green = 'var(--accent)', gray = '#667d89', amber = '#c15a25';
  function plot(rows,ticks,content,label){
    return `<div class="ec-chart" role="img" aria-label="${label}">
      ${rows.map(([pos,v])=>`<div class="ec-guide" style="bottom:${pos}%"><span>${v}</span></div>`).join('')}
      ${content}
      <div class="ec-axis">${ticks.map(t=>`<span>${t}</span>`).join('')}</div>
    </div>`;
  }

  function os(customers,monthly,months){
    const n = customers * monthly * months;
    const base = n * 12, dedicated = 90000 + n * 9, gain = base - dedicated;
    const limit = [60000,120000,240000,600000,1200000,2400000,6000000,12000000,24000000].find(m=>m>=n);
    const ceil = limit * 12;
    const y = v => 100 * v / ceil, x = v => 100 * v / limit;
    const points = [[n,base,gray],[n,dedicated,green],[30000,360000,'var(--ink)']];
    const lines = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--soft)" d="M${x(30000)},${100-y(360000)} L100,0 V${100-y(90000+9*limit)} Z"/>
        <path class="ec-stroke ec-dash" d="M${x(30000)} 0V100"/>
        <path class="ec-stroke" stroke="${gray}" d="M0,100 L100,0"/>
        <path class="ec-stroke" stroke="${green}" d="M0,${100-y(90000)} L100,${100-y(90000+9*limit)}"/>
        </svg>
        ${points.map(([u,v,c])=>`<i class="ec-pin" style="left:${x(u)}%;bottom:${y(v)}%;background:${c}"></i>`).join('')}`;
    return `<div class="ec-metrics">
        ${metric(tr('Jobs per validation','검증 1회당 실행량'),num(n)+tr('','건'),tr('Break-even at 30,000 jobs','손익분기점 30,000건'))}
        ${metric(tr('Specialized image','특화 환경'),gain===0?tr('Equal cost','비용 동일'):won(Math.abs(gain))+(gain<0?tr(' extra',' 추가'):tr(' saved',' 절감')),tr('KRW 3 saved per job · KRW 90k to validate','건당 3원 절감 · 검증비 9만 원'),gain<0)}
      </div>
      <div class="ec-keys">${key(tr('Standard ','표준 ')+won(base),gray)}${key(tr('Specialized ','특화 ')+won(dedicated),green)}</div>
      ${plot([0,25,50,75,100].map(p=>[p,tr(compact(p/100*ceil),num(p/100*ceil/10000))]),[0,1,2,3,4].map(i=>tr(compact(limit*i/4)+(i===4?' jobs':''),num(limit*i/40000)+(i===4?'만 건':''))),lines,tr('Both environments cost KRW 360,000 at 30,000 jobs. Beyond that point, the specialized image costs less.','누적 비용은 3만 건에서 두 환경이 각각 36만 원이며 이후 특화 환경이 더 낮다.'))}
      <div class="ec-caption">${tr('Total cost (KRW) · Standard 12 per job · Specialized 9 per job','누적 비용(만 원) · 표준 12원/건 · 특화 9원/건')}</div>`;
  }

  function labor(build,review,follow){
    const total=build+review+follow, delta=total-140, cap=Math.ceil(Math.max(140,total)/50)*50;
    const colors=[green,'#85c6b5','#e69864'];
    function bar(title,arr) {
      const sum=arr.reduce((a,b)=>a+b);
      return `<div class="ec-barhead"><span>${title}</span><b>${mins(sum)}</b></div>
        <div class="ec-bar" role="img" aria-label="${tr(`Implementation ${arr[0]} min, review ${arr[1]} min, follow-up fixes ${arr[2]} min`,`구현 ${arr[0]}분, 검토 ${arr[1]}분, 후속 수정 ${arr[2]}분`)}">
        ${arr.map((m,i)=>`<span style="width:${100*m/cap}%;background:${colors[i]}"></span>`).join('')}</div>`;
    }
    return `<div class="ec-metrics">
        ${metric(tr('Total time with AI','AI 사용 시 총 투입'),mins(total),tr(delta===0?'Same as the 140 min baseline':mins(Math.abs(delta))+(delta>0?' above':' below')+' the 140 min baseline','기존 140분 대비 '+(delta===0?'동일':Math.abs(delta)+'분 '+(delta>0?'증가':'감소'))),delta>0)}
        ${metric(tr('Change in time','시간 변화율'),(delta>0?'+':'')+(delta/140*100).toFixed(1)+'%',build+review>140?tr('Coding and review alone exceed the baseline','구현과 검토만으로 기준 초과'):tr('Break-even at '+(140-build-review)+' min of fixes','후속 수정 '+(140-build-review)+'분에서 동일'),delta>0)}
      </div>
      <div class="ec-keys">${[tr('Implementation','구현'),tr('Review','검토'),tr('Follow-up fixes','후속 수정')].map((k,i)=>key(k,colors[i])).join('')}</div>
      ${bar(tr('Baseline','기존 방식'),[100,25,15])}
      ${bar(tr('With AI','AI 사용'),[build,review,follow])}
      <div class="ec-scale"><span>0</span><span>${cap/2}</span><span>${mins(cap)}</span></div>
      <div class="ec-caption">${tr('Baseline · 100 min coding + 25 min review + 15 min follow-up fixes','기존 방식 · 구현 100분 + 검토 25분 + 후속 수정 15분')}</div>`;
  }

  function migration(gross,hours){
    const net=gross-hours*8, pay=net>0?1600/net:Infinity;
    const min=Math.floor(Math.min(-1600,-1600+net*24)/500)*500;
    const max=Math.max(500,Math.ceil((-1600+net*24)/500)*500);
    const scale=v=>100*(v-min)/(max-min), zero=scale(0);
    const marks=[min,0,max];
    const columns=Array.from({length:25},(_,i)=>{
      const v=net*i-1600;
      return `<i style="bottom:${Math.min(zero,scale(v))}%;height:${Math.abs(scale(v)-zero)}%;background:${v<0?'#eaa17c':green}"></i>`;
    }).join('');
    const chart=`<div class="ec-cols">${columns}</div><div class="ec-zero" style="bottom:${zero}%"></div>`;
    return `<div class="ec-metrics">
        ${metric(tr('Monthly net savings','월 순절감액'),won(net*10000),tr('Extra review ','추가 검토비 ')+won(hours*80000)+tr('/month','/월'),net<0)}
        ${metric(tr('Payback period','단순 회수 기간'),net>0?(Number.isInteger(pay)?num(pay):tr('≈ ','약 ')+num(Math.round(pay*10)/10))+tr(' mo','개월'):tr('No payback','회수 불가'),tr('Migration cost KRW 16M','이전 비용 1,600만 원'))}
      </div>
      <div class="ec-keys">${key(tr('Unrecovered cost','미회수액'),'#eaa17c')}${key(tr('Gain after payback','회수 후 이익'),green)}</div>
      ${plot(marks.map(m=>[scale(m),tr(compact(m*10000),num(m))]),['0','6','12','18',tr('24 mo','24개월')],chart,tr('Cumulative net savings. After 12 months, KRW '+num((12*net-1600)*10000)+'. After 24 months, KRW '+num((24*net-1600)*10000)+'.','월별 누적 순절감액. 12개월 후 '+num(12*net-1600)+'만 원, 24개월 후 '+num(24*net-1600)+'만 원'))}
      <div class="ec-caption">${tr('Cumulative net savings (KRW) · KRW 80k/hour · After 12 months ','누적 손익(만 원) · 시간당 8만 원 · 12개월 후 ')}<b>${won((net*12-1600)*10000)}</b></div>`;
  }

  function errors(rate,n){
    const a=Math.round((rate/100)**n*1000), b=rate*10;
    const dots=(type,count,formula,token)=>{
      const rows=Math.floor(count/40), partial=count%40;
      return `<div class="ec-risk"><span>${type}</span><strong>${num(count/10)}%</strong>
        <svg viewBox="0 0 400 250" aria-hidden="true">
          <defs>${['#dfe8e5',amber].map((color,i)=>`<pattern id="ec-d-${token}-${i}" patternUnits="userSpaceOnUse" width="10" height="10"><circle cx="5" cy="5" r="3.6" fill="${color}"/></pattern>`).join('')}</defs>
          <rect width="400" height="250" fill="url(#ec-d-${token}-0)"/>
          <path d="M0 0 H400 V${10*rows} H${partial*10} v10 H0 Z" fill="url(#ec-d-${token}-1)"/>
        </svg>
        <b>${tr(`${count} in 1,000`,`1,000건 중 ${count}건`)}</b><small>${formula}</small></div>`;
    };
    return `<div class="ec-risks">${dots(tr('Independent','독립'),a,'p'+['','¹','²','³'][n]+' = '+num((rate/100)**n),'free')}${dots(tr('Fully dependent','완전 의존'),b,'p = '+num(rate/100),'shared')}</div>
    <div class="ec-keys ec-riskkey">${key(tr('All wrong','모두 오판'),amber)}${key(tr('At least one correct','한 곳 이상 올바른 판정'),'#dfe8e5')}</div>
    <div class="ec-caption">${tr(`Joint error rate under full dependence · <b>${num(b/a)}×</b> the rate under independence`,`동시 오판 기댓값 · 완전 의존 시 독립의 <b>${num(b/a)}배</b>`)}</div>`;
  }

  window.mountEconomy = (el,id)=>{
    const figs = {
      5:[os,[[tr('Customers','고객 수'),1,100,1,1,tr('','곳')],[tr('Jobs per customer per month','고객당 월 실행량'),1000,20000,1000,10000,tr('','건')],[tr('Revalidation interval','재검증 주기'),1,6,1,2,tr(' mo','개월')]]],
      11:[labor,[[tr('Coding with AI','AI 구현'),10,120,5,50,tr(' min','분')],[tr('Review','검토'),5,90,5,45,tr(' min','분')],[tr('Follow-up fixes','후속 수정'),0,120,5,60,tr(' min','분')]]],
      13:[migration,[[tr('Monthly savings before review','월 절감액 · 검토비 전'),50,400,10,200,v=>won(v*10000)],[tr('Extra review per month','월 추가 검토'),0,40,1,15,tr(' h','시간')]]],
      14:[errors,[[tr('Individual error rate','개별 오판 확률'),10,90,10,10,'%'],[tr('Review channels','심사 채널'),1,3,1,3,tr('','곳')]]]
    };
    const [render,parameters]=figs[id];
    el.innerHTML=`<div class="ec-wrap"><div class="ec-layout">
      <div class="ec-controls">${parameters.map(([name,min,max,step,v,u])=>`
      <label class="ec-control"><span>${name}</span><output></output>
      <input type="range" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${name}"></label>`).join('')}</div>
      <div class="ec-figure"></div></div></div>`;
    const inputs=Array.from(el.querySelectorAll('.ec-control input'));
    const area=el.querySelector('.ec-figure');
    function update(){
      const vals=inputs.map((input,i)=>{
        const v=Number(input.value), unit=parameters[i][5];
        const stamp=typeof unit==='function'?unit(v):num(v)+unit;
        input.previousElementSibling.textContent=stamp;
        input.setAttribute('aria-valuetext',stamp);
        input.style.setProperty('--ec-value',100*(v-input.min)/(input.max-input.min)+'%');
        return v;
      });
      area.innerHTML=render(...vals);
    }
    inputs.forEach(input=>input.addEventListener('input',update));
    update();
  };
})();
