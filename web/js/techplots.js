window.mountTechPlot = function(el, id) {
  const num = (n, places = 2) => n.toLocaleString(tr('en-US','ko-KR'), {maximumFractionDigits: places})
  const find = name => el.querySelector('.tp-' + name)
  const render = html => { el.innerHTML = '<div class="tp-plot">' + html + '</div>' }
  const control = (name, label, min, max, value, unit) => `
    <label class="tp-control">
      <span>${label}</span><output>${value}${unit}</output>
      <input class="tp-${name}" type="range" min="${min}" max="${max}" value="${value}" data-unit="${unit}" aria-label="${label}">
    </label>`
  const slider = name => {
    const input = find(name)
    const value = +input.value
    const label = value + input.dataset.unit
    input.parentNode.querySelector('output').textContent = label
    input.setAttribute('aria-valuetext', label)
    input.style.setProperty('--tp-ratio', (value - input.min) / (input.max - input.min) * 100 + '%')
    return value
  }
  const tabs = (label, options) => `
    <div class="tp-tabs" role="group" aria-label="${label}">
      ${options.map((text, i) => `<button type="button" aria-pressed="${i === 0}">${text}</button>`).join('')}
    </div>`
  const choices = handler => {
    const buttons = [...find('tabs').querySelectorAll('button')]
    buttons.forEach((b, i) => b.addEventListener('click', () => {
      buttons.forEach(btn => btn.setAttribute('aria-pressed', btn === b))
      handler(i)
    }))
    handler(0)
  }
  const metric = (label, result) => `<div><span>${label}</span><b>${result}</b></div>`
  if (id === 3) {
    const seconds = tr(' s','초'), factor = tr('×','배')
    render(`
      <div class="tp-split">
        <div class="tp-time">
          <div class="tp-key">
            <span>${tr('Wait','대기')}</span><span>${tr('Compute','계산')}</span><span>${tr('Copy','복사')}</span>
          </div>
          <div class="tp-bars"></div>
          <div class="tp-eq"></div>
        </div>
        <div class="tp-sliders">
          ${control('portion',tr('Initial compute time','기존 계산 시간'),0,100,20,seconds)}
          ${control('speed',tr('Compute speedup','계산 가속 배수'),1,20,10,factor)}
          ${control('copy',tr('Extra copy time','추가 복사 시간'),0,20,3,seconds)}
        </div>
      </div>
      <div class="tp-results" aria-live="polite"></div>
      <div class="tp-basis">${tr('Assumptions · KRW 600,000 to port the code / KRW 1,200 per hour saved','가정 · 추가 개발비 60만 원 / 시간당 변동 요금 1,200원')}</div>`)
    function update() {
      const portion = slider('portion'), speed = slider('speed'), copy = slider('copy')
      const wait = 100 - portion, time = wait + portion / speed + copy
      const savedScaled = portion * (speed - 1) - copy * speed
      const saved = savedScaled / speed
      const bar = (name, total, segments) => `
        <div class="tp-time-label"><span>${name}</span><b>${num(total)}${seconds}</b></div>
        <div class="tp-track" aria-hidden="true">${segments.map(n =>
          `<i style="width:${100 * n / Math.max(100, time)}%"></i>`).join('')}</div>`
      find('bars').innerHTML = bar(tr('Original run','기존 실행'), 100, [wait, portion, 0]) +
        bar(tr('After porting the compute step','계산 구간 이식 후'), time, [wait, portion / speed, copy])
      find('eq').textContent = `${wait} + ${portion} ÷ ${speed} + ${copy} ${Number.isInteger(100 * portion / speed) ? '=' : '≈'} ${num(time)}${seconds}`
      find('results').innerHTML = metric(tr('Overall speedup','전체 속도'), (100 / time).toFixed(2) + factor) +
        metric(saved >= 0 ? tr('Saved per run','회당 단축') : tr('Added per run','회당 증가'), num(Math.abs(saved)) + seconds) +
        metric(tr('Break-even point','손익분기점'), savedScaled > 0 ? num(Math.ceil(1800000 * speed / savedScaled)) + tr(' runs','회') : tr('Never','회수 불가'))
    }
    find('sliders').addEventListener('input', update)
    update()
  }
  if (id === 6) {
    render(`
      <div class="tp-toolbar">
        <div class="tp-lead"><strong>26.5%</strong><span>${tr('Mean gain for foreground tasks · 120 configurations','전경 지표 평균 개선율 · 120개 구성')}</span></div>
        ${tabs(tr('Scale','표시 기준'), [tr('Gain','개선율'), 'EEVDF = 100'])}
      </div>
      <div class="tp-compare" aria-live="polite"></div>
      <div class="tp-pair">
        <div><b>${tr('Redis + CPU load','Redis + CPU 부하')}</b><span>${tr('P99 latency for one configuration','개별 구성의 P99 지연')}</span></div>
        <div><strong>10.06 → 6.40 ms</strong><span>${tr('Two existing schedulers achieved lower latency.','기존 스케줄러 두 개는 이보다 지연이 짧았다.')}</span></div>
      </div>`)
    const rows = [['Redis', 32.2],['memcached', 30.4],['Nginx', 26.9],['Sysbench CPU', 16.3]]
    choices(indexed => {
      const max = indexed ? 125 : 40
      const ticks = indexed ? [0, 25, 50, 75, 100, 125] : [0, 10, 20, 30, 40]
      find('compare').innerHTML = rows.map(([name, d], i) => {
        const value = indexed ? 100 + (i === 3 ? d : -d) : d
        return `<div class="tp-row">
          <div><b>${name}</b><span>${i === 3 ? tr('Throughput gain','처리량 증가') : tr('P99 latency drop','P99 지연 감소')}</span></div>
          <div class="tp-meter ${indexed ? 'tp-indexed' : ''}" aria-hidden="true">
            <i style="width:${value / max * 100}%"></i>
          </div>
          <strong>${value.toFixed(1)}${indexed ? '' : '%'}</strong>
        </div>`
      }).join('') + `<div class="tp-axis" aria-hidden="true">${ticks.map(n => '<span>' + n + '</span>').join('')}</div>`
    })
  }
  if (id === 10) {
    const specs = [[200,2],[400,2],[200,4]]
    render(`
      <div class="tp-toolbar">
        <div class="tp-lead" aria-live="polite"></div>
        ${tabs(tr('Hardware','가속기 사양'),[tr('Baseline','기본 장비'),tr('2× compute','연산기 2배'),tr('2× bandwidth','대역폭 2배')])}
      </div>
      <div class="tp-axis-label tp-legend"><span>${tr('Throughput ceiling (TFLOP/s)','처리량 상한 (TFLOP/s)')}</span><span class="tp-spec"></span></div>
      <div class="tp-graph">
        <div class="tp-yaxis" aria-hidden="true">${[400,300,200,100,0].map(v=>`<span>${v}</span>`).join('')}</div>
        <svg class="tp-line" viewBox="0 0 250 400" role="img" preserveAspectRatio="none">
          <path class="tp-shade"></path>
          <path class="tp-reference" d="M0 400 L100 200 H250"></path>
          <path class="tp-profile"></path>
          <path class="tp-pointer"></path>
        </svg>
        <i class="tp-dot"></i>
        <div class="tp-xaxis" aria-hidden="true">${[0,50,100,150,200,250].map(v=>`<span>${v}</span>`).join('')}</div>
      </div>
      <div class="tp-axis-label tp-xname">${tr('Arithmetic intensity (FLOP/B)','연산 집약도 (FLOP/B)')}</div>
      <div class="tp-roof-control">
        ${control('intensity',tr('Operations per byte transferred','전송 1바이트당 연산'),1,250,20,tr(' FLOP','회'))}
        <div class="tp-roof-result" aria-live="polite"></div>
      </div>`)
    let spec
    function update() {
      const [compute, bw] = spec, x = slider('intensity')
      const knee = compute / bw, y = Math.min(compute, bw * x)
      const limit = x === knee ? tr('Both limits reached','두 자원 동시 한계') : x < knee ? tr('Memory bandwidth limit','메모리 대역폭 한계') : tr('Compute limit','연산기 한계')
      const profile = `M0 400 L${knee} ${400-compute} H250`
      find('spec').textContent = `${tr('Compute','연산기')} ${compute} TFLOP/s · ${tr('Bandwidth','대역폭')} ${bw} TB/s`
      find('shade').setAttribute('d', profile + ' V400 Z')
      find('profile').setAttribute('d', profile)
      find('pointer').setAttribute('d', `M0 ${400-y} H${x} V400`)
      find('reference').style.display = spec === specs[0] ? 'none' : ''
      find('dot').style.left = x / 250 * 100 + '%'
      find('dot').style.bottom = y / 4 + '%'
      find('line').setAttribute('aria-label', tr(`At ${x} FLOP/B, the throughput ceiling is ${y} TFLOP/s. Ridge point at ${knee} FLOP/B.`, `연산 집약도 ${x}일 때 처리량 상한 ${y} TFLOP/s. 전환점 ${knee} FLOP/B`))
      find('lead').innerHTML = `<strong>${y} <small>TFLOP/s</small></strong><span>${limit}</span>`
      find('roof-result').innerHTML = `<b>min(${compute}, ${bw} × ${x}) = ${y}</b><span>${tr('Ridge point','전환점')} ${knee} FLOP/B${spec === specs[0] ? '' : tr(' · Dashed line shows baseline',' · 점선은 기본 장비')}</span>`
    }
    find('intensity').addEventListener('input', update)
    choices(i => { spec = specs[i]; update() })
  }
}
