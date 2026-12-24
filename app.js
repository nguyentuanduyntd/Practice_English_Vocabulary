import { LEVELS, AVATARS, img } from './words.js';
import { buildLesson, pickOptions, isRight } from './lesson.js';

const app = document.getElementById('app');
const card = document.getElementById('card');
const COLORS = ['#ffd369', '#8cc9ea', '#b5d98a', '#ffb585'];

/* ---------- Lưu trên máy ---------- */
const KEY = 'dan-tu';
let me = null;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved?.name && LEVELS[saved.level] && AVATARS.includes(saved.avatar)) me = { learned: {}, ...saved };
} catch { /* chưa có hoặc hỏng: coi như người mới */ }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* trình duyệt chặn lưu: vẫn học được phiên này */ }
}

/* ---------- Âm thanh ---------- */
function speak(text, rate = 0.9) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  const voices = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang));
  u.voice = voices.find(v => /natural|google|samantha/i.test(v.name)) || voices[0] || null;
  u.rate = rate;
  speechSynthesis.speak(u);
}
window.speechSynthesis?.getVoices(); // Chrome chỉ nạp danh sách giọng sau lần gọi đầu

let audio;
function ding(right) {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  (right ? [660, 990] : [240, 190]).forEach((freq, i) => {
    const t = audio.currentTime + i * 0.09;
    const osc = new OscillatorNode(audio, { frequency: freq, type: 'triangle' });
    const gain = new GainNode(audio, { gain: 0.18 });
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}

/* ---------- Mảnh giao diện dùng chung ---------- */
const $ = sel => app.querySelector(sel);
const sticker = (src, alt = '', cls = '') => `<img class="sticker ${cls}" src="${src}" alt="${alt}" width="288" height="288" draggable="false">`;
const ICON = {
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.2a8 8 0 0 1 0 11.6" fill="none"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};
const listenButtons = () => `
  <div class="say">
    <button type="button" class="round" data-say="0.9" aria-label="Nghe">${ICON.speaker}</button>
    <button type="button" class="round slow" data-say="0.5" aria-label="Nghe chậm">${sticker(img('🐢'))}</button>
  </div>`;
const wordCard = w => `
  ${sticker(w.img, '', 'hero')}
  <h1 tabindex="-1" lang="en">${w.en}</h1>
  <p class="ipa" lang="en">${w.ipa}</p>
  <p class="meaning">${w.vi}</p>
  ${listenButtons()}`;
const wireListen = (root, word) => root.querySelectorAll('[data-say]').forEach(b => {
  b.onclick = () => speak(word.en, +b.dataset.say);
});

function show(html, cls, color = '') {
  app.className = cls;
  document.body.style.setProperty('--sheet', color || 'var(--ground)');
  app.innerHTML = html;
  scrollTo(0, 0);
  ($('[data-focus]') || $('h1'))?.focus({ preventScroll: true });
}

/* ---------- Tạo hồ sơ: avatar + tên, rồi level ---------- */
function setup() {
  const draft = { learned: {}, name: '', avatar: AVATARS[0], level: '', ...me };

  function who() {
    show(`
      <form>
        <h1 tabindex="-1">Bạn là ai?</h1>
        ${sticker(img(draft.avatar), '', 'hero')}
        <label class="nametag">
          <span>Tên của bạn</span>
          <input name="name" maxlength="16" autocomplete="nickname" required>
        </label>
        <fieldset class="avatars">
          <legend class="sr">Chọn avatar</legend>
          ${AVATARS.map((a, i) => `
            <label><input class="sr" type="radio" name="avatar" value="${a}" ${a === draft.avatar ? 'checked' : ''}>
            ${sticker(img(a), `Avatar ${i + 1}`)}</label>`).join('')}
        </fieldset>
        <button class="main">Tiếp</button>
      </form>`, 'setup', COLORS[0]);
    const form = $('form');
    form.name.value = draft.name;
    form.onchange = () => {
      draft.avatar = form.avatar.value;
      const hero = $('.hero');
      hero.src = img(draft.avatar);
      hero.classList.remove('pop');
      void hero.offsetWidth; // chạy lại hiệu ứng
      hero.classList.add('pop');
    };
    form.onsubmit = e => {
      e.preventDefault();
      draft.name = form.name.value.trim();
      if (!draft.name) { form.name.value = ''; form.name.reportValidity(); return; }
      level();
    };
  }

  function level() {
    show(`
      <h1 tabindex="-1">Chọn level</h1>
      <div class="levels">
        ${Object.keys(LEVELS).map(lv => `<button type="button" data-level="${lv}" aria-pressed="${lv === draft.level}">${lv}</button>`).join('')}
      </div>
      <button type="button" class="plain">Quay lại</button>`, 'setup', COLORS[1]);
    $('.plain').onclick = who;
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => {
      me = { ...draft, level: b.dataset.level };
      save();
      go('');
    });
  }
  who();
}

/* ---------- Album ---------- */
function album() {
  const topics = LEVELS[me.level];
  show(`
    <header>
      <a class="me" href="#ho-so" aria-label="Sửa hồ sơ">${sticker(img(me.avatar))}<h1 tabindex="-1"></h1></a>
      <p class="total"><b>${Object.keys(me.learned).length}</b> sticker</p>
    </header>
    <nav class="tabs" aria-label="Level">
      ${Object.keys(LEVELS).map(lv => `<button type="button" aria-pressed="${lv === me.level}">${lv}</button>`).join('')}
    </nav>
    <div class="sheets">
      ${topics.map((t, i) => {
        const have = t.words.filter(w => me.learned[w.en]).length;
        return `
        <section class="sheet" style="--sheet:${COLORS[i]}">
          <div class="title"><h2 lang="en">${t.en}</h2><p>${t.vi}</p><b>${have}/${t.words.length}</b></div>
          ${stickerGrid(t.words)}
          <a class="main" href="#hoc/${i}" aria-label="${have === t.words.length ? 'Ôn lại' : 'Học'} ${t.vi}">${have === t.words.length ? 'Ôn lại' : 'Học'}</a>
        </section>`;
      }).join('')}
    </div>`, 'album');
  $('header h1').textContent = me.name;
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
    me.level = b.textContent;
    save();
    album();
    $('.tabs [aria-pressed=true]').focus();
  });
  const all = topics.flatMap(t => t.words);
  app.querySelectorAll('[data-word]').forEach(b => b.onclick = () => openCard(all.find(w => w.en === b.dataset.word)));
}

const stickerGrid = (words, fresh = []) => `
  <div class="grid">
    ${words.map(w => me.learned[w.en]
      ? `<button type="button" data-word="${w.en}" lang="en" class="${fresh.includes(w) ? 'slap' : ''}" style="--n:${fresh.indexOf(w)}">${sticker(w.img, w.en)}</button>`
      : `<span>${sticker(w.img, '', 'empty')}</span>`).join('')}
  </div>`;

function openCard(word) {
  card.innerHTML = wordCard(word) + `<form method="dialog"><button class="main">Đóng</button></form>`;
  wireListen(card, word);
  card.showModal();
  speak(word.en);
}
card.onclick = e => { if (e.target === card) card.close(); };

/* ---------- Bài học ---------- */
function lesson(index) {
  const topic = LEVELS[me.level][index];
  if (!topic) return go('');
  const color = COLORS[index];
  const { review, words, steps } = buildLesson(topic.words, me.learned);
  const queue = [...steps];
  let done = 0;

  function next() {
    if (!queue.length) return finish();
    const { type, word } = queue[0];
    const choice = type === 'look' || type === 'listen';
    const body = {
      meet: () => wordCard(word),
      look: () => `
        <h1 tabindex="-1">Đây là từ nào?</h1>
        ${sticker(word.img, word.vi, 'hero')}`,
      listen: () => `
        <h1 tabindex="-1">Bạn nghe thấy gì?</h1>
        ${listenButtons()}
        <button type="button" class="plain" id="deaf">Không nghe được</button>`,
      write: () => `
        <h1 tabindex="-1">Viết từ này</h1>
        ${sticker(word.img, '', 'hero')}
        <p class="meaning">${word.vi}</p>
        <form id="write">
          <input data-focus lang="en" aria-label="Từ tiếng Anh" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" required
            placeholder="${word.en.replace(/\S/g, '_').split('').join(' ')}">
        </form>`,
    }[type]();

    show(`
      <div class="top">
        <a href="#" class="close" aria-label="Thoát bài học">${ICON.close}</a>
        <progress max="${done + queue.length}" value="${done}" aria-label="Tiến độ"></progress>
      </div>
      <div class="step ${type}">
        ${body}
        ${choice ? `<div class="options">${pickOptions(word, topic.words).map(o => `
          <button type="button" data-option="${o.en}">${type === 'look' ? `<span lang="en">${o.en}</span>` : sticker(o.img, o.vi)}</button>`).join('')}</div>` : ''}
      </div>
      <div class="foot" aria-live="polite">
        ${type === 'meet' ? '<button type="button" class="main" data-focus>Tiếp</button>' : ''}
        ${type === 'write' ? '<button class="main" form="write">Kiểm tra</button>' : ''}
      </div>`, 'lesson', color);
    wireListen(app, word);

    if (type === 'meet' || type === 'listen') speak(word.en);
    if (type === 'meet') $('.foot .main').onclick = () => { queue.shift(); done++; next(); };
    if (type === 'listen') $('#deaf').onclick = e => {
      e.target.outerHTML = `<p class="ipa" lang="en">${word.ipa}</p>`;
    };
    if (choice) app.querySelectorAll('[data-option]').forEach(b => b.onclick = () => {
      const right = b.dataset.option === word.en;
      app.querySelectorAll('[data-option]').forEach(o => {
        o.disabled = true;
        if (o.dataset.option === word.en) o.classList.add('right');
      });
      if (!right) b.classList.add('wrong');
      answer(right);
    });
    if (type === 'write') $('#write').onsubmit = e => {
      e.preventDefault();
      const input = $('#write input');
      if (input.readOnly) return;
      input.readOnly = true;
      const right = isRight(input.value, word);
      input.classList.add(right ? 'right' : 'wrong');
      answer(right);
    };
  }

  function answer(right) {
    const step = queue.shift();
    if (right) done++;
    else queue.push(step); // sai thì gặp lại ở cuối bài
    if (right && step.type === 'write') { me.learned[step.word.en] = 1; save(); }
    ding(right);
    speak(step.word.en);
    const foot = $('.foot');
    foot.classList.add('answered', right ? 'good' : 'bad');
    foot.innerHTML = `
      ${sticker(img(me.avatar))}
      <p>${right ? 'Đúng rồi!' : 'Chưa đúng.'} <b lang="en">${step.word.en}</b><span>${step.word.vi}</span></p>
      <button type="button" class="main">Tiếp</button>`;
    foot.querySelector('button').onclick = next;
    foot.querySelector('button').focus({ preventScroll: true });
  }

  function finish() {
    const more = topic.words.some(w => !me.learned[w.en]);
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">${review ? 'Ôn xong!' : `Thêm ${words.length} sticker!`}</h1>
      ${stickerGrid(topic.words, words)}
      <div class="ends">
        ${more ? '<button type="button" class="main" id="more">Học tiếp</button>' : ''}
        <a class="${more ? 'plain' : 'main'}" href="#">Về album</a>
      </div>`, 'finish', color);
    if (more) $('#more').onclick = () => lesson(index);
    app.querySelectorAll('[data-word]').forEach(b => b.onclick = () => openCard(topic.words.find(w => w.en === b.dataset.word)));
  }
  next();
}

/* ---------- Điều hướng ---------- */
function go(hash) {
  if (location.hash.slice(1) === hash) route();
  else location.hash = hash;
}
function route() {
  window.speechSynthesis?.cancel();
  card.close();
  const [page, arg] = location.hash.slice(1).split('/');
  if (!me || page === 'ho-so') setup();
  else if (page === 'hoc') lesson(+arg);
  else album();
}
addEventListener('hashchange', route);
route();
