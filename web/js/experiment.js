window.mountExperiment = function (el, state) {
  const choices = [
    [tr('History','이력'), ['head', tr('Latest only','최신만')], ['carry', tr('Include prior','직전 포함')]],
    [tr('Attempt','시도'), ['last', tr('Last','마지막')], ['any', tr('Any','하나라도')]],
    [tr('Accept','통과 조건'), ['P', tr('Pass only','성공만')], ['PS', tr('Pass or skip','건너뜀 포함')]]
  ];
  const labels = { '-': tr('None','없음'), W: tr('Running','진행 중'), P: tr('Pass','성공'), F: tr('Fail','실패'), S: tr('Skip','건너뜀') };
  const number = value => value.toLocaleString(tr('en-US','ko-KR'));

  function evaluate() {
    const states = new Set(['--P-', 'P---', '--PW', '--FS']);
    for (let n = 0; n < 5 ** 4; n++) {
      let row = '';
      for (let i = 3; i >= 0; i--) row += '-WPFS'[Math.floor(n / 5 ** i) % 5];
      states.add(row);
    }
    const jobs = Array.from(states);
    const count = jobs.length;
    const truth = jobs.map(s => s[3] === 'P' || (s[3] === '-' && s[2] === 'P'));
    const results = Array.from({ length: 8 }, (_, mask) => {
      const rule = choices.map((group, i) => group[1 + ((mask >> (2 - i)) & 1)][0]);
      const [scope, pick, allowed] = rule;
      const chosen = jobs.map(row => {
        for (let i = 3; i >= (scope === 'head' ? 2 : 0); i--) {
          if (allowed.includes(row[i])) return i;
          if (pick === 'last' && row[i] !== '-') break;
        }
        return -1;
      });
      const errors = [];
      let green = 0;
      let missed = 0;
      for (let b = 0; b < count; b++) {
        for (let t = 0; t < count; t++) {
          const reference = truth[b] && truth[t];
          const pass = chosen[b] >= 0 && chosen[t] >= 0;
          if (pass) {
            green++;
            if (!reference) errors.push(b * count + t);
          } else if (reference) missed++;
        }
      }
      return { name: rule.join(' '), chosen, errors, green, missed };
    });
    return { jobs, count, results };
  }

  const { jobs, count, results } = evaluate();
  const baseline = results[0];
  let mask = state?.mask ?? 4;
  let cursor = state?.cursor ?? 0;
  el.innerHTML = `<div class="xp-lab">
    <div class="xp-choices">${choices.map(([label, ...options], i) => `
      <div class="xp-group" role="group" aria-label="${label}">
        <span>${label}</span>
        <div>${options.map(([word, desc], j) => `
          <button type="button" data-xp-bit="${4 >> i}" data-xp-value="${j}">
            <b>${word}</b>${desc}
          </button>`).join('')}</div>
      </div>`).join('')}
    </div>
    <div class="xp-output">
      <div class="xp-main">
        <div class="xp-heading"><strong>${tr('Green lights','초록 판정')}</strong><span>${tr(`${number(count ** 2)} synthetic inputs`,`합성 입력 ${number(count ** 2)}개`)}</span></div>
        <div class="xp-chart" aria-live="polite" aria-atomic="true"></div>
      </div>
      <div class="xp-sample">
        <div class="xp-heading">
          <strong class="xp-caption"></strong>
          <div class="xp-pages">
            <button type="button" aria-label="${tr('Previous counterexample','이전 반례')}" data-xp-dir="-1"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3-5 5 5 5"/></svg></button>
            <span class="xp-position"></span>
            <button type="button" aria-label="${tr('Next counterexample','다음 반례')}" data-xp-dir="1"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
          </div>
        </div>
        <div class="xp-history" aria-live="polite" aria-atomic="true"></div>
      </div>
    </div>
  </div>`;
  const find = selector => el.querySelector(selector);
  const buttons = el.querySelectorAll('[data-xp-bit]');
  const pages = el.querySelectorAll('[data-xp-dir]');

  function showCase() {
    el.xpState = { mask, cursor };
    const { errors, chosen } = results[mask];
    const example = errors[cursor] ?? 0;
    const pair = [Math.floor(example / count), example % count];
    const issue = errors.length > 0;
    find('.xp-caption').textContent = issue ? tr('Counterexample','반례') : tr('Matching case','일치 사례');
    find('.xp-pages').hidden = !issue;
    find('.xp-position').textContent = issue ? number(cursor + 1) + ' / ' + number(errors.length) : '';
    find('.xp-history').innerHTML = `
      <table aria-label="${tr('Build and test history','빌드 및 테스트 이력')}">
        <thead><tr><th rowspan="2">${tr('Job','작업')}</th><th colspan="2">${tr('Prior commit','직전 커밋')}</th><th colspan="2">${tr('Latest commit','최신 커밋')}</th></tr>
          <tr><th>${tr('First','1차')}</th><th>${tr('Retry','재시도')}</th><th>${tr('First','1차')}</th><th>${tr('Retry','재시도')}</th></tr></thead>
        <tbody>${pair.map((id, j) => `<tr><th scope="row">${[tr('Build','빌드'),tr('Test','테스트')][j]}</th>${Array.from(jobs[id], (code, i) =>
          `<td class="${i === chosen[id] ? 'xp-picked' : code === '-' ? 'xp-empty' : ''}">${labels[code]}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <div class="xp-outcome">
        <span>${tr('Reference','기준')} <b class="${issue ? 'xp-error' : ''}">${issue ? tr('Hold','보류') : tr('Green','초록')}</b></span>
        <span>${tr('Selected rule','선택 규칙')} <b>${tr('Green','초록')}</b></span>
      </div>`;
  }

  function render() {
    const selected = results[mask];
    buttons.forEach(button => button.setAttribute('aria-pressed', Number(!!(mask & button.dataset.xpBit)) === Number(button.dataset.xpValue)));
    find('.xp-chart').innerHTML = [baseline, selected].map((r, i) => `
      <div class="xp-legend"><span>${i ? tr('Selected','선택') : tr('Reference','기준')} <b>${r.name}</b></span><strong>${number(r.green)}</strong></div>
      <div class="xp-track" aria-hidden="true">
        <i style="width:${100 * (r.green - r.errors.length) / selected.green}%"></i>
        <i style="width:${100 * r.errors.length / selected.green}%"></i>
      </div>`).join('') + `
      <div class="xp-totals">
        <div>${tr('Both green','공통 초록')}<b>${number(selected.green - selected.errors.length)}</b></div>
        <div>${tr('False greens','잘못된 초록')}<b class="xp-error">${number(selected.errors.length)}</b></div>
        <div>${tr('Missed greens','놓친 초록')}<b>${number(selected.missed)}</b></div>
      </div>`;
    showCase();
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    const bit = Number(button.dataset.xpBit);
    mask = button.dataset.xpValue === '1' ? mask | bit : mask & ~bit;
    cursor = 0;
    render();
  }));
  pages.forEach(button => button.addEventListener('click', () => {
    const size = results[mask].errors.length;
    cursor = (cursor + Number(button.dataset.xpDir) + size) % size;
    showCase();
  }));
  render();
};
