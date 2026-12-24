import { LEVELS, AVATARS, VOICES, audio, img } from './words.js';
import { buildLesson, buildGrammar, pickOptions, isRight, isOrdered } from './lesson.js';
import { SENTENCES, GRAMMAR } from './sentences.js';
import { API } from './api.js';

const app = document.getElementById('app');
const card = document.getElementById('card');
const COLORS = ['#ffd369', '#8cc9ea', '#b5d98a', '#ffb585'];

/* ---------- Lưu trên máy ---------- */
const KEY = 'dan-tu';
let me = null;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved?.name && LEVELS[saved.level] && AVATARS.includes(saved.avatar)) me = { learned: {}, ...saved };
  if (me && !VOICES.includes(me.voice)) me.voice = VOICES[0];
} catch { /* chưa có hoặc hỏng: coi như người mới */ }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* trình duyệt chặn lưu: vẫn học được phiên này */ }
}

// Báo tên và số từ đã thuộc cho trang quản lý. Tiến độ chi tiết vẫn chỉ nằm trên máy người học.
function sync() {
  if (!me.id) { me.id = crypto.randomUUID(); save(); }
  const { id, name, avatar, level, learned, grammar = {} } = me;
  fetch(`${API}/api/me`, {
    method: 'POST',
    keepalive: true,
    body: JSON.stringify({ id, name, avatar, level, learned: Object.keys(learned).length, grammar: Object.keys(grammar).length }),
  }).catch(() => {}); // mất mạng hoặc nơi chạy không có API: vẫn học bình thường, lần sau gửi lại
}

/* ---------- Âm thanh ---------- */
const player = new Audio();
function speak(word, rate = 1) {
  player.src = audio(word, me.voice);
  player.playbackRate = rate;
  player.play().catch(() => {}); // bị chặn tự phát hoặc bị từ khác ngắt: người học vẫn bấm nghe được
}
const ipa = word => word.ipa[me.voice.slice(0, 2)];

let ctx;
function ding(right) {
  if (!window.AudioContext) return;
  ctx ??= new AudioContext();
  (right ? [660, 990] : [240, 190]).forEach((freq, i) => {
    const t = ctx.currentTime + i * 0.09;
    const osc = new OscillatorNode(ctx, { frequency: freq, type: 'triangle' });
    const gain = new GainNode(ctx, { gain: 0.18 });
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}

/* ---------- Mảnh giao diện dùng chung ---------- */
const $ = sel => app.querySelector(sel);
const sticker = (src, alt = '', cls = '') => `<img class="sticker ${cls}" src="${src}" alt="${alt}" width="288" height="288" draggable="false">`;
const ICON = {
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.2a8 8 0 0 1 0 11.6" fill="none"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9" fill="none"/><circle cx="16" cy="7" r="2.6" fill="none"/><circle cx="8" cy="17" r="2.6" fill="none"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};
const listenButtons = () => `
  <div class="say">
    <button type="button" class="round" data-say="1" aria-label="Nghe">${ICON.speaker}</button>
    <button type="button" class="round slow" data-say="0.6" aria-label="Nghe chậm">${sticker(img('🐢'))}</button>
  </div>`;
const wordCard = w => `
  ${sticker(w.img, '', 'hero')}
  <h1 tabindex="-1" lang="en">${w.en}</h1>
  <p class="ipa" lang="en">${ipa(w)}</p>
  <p class="meaning">${w.vi}</p>
  ${listenButtons()}
  ${SENTENCES[w.en] ? `<button type="button" class="example"><b lang="en">${SENTENCES[w.en].en}</b><span>${SENTENCES[w.en].vi}</span>${ICON.speaker}</button>` : ''}`;
// "two cats" thì hiện 2 sticker, "some apples" hiện 3, để số nhiều nhìn là thấy.
const COUNT = { two: 2, three: 3, four: 4, five: 5 };
const pictures = w => {
  const n = COUNT[w.en.split(' ').find(x => COUNT[x])] ?? (/\bsome \w+s\b/.test(w.en) ? 3 : 1);
  return `<div class="pictures">${sticker(w.img).repeat(n)}</div>`;
};
const wireCards = words => app.querySelectorAll('[data-word]').forEach(b => {
  b.onclick = () => openCard(words.find(w => w.en === b.dataset.word));
});
const wireListen = (root, word) => {
  root.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(word, +b.dataset.say));
  root.querySelectorAll('.example').forEach(b => b.onclick = () => speak(SENTENCES[word.en]));
};

function show(html, cls, color = '') {
  app.className = cls;
  document.body.style.setProperty('--sheet', color || 'var(--ground)');
  app.innerHTML = html;
  scrollTo(0, 0);
  ($('[data-focus]') || $('h1'))?.focus({ preventScroll: true });
}

/* ---------- Tạo hồ sơ: avatar + tên, rồi level ---------- */
function setup() {
  const draft = { learned: {}, name: '', avatar: AVATARS[0], level: '', voice: VOICES[0], ...me };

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
        <p class="privacy">Người quản lý trang xem được tên và số từ bạn đã thuộc.</p>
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
const PAGE = 10;
const countLearned = words => words.filter(w => me.learned[w.en]).length;
// Trang album đang dán dở: 10 từ có chứa từ chưa thuộc đầu tiên.
function currentPage(words) {
  const start = Math.max(0, words.findIndex(w => !me.learned[w.en]));
  return words.slice(start - start % PAGE).slice(0, PAGE);
}
// Khung chung của hai mục Từ vựng và Ngữ pháp; page là hash của mục.
function home(page, sheets) {
  const tab = (hash, icon, label) => `<a href="#${hash}" ${hash === page ? 'aria-current="page"' : ''}>${sticker(img(icon))}${label}</a>`;
  show(`
    <header>
      <a class="me" href="#ho-so" aria-label="Sửa hồ sơ">${sticker(img(me.avatar))}<h1 tabindex="-1"></h1></a>
      <p class="total"><b>${Object.keys(me.learned).length}</b> sticker</p>
      <button type="button" class="gear" aria-label="Cài đặt giọng đọc">${ICON.gear}</button>
    </header>
    <nav class="tabs" aria-label="Level">
      ${Object.keys(LEVELS).map(lv => `<button type="button" aria-pressed="${lv === me.level}">${lv}</button>`).join('')}
    </nav>
    <div class="sheets">${sheets}</div>
    <nav class="menu" aria-label="Mục học">
      ${tab('', '🃏', 'Từ vựng')}
      ${tab('ngu-phap', '🧩', 'Ngữ pháp')}
    </nav>`, 'album');
  $('header h1').textContent = me.name;
  sync();
  $('.gear').onclick = openSettings;
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
    me.level = b.textContent;
    save();
    route();
    $('.tabs [aria-pressed=true]').focus();
  });
}

function album() {
  const topics = LEVELS[me.level];
  home('', topics.map((t, i) => {
        const have = countLearned(t.words);
        return `
        <section class="sheet" style="--sheet:${COLORS[i]}">
          <div class="title"><h2 lang="en">${t.en}</h2><p>${t.vi}</p><a class="count" href="#chu-de/${i}" aria-label="Xem cả ${t.words.length} từ ${t.vi}, đã thuộc ${have}">${have}/${t.words.length}${ICON.more}</a></div>
          ${stickerGrid(currentPage(t.words))}
          <a class="main" href="#hoc/${i}" aria-label="${have === t.words.length ? 'Ôn lại' : 'Học'} ${t.vi}">${have === t.words.length ? 'Ôn lại' : 'Học'}</a>
        </section>`;
  }).join(''));
  wireCards(topics.flatMap(t => t.words));
}

const ALL_WORDS = Object.values(LEVELS).flat().flatMap(t => t.words);
const imageOf = en => ALL_WORDS.find(w => w.en === en).img;
function grammarHome() {
  const lessons = GRAMMAR[me.level] ?? [];
  home('ngu-phap', lessons.map((g, i) => {
    const label = me.grammar?.[g.name] ? 'Ôn lại' : 'Học';
    return `
        <section class="sheet" style="--sheet:${COLORS[i % 4]}">
          <h2>${g.name}</h2>
          <ul class="patterns">
            ${g.rules.map(r => `<li>${pictures({ en: r.en, img: imageOf(r.word) })}<b lang="en">${r.en}</b></li>`).join('')}
          </ul>
          <a class="main" href="#ngu-phap/${i}" aria-label="${label} ${g.name}">${label}</a>
        </section>`;
  }).join('') || `<p class="none">${sticker(img('🧩'), '', 'empty')}Level ${me.level} chưa có bài ngữ pháp.</p>`);
}

function topicPage(index) {
  const topic = LEVELS[me.level][index];
  if (!topic) return go('');
  const have = countLearned(topic.words);
  show(`
    <header>
      <a class="close" href="#" aria-label="Về album">${ICON.close}</a>
      <h1 tabindex="-1" lang="en">${topic.en}</h1>
      <p class="total"><b>${have}</b>/${topic.words.length}</p>
    </header>
    ${stickerGrid(topic.words).replaceAll('<img', '<img loading="lazy"')}
    <div class="bar">
      ${have ? `<a class="main alt" href="#on/${index}">Ôn lại</a>` : ''}
      ${have < topic.words.length ? `<a class="main" href="#hoc/${index}">Học</a>` : ''}
    </div>`, 'album topic', COLORS[index]);
  wireCards(topic.words);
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
  speak(word);
}
// Từ mẫu có cách đọc Anh và Mỹ khác hẳn nhau, nghe là phân biệt được ngay.
const SAMPLE = LEVELS.A1.flatMap(t => t.words).find(w => w.en === 'banana');
function openSettings() {
  const [accent, sex] = me.voice.split('-');
  const pick = (name, now, options) => `
    <fieldset class="pick">
      <legend class="sr">${name}</legend>
      ${Object.entries(options).map(([value, label]) => `
        <label><input class="sr" type="radio" name="${name}" value="${value}" ${value === now ? 'checked' : ''}><span>${label}</span></label>`).join('')}
    </fieldset>`;
  card.innerHTML = `
    <form method="dialog" class="settings">
      <h2>Giọng đọc</h2>
      ${pick('accent', accent, { us: 'Anh Mỹ', uk: 'Anh Anh' })}
      ${pick('sex', sex, { f: 'Nữ', m: 'Nam' })}
      <button type="button" class="try">${sticker(SAMPLE.img)}<b lang="en">${SAMPLE.en}</b><span class="ipa" lang="en">${ipa(SAMPLE)}</span>${ICON.speaker}</button>
      <button class="main">Xong</button>
    </form>`;
  const form = card.querySelector('form');
  form.onchange = () => {
    me.voice = `${form.elements.accent.value}-${form.elements.sex.value}`;
    save();
    form.querySelector('.ipa').textContent = ipa(SAMPLE);
    speak(SAMPLE);
  };
  form.querySelector('.try').onclick = () => speak(SAMPLE);
  card.showModal();
}
card.onclick = e => { if (e.target === card) card.close(); };

/* ---------- Bài học ---------- */
function lesson(index, wantReview) {
  const topic = LEVELS[me.level][index];
  if (!topic) return go('');
  const { review, words, steps } = buildLesson(topic.words, me.learned, wantReview);
  play(steps, topic.words, COLORS[index], '', () => {
    const more = topic.words.some(w => !me.learned[w.en]);
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">${review ? 'Ôn xong!' : `Thêm ${words.length} sticker!`}</h1>
      ${stickerGrid(words, words)}
      <div class="ends">
        ${more ? '<button type="button" class="main" id="more">Học tiếp</button>' : ''}
        <a class="${more ? 'plain' : 'main'}" href="#">Về album</a>
      </div>`, 'finish', COLORS[index]);
    if (more) $('#more').onclick = () => lesson(index);
    wireCards(words);
  });
}

function grammar(index) {
  const rules = GRAMMAR[me.level]?.[index];
  if (!rules) return go('ngu-phap');
  const color = COLORS[index % 4];
  play(buildGrammar(rules, imageOf), [], color, 'ngu-phap', () => {
    me.grammar = { ...me.grammar, [rules.name]: 1 };
    save();
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">Xong!</h1>
      <ul class="recap">${rules.rules.map(r => `<li><b lang="en">${r.en}</b> ${r.note}</li>`).join('')}</ul>
      <div class="ends">
        <a class="main" href="#ngu-phap">Về Ngữ pháp</a>
        <button type="button" class="plain" id="again">Làm lại</button>
      </div>`, 'finish', color);
    $('#again').onclick = () => grammar(index);
  });
}

// Chạy lần lượt các bước; bước sai quay lại cuối hàng.
function play(steps, topicWords, color, exit, finish) {
  const queue = [...steps];
  let done = 0;

  function next() {
    if (!queue.length) return finish();
    const { type, word } = queue[0];
    const choice = ['look', 'listen', 'fill'].includes(type);
    const solution = word.answer ?? word.en;
    const body = {
      meet: () => wordCard(word),
      look: () => `
        <h1 tabindex="-1">Đây là từ nào?</h1>
        ${sticker(word.img, '', 'hero')}
        <p class="meaning">${word.vi}</p>`,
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
      rule: () => `
        ${pictures(word)}
        <h1 tabindex="-1" lang="en">${word.en}</h1>
        <p class="meaning">${word.vi}</p>
        <p class="note">${word.note}</p>
        ${listenButtons()}`,
      fill: () => `
        <h1 tabindex="-1">Chọn từ đúng</h1>
        ${pictures(word)}
        <p class="sentence" lang="en">${word.before}<span class="blank" aria-label="chỗ trống"></span>${word.after}</p>
        <p class="meaning">${word.vi}</p>`,
      order: () => `
        <h1 tabindex="-1">Xếp thành câu</h1>
        ${pictures(word)}
        <p class="meaning">${word.vi}</p>
        <div class="line" role="group" aria-label="Câu của bạn" lang="en"></div>
        <div class="tiles" role="group" aria-label="Các từ" lang="en">${word.tiles.map(t => `<button type="button">${t}</button>`).join('')}</div>`,
    }[type]();

    show(`
      <div class="top">
        <a href="#${exit}" class="close" aria-label="Thoát bài học">${ICON.close}</a>
        <progress max="${done + queue.length}" value="${done}" aria-label="Tiến độ"></progress>
      </div>
      <div class="step ${type}">
        ${body}
        ${choice ? `<div class="options">${(type === 'fill' ? word.options.map(en => ({ en })) : pickOptions(word, topicWords)).map(o => `
          <button type="button" data-option="${o.en}">${type !== 'listen' ? `<span lang="en">${o.en}</span>` : `${sticker(o.img)}<small>${o.vi}</small>`}</button>`).join('')}</div>` : ''}
      </div>
      <div class="foot" aria-live="polite">
        ${type === 'meet' || type === 'rule' ? '<button type="button" class="main" data-focus>Tiếp</button>' : ''}
        ${type === 'order' ? '<button type="button" class="main" id="check" disabled>Kiểm tra</button>' : ''}
        ${type === 'write' ? '<button class="main" form="write">Kiểm tra</button>' : ''}
      </div>`, 'lesson', color);
    wireListen(app, word);

    if (['meet', 'listen', 'rule'].includes(type)) speak(word);
    if (type === 'meet' || type === 'rule') $('.foot .main').onclick = () => { queue.shift(); done++; next(); };
    if (type === 'listen') $('#deaf').onclick = e => {
      e.target.outerHTML = `<p class="ipa" lang="en">${ipa(word)}</p>`;
    };
    if (choice) app.querySelectorAll('[data-option]').forEach(b => b.onclick = () => {
      const right = b.dataset.option === solution;
      app.querySelectorAll('[data-option]').forEach(o => {
        o.disabled = true;
        if (o.dataset.option === solution) o.classList.add('right');
      });
      if (!right) b.classList.add('wrong');
      if (type === 'fill') $('.blank').textContent = solution;
      answer(right);
    });
    if (type === 'order') {
      const line = $('.line'), tiles = $('.tiles'), check = $('#check');
      app.querySelectorAll('.tiles button').forEach(b => b.onclick = () => {
        (b.parentElement === tiles ? line : tiles).append(b);
        check.disabled = tiles.childElementCount > 0;
        b.focus({ preventScroll: true });
      });
      check.onclick = () => {
        const right = isOrdered([...line.children].map(b => b.textContent), word);
        line.classList.add(right ? 'right' : 'wrong');
        line.querySelectorAll('button').forEach(b => b.disabled = true);
        answer(right);
      };
    }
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
    speak(step.word);
    const foot = $('.foot');
    foot.classList.add('answered', right ? 'good' : 'bad');
    foot.innerHTML = `
      ${sticker(img(me.avatar))}
      <p>${right ? 'Đúng rồi!' : 'Chưa đúng.'} <b lang="en" class="${step.word.ipa ? '' : 'long'}">${step.word.en}</b><span>${step.word.vi}</span></p>
      <button type="button" class="main">Tiếp</button>`;
    foot.querySelector('button').onclick = next;
    foot.querySelector('button').focus({ preventScroll: true });
  }

  next();
}

/* ---------- Điều hướng ---------- */
function go(hash) {
  if (location.hash.slice(1) === hash) route();
  else location.hash = hash;
}
function route() {
  player.pause();
  card.close();
  const [page, arg] = location.hash.slice(1).split('/');
  if (!me || page === 'ho-so') setup();
  else if (page === 'hoc') lesson(+arg);
  else if (page === 'on') lesson(+arg, true);
  else if (page === 'ngu-phap') arg ? grammar(+arg) : grammarHome();
  else if (page === 'chu-de') topicPage(+arg);
  else album();
}
addEventListener('hashchange', route);
route();
