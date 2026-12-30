// Standalone review sets. Exam answers and study progress never share keys.
(function (root) {
  'use strict';
  const data = root.N4_EXTENSION;
  if (!data) return;
  const { words, grammar, texts } = data;
  const labels = { words: 'Từ mới', grammar: 'Ngữ pháp', texts: 'Đọc hiểu', test: 'Tự kiểm tra' };
  // Reading practice belongs to each lesson. Mixed tests still include comprehension questions.
  const modes = ['words', 'grammar', 'test'];
  const key = 'minna_n4_prep_v1';
  const progress = new Map();

  function loadProgress() {
    progress.clear();
    try {
      const se = root.StorageEngine;
      const raw = (se && typeof se.secureGet === 'function')
        ? se.secureGet(key, '[]')
        : (typeof localStorage !== 'undefined' ? localStorage.getItem(key) : '[]');
      const entries = JSON.parse(raw || '[]');
      if (Array.isArray(entries)) {
        for (const entry of entries) {
          if (!Array.isArray(entry) || entry.length !== 2) continue;
          const [id, answer] = entry;
          if (/^(words|grammar|texts)-\d+$/.test(id) && [0,1,2,3].includes(answer)) progress.set(id, answer);
        }
      }
    } catch (_) { /* Private browsing still supports practice. */ }
  }

  function saveProgress() {
    try {
      const serialized = JSON.stringify([...progress]);
      const se = root.StorageEngine;
      if (se && typeof se.secureSet === 'function') {
        se.secureSet(key, serialized);
      } else if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, serialized);
      }
    } catch (_) {}
  }

  loadProgress();

  function shuffle(items) {
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function exercise(section, index) {
    const row = data[section][index];
    if (section !== 'words') return row.slice(-6);
    const [word, reading, meaning, example] = row;
    // Stable alternatives keep the meaning of saved responses across sessions.
    return [word, meaning, ...[17,39,68].map(n => words[(index+n)%words.length][2]), reading + ' · ' + example];
  }

  function render(escape, audio) {
    loadProgress();
    let mode = 'words';
    let page = 0;
    let filter = '';
    let items = [];
    const answers = new Map();
    const orders = new Map();
    const sample = (name, n) => shuffle(data[name].map((_, i) => [name, i])).slice(0,n);
    function startTest() {
      items = [...sample('words', 10), ...sample('grammar', 5), ...sample('texts', 5)];
      answers.clear();
      orders.clear();
    }

    function card(section, index, number) {
      const row = data[section][index];
      const test = mode === 'test';
      const id = section + '-' + index;
      const response = (test ? answers : progress).get(id);
      const [prompt, ...parts] = exercise(section, index);
      const why = parts.pop();
      const answered = response !== undefined;
      if (!orders.has(id)) orders.set(id, shuffle([0,1,2,3]));
      const options = orders.get(id).map(i => `<button type="button" data-pick="${i}"
        ${answered ? 'disabled' : ''} class="${answered && !i ? 'n4-right' : response === i ? 'n4-wrong' : ''}"
        lang="${section === 'words' ? 'vi' : 'ja'}">${answered && !i ? '✓ ' : response === i ? '✗ ' : ''}${escape(parts[i])}</button>`).join('');
      const note = section === 'grammar' && !test ? `<details><summary>${escape(row[0])} · ${escape(row[1])}</summary>
        <p>${escape(row[2])}</p><p lang="ja">${escape(row[3])}</p>${escape(row[4])}</details>` : '';
      const passage = section === 'texts' ? `<p class="n4-text" lang="ja">${escape(row[1])}</p>` : '';
      const word = section === 'words' && !test ? `${audio(row[1], 'Nghe ' + row[0])}
        <details><summary>Xem cách đọc và ví dụ</summary><p lang="ja">${escape(row[1])} · ${escape(row[3])}</p></details>` : '';
      return `<article class="ms-card" data-item="${id}">
        <small>${labels[section]} · ${number}</small>
        ${note}${passage}<div class="n4-question"><strong lang="ja">${escape(prompt)}</strong> ${word}</div>
        <div class="n4-options">${options}</div>
        <div role="status" tabindex="-1">${answered ? `<b>${response === 0 ? 'Chính xác' : 'Cần ôn lại'} · ${escape(parts[0])}</b><br>${escape(why)}
        ${test ? '' : '<button type="button" data-retry>Làm lại câu này</button>'}` : ''}</div>
      </article>`;
    }

    function panel() {
      const test = mode === 'test';
      const list = test ? items : data[mode].map((_,i)=>[mode,i])
        .filter(([s,i])=>!filter || data[s][i].slice(0, s==='words'?3:2).join(' ').toLowerCase().includes(filter.trim().toLowerCase()));
      const size = test ? 20 : 5;
      const pages = Math.ceil(list.length / size);
      const scores = list.map(([s,i]) => (test ? answers : progress).get(s+'-'+i));
      const done = scores.filter(x=>x!==undefined).length;
      const correct = scores.filter(x=>x===0).length;
      const nav = modes.map(id => `<button type="button" data-mode-n4="${id}" aria-pressed="${mode===id}">${labels[id]} ${data[id]?.length || 20}</button>`).join('');
      const pager = `<div class="n4-tools"><button type="button" data-page="${page-1}" ${page===0?'disabled':''}>Trước</button>
        <select aria-label="Chọn nhóm câu">${Array.from({length:pages},(_,i)=>`<option value="${i}" ${i===page?'selected':''}>Câu ${i*size+1}–${Math.min(list.length,(i+1)*size)}</option>`).join('')}</select>
        <button type="button" data-page="${page+1}" ${page===pages-1?'disabled':''}>Tiếp</button></div>`;
      const summary = `Đã làm ${done}/${list.length} · Đúng ${correct}${test ? ' · Điểm tự luyện, không quy đổi điểm JLPT' : ''}`;
      const results = test && done===20 ? `<div class="ms-card" role="status"><b>${summary}</b><p>${['words','grammar','texts'].map(s=>{
        const ids = list.filter(([name])=>name===s);
        return labels[s]+' '+ids.filter(([name,i])=>answers.get(name+'-'+i)===0).length+'/'+ids.length;
      }).join(' · ')}</p><button type="button" data-new-test>Làm bộ khác</button></div>` : '';
      const search = test ? '' : `<form class="n4-tools" data-n4-find>
        <input type="search" name="term" aria-label="Tìm trong ${labels[mode]}" placeholder="Tìm trong ${labels[mode]}…" maxlength="80" value="${escape(filter)}">
        <button type="submit">Tìm</button>${filter ? '<button type="button" data-clear>Tất cả</button>' : ''}</form>`;
      return `<div class="n4-tools">${nav}</div>${search}<p>${list.length ? summary : 'Chưa có kết quả. Thử từ khác hoặc chọn Tất cả.'}</p>${test || !pages ? '' : pager}
        ${list.slice(page*size,(page+1)*size).map(([s,i],j)=>card(s,i,test ? j+1 : i+1)).join('')}${test ? results : pages ? pager : ''}`;
    }

    function update(node, target, index) {
      const panelNode = node.closest('.n4-prep');
      const opened = target ? Array.from(panelNode.querySelectorAll('details[open]'), el=>el.closest('[data-item]').dataset.item) : [];
      panelNode.innerHTML = panel();
      if (target) {
        for (const id of opened) panelNode.querySelector(`[data-item="${id}"] details`)?.setAttribute('open','');
        const focus = panelNode.querySelector(`[data-item="${target}"] ${index === undefined ? '[data-pick]' : '[role=status]'}`);
        focus?.focus({preventScroll:true});
      } else {
        panelNode.focus({preventScroll:true});
        panelNode.scrollIntoView({block:'start'});
      }
    }

    onAction = (button) => {
      const d = button.dataset;
      if (button.tagName==='FORM' || d.clear !== undefined) {
        filter = button.elements?.term?.value.trim() || '';
        page = 0;
      } else if (modes.includes(d.modeN4)) {
        mode = d.modeN4;
        filter = '';
        page = 0;
        if (mode==='test' && !items.length) startTest();
      } else if (d.newTest !== undefined) startTest();
      else if (d.page !== undefined || button.tagName==='SELECT') page = Number(d.page ?? button.value);
      else {
        const id = button.closest('[data-item]')?.dataset.item;
        if (!id) return;
        const scores = mode==='test' ? answers : progress;
        if (d.retry !== undefined) scores.delete(id);
        else if (!scores.has(id)) scores.set(id, Number(d.pick));
        if (scores===progress) {
          saveProgress();
        }
        return update(button,id,d.pick);
      }
      update(button);
    };
    return `<div class="n4-prep" tabindex="-1">${panel()}</div>`;
  }

  let onAction;
  document.addEventListener('submit', e => {
    if (!e.target.matches?.('.n4-prep [data-n4-find]')) return;
    e.preventDefault();
    onAction?.(e.target);
  });
  document.addEventListener('click', e => {
    const button = e.target.closest?.('.n4-prep button:is([data-pick],[data-retry],[data-mode-n4],[data-new-test],[data-page],[data-clear])');
    if (button && !button.disabled) onAction?.(button);
  });
  document.addEventListener('change', e => {
    if (e.target.matches?.('.n4-prep select')) onAction?.(e.target);
  });
  root.N4Prep = {render};
})(window);
