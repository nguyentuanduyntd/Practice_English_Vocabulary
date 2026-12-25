import { LEVELS, AVATARS, VOICES, audio, img } from './words.js';
import { buildLesson, buildStory, buildGrammar, buildGrammarReview, levelProgress, claimDaily, DAILY_GEMS, FRIEND_GEMS, gemsOf, mergeProgress, pickOptions, isRight, isOrdered } from './lesson.js';
import { SENTENCES } from './sentences.js';
import { GRAMMAR } from './grammar.js';
import { STORIES, storyWords } from './stories.js';
import { API } from './api.js';

const app = document.getElementById('app');
const card = document.getElementById('card');
const COLORS = ['#ffd369', '#8cc9ea', '#b5d98a', '#ffb585'];

/* ---------- Lưu trên máy ---------- */
const KEY = 'dan-tu';
// greeted: số bạn đã được báo tặng kim cương trên máy này.
const BLANK = { learned: {}, grammar: {}, stories: {}, got: 0, spent: 0, gift: '', edited: 0, code: '', friend: '', friends: [], greeted: 0 };
let me = null;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved?.name && LEVELS[saved.level] && AVATARS.includes(saved.avatar)) me = { ...BLANK, ...saved };
  if (me && !VOICES.includes(me.voice)) me.voice = VOICES[0];
} catch { /* chưa có hoặc hỏng: coi như người mới */ }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* trình duyệt chặn lưu: vẫn học được phiên này */ }
}

/* ---------- Khóa level: me.level là level đang xem, me.open là level cao nhất đã mở ---------- */
// shortcut: đang phát triển nên mở hết level cho mọi người, đổi thành true khi ra mắt chính thức
const LOCK_LEVELS = false;
const NAMES = Object.keys(LEVELS);
const progressOf = lv => levelProgress(LEVELS[lv], GRAMMAR[lv] ?? [], me);
const isOpen = lv => !LOCK_LEVELS || NAMES.indexOf(lv) <= NAMES.indexOf(me.open);
const nextLevel = () => NAMES[NAMES.indexOf(me.open) + 1];
// Hồ sơ có từ trước khi có khóa: mở tới level cao nhất đang xem hoặc đã học dở, để không ai mất chỗ đang học.
if (me && !LEVELS[me.open]) me.open = NAMES.findLast(lv => lv === me.level || progressOf(lv).words || progressOf(lv).done);
// Đang đứng ở level còn khóa (vào từ lúc chưa bật khóa): về level cao nhất đã mở.
if (me && !isOpen(me.level)) me.level = me.open;
// Học hết level đang mở thì mở level kế tiếp và trả về tên nó.
function unlock() {
  const next = nextLevel();
  if (!LOCK_LEVELS || !next || !progressOf(me.open).finished) return '';
  me.open = next;
  save();
  return next;
}

/* ---------- Máy chủ: giữ một bản tiến độ để mở lại được ở máy khác ---------- */
async function api(path, body) {
  const res = await fetch(`${API}/api/${path}`, { method: 'POST', keepalive: true, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data.error), { status: res.status });
  return data;
}
const why = e => e.status ? e.message : 'Chưa kết nối được, thử lại nhé.';
// Những gì đang hiện trên album và hồ sơ, để biết có phải vẽ lại không.
const visible = () => JSON.stringify([me.name, me.avatar, me.open, gemsOf(me), Object.keys(me.learned).length, Object.keys(me.grammar).length, Object.keys(me.stories).length,
  app.classList.contains('profile') && [me.code, me.friends]]);
function adopt({ state = me, ...codes }) {
  const before = visible();
  Object.assign(me, mergeProgress(me, state), codes);
  save();
  if (visible() !== before && app.classList.contains('album')) render();
}
// Gửi tiến độ, nhận về bản đã gộp với máy khác. Mất mạng thì vẫn học bình thường, lần sau gửi lại.
async function sync() {
  if (!me.id) { me.id = crypto.randomUUID(); save(); }
  const { id, name, avatar, edited, open, got, spent, gift, learned, grammar, stories } = me;
  try {
    const res = await api('me', { id, name, avatar, edited, open, got, spent, gift, learned, grammar, stories });
    if (me.id === id) adopt(res); // khác nghĩa là đã đổi sang hồ sơ khác trong lúc chờ
    return true;
  } catch { return false; }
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
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none"/></svg>',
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
const GEM = sticker(img('💎'));
const COST = `<span class="cost">${GEM}1</span>`;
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

/* ---------- Tạo hồ sơ: avatar + tên, rồi level. Level chỉ chọn một lần lúc đầu, sau đó phải học để mở ---------- */
function setup() {
  const draft = { name: '', avatar: AVATARS[0], ...me };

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
        <button class="main">${me ? 'Xong' : 'Tiếp'}</button>
        ${me ? '' : '<button type="button" class="plain" id="have">Tôi có mã riêng</button>'}
        <p class="privacy">Tiến độ được lưu trên máy chủ. Người quản lý và bạn bè xem được tên và số từ bạn đã thuộc.</p>
      </form>`, 'setup', COLORS[0]);
    if (!me) $('#have').onclick = login;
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
      if (!me) return level();
      Object.assign(me, { name: draft.name, avatar: draft.avatar, edited: Date.now() });
      save();
      go('ho-so');
    };
  }

  function level() {
    show(`
      <h1 tabindex="-1">Chọn level</h1>
      <div class="levels">
        ${NAMES.map(lv => `<button type="button" data-level="${lv}">${lv}</button>`).join('')}
      </div>
      ${LOCK_LEVELS ? '<p>Học hết level bạn chọn thì level cao hơn mới mở.</p>' : ''}
      <button type="button" class="plain">Quay lại</button>`, 'setup', COLORS[1]);
    $('.plain').onclick = who;
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => {
      me = { ...BLANK, ...draft, edited: Date.now(), voice: VOICES[0], level: b.dataset.level, open: b.dataset.level };
      save();
      go('');
    });
  }
  who();
}

// Mở hồ sơ có sẵn bằng mã riêng, ở máy mới hoặc thay cho hồ sơ đang mở.
function login() {
  show(`
    <form>
      ${sticker(img('🔑'), '', 'hero')}
      <h1 tabindex="-1">Nhập mã riêng</h1>
      ${codeInput('Mã riêng 12 ký tự', 14)}
      <button class="main">Mở hồ sơ</button>
      ${me ? `<p>Chép mã của hồ sơ đang mở để còn quay lại: <b>${dashed(me.code)}</b></p>` : ''}
      <button type="button" class="plain">Quay lại</button>
    </form>`, 'setup', COLORS[1]);
  $('.plain').onclick = render;
  submitCode(async code => {
    // Gửi nốt tiến độ của hồ sơ đang mở trước khi thay, để không mất gì.
    if (me && !await sync()) throw new Error();
    const { state, ...codes } = await api('login', { code });
    me = { ...BLANK, voice: me?.voice ?? VOICES[0], ...state, ...codes, level: state.open, greeted: codes.friends.length };
    save();
    go('');
  });
}

/* ---------- Hồ sơ ---------- */
const dashed = code => code.replace(/.{4}(?=.)/g, '$&-');
const codeInput = (label, max) => `
  <label class="nametag code"><span>${label}</span><input name="code" maxlength="${max}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" required></label>
  <p class="error" role="alert"></p>`;
function submitCode(send) {
  const form = $('form'), button = form.querySelector('.main'), error = form.querySelector('.error');
  form.onsubmit = async e => {
    e.preventDefault();
    button.disabled = true;
    error.textContent = '';
    try { await send(form.code.value); } catch (err) { error.textContent = why(err); }
    button.disabled = false;
  };
}
const codeBox = code => `<p class="mine"><b>${code}</b><button type="button" class="main alt" data-copy="${code}">Chép</button></p>`;
function profile() {
  const news = collect();
  show(`
    <header>
      <a class="close" href="#" aria-label="Về album">${ICON.close}</a>
      ${gemButton()}
    </header>
    <div class="face">
      ${sticker(img(me.avatar))}
      <h1 tabindex="-1"></h1>
      <p><b>${Object.keys(me.learned).length}</b> sticker, level ${me.open}</p>
      <a class="plain" href="#ho-so/sua">Sửa</a>
    </div>
    ${me.code ? `
    <section class="sheet" style="--sheet:${COLORS[2]}">
      <h2>Bạn bè</h2>
      <ul class="friends">${me.friends.map(f => `<li>${sticker(img(f.avatar))}<span></span><b>${f.learned}</b> sticker</li>`).join('')}</ul>
      <p>Đưa mã này cho bạn của bạn:</p>
      ${codeBox(me.friend)}
      <form>
        ${codeInput('Hoặc nhập mã của bạn ấy', 7)}
        <button class="main">Kết bạn<span class="cost">${GEM}+${FRIEND_GEMS}</span></button>
      </form>
    </section>
    <section class="sheet" style="--sheet:${COLORS[0]}">
      <h2>Mã riêng</h2>
      <p>Nhập mã này ở máy khác để học tiếp. Đừng đưa cho ai.</p>
      ${codeBox(dashed(me.code))}
      <button type="button" class="plain" id="other">Mở hồ sơ khác</button>
    </section>` : `
    <p class="none">Cần có mạng để lấy mã riêng và kết bạn.<button type="button" class="main" id="retry">Thử lại</button></p>`}`, 'album profile');
  $('h1').textContent = me.name;
  wireGems(news);
  if (!me.code) { $('#retry').onclick = sync; sync(); return; }
  app.querySelectorAll('.friends span').forEach((el, i) => el.textContent = me.friends[i].name);
  app.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Đã chép'; }
    catch { getSelection().selectAllChildren(b.previousElementSibling); } // trình duyệt chặn chép: bôi đen sẵn để tự chép
  });
  submitCode(async friend => adopt(await api('friend', { id: me.id, friend })));
  $('#other').onclick = login;
  sync();
}
// Kim cương được tặng từ lần xem trước: quà trong ngày và bạn mới. Trả về dòng báo, rỗng nếu không có gì.
function collect() {
  const gift = claimDaily(me, new Date().toLocaleDateString('sv')); // sv viết ngày kiểu 2026-12-24
  const friends = Math.max(0, me.friends.length - me.greeted);
  if (!gift && !friends) return '';
  Object.assign(me, gift, { greeted: me.friends.length });
  save();
  return `+${(gift ? DAILY_GEMS : 0) + friends * FRIEND_GEMS} kim cương`;
}
const gemButton = () => `<button type="button" class="gems" aria-label="${gemsOf(me)} kim cương">${GEM}${gemsOf(me)}</button>`;
function wireGems(news) {
  $('.gems').onclick = () => openGems(`${gemsOf(me)} kim cương`);
  if (news) openGems(news);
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
  unlock();
  const news = collect();
  const tab = (hash, icon, label) => `<a href="#${hash}" ${hash === page ? 'aria-current="page"' : ''}>${sticker(img(icon))}${label}</a>`;
  show(`
    <header>
      <a class="me" href="#ho-so">${sticker(img(me.avatar))}<span><h1 tabindex="-1"></h1><span class="sr">Hồ sơ,</span> <b>${Object.keys(me.learned).length}</b> sticker</span></a>
      ${gemButton()}
      <button type="button" class="gear" aria-label="Cài đặt giọng đọc">${ICON.gear}</button>
    </header>
    <nav class="tabs" aria-label="Level">
      ${NAMES.map(lv => isOpen(lv)
        ? `<button type="button" aria-pressed="${lv === me.level}">${lv}</button>`
        : `<button type="button" class="locked" aria-label="${lv}, còn khóa">${ICON.lock}${lv}</button>`).join('')}
    </nav>
    <div class="sheets">${sheets}</div>
    <nav class="menu" aria-label="Mục học">
      ${tab('', '🃏', 'Từ vựng')}
      ${tab('truyen', '📚', 'Truyện')}
      ${tab('ngu-phap', '🧩', 'Ngữ pháp')}
    </nav>`, 'album');
  $('header h1').textContent = me.name;
  sync();
  $('.gear').onclick = openSettings;
  wireGems(news);
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
    if (!isOpen(b.textContent)) return openLock(b.textContent);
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
          <a class="main" href="#hoc/${i}" aria-label="${have === t.words.length ? 'Ôn lại' : 'Học'} ${t.vi}">${have === t.words.length ? 'Ôn lại' : `Học${COST}`}</a>
        </section>`;
  }).join(''));
  wireCards(topics.flatMap(t => t.words));
}

const ALL_WORDS = Object.values(LEVELS).flat().flatMap(t => t.words);
const wordOf = en => ALL_WORDS.find(w => w.en === en);
const imageOf = en => wordOf(en).img;
// Mỗi chủ đề một truyện, đọc miễn phí vì là dịp gặp lại từ đã học.
function storyHome() {
  home('truyen', LEVELS[me.level].map(({ en: topic, vi: about }, i) => {
    const s = STORIES[topic], done = me.stories[topic];
    return `
    <section class="sheet story" style="--sheet:${COLORS[i]}">
      <div class="title"><h2 lang="en">${s.en}</h2><p>${s.vi}</p>${done ? `<span class="ok" role="img" aria-label="Đã đọc">${ICON.check}</span>` : ''}</div>
      ${cast([...new Set(s.scenes.flatMap(c => c.pics))].slice(0, 4))}
      <a class="main" href="#truyen/${i}" aria-label="${done ? 'Đọc lại' : 'Đọc'} ${s.vi}, chủ đề ${about}">${done ? 'Đọc lại' : 'Đọc'}</a>
    </section>`;
  }).join(''));
}
const cast = pics => `<div class="pictures">${pics.map(p => sticker(imageOf(p))).join('')}</div>`;
// Từ của chủ đề trong câu thành nút bấm để xem thẻ từ.
const sceneText = text => text.replace(/\[([^\]:]+)(?::([^\]]+))?\]/g, (_, shown, word = shown) => `<button type="button" data-word="${word}">${shown}</button>`);
function story(index) {
  const topic = LEVELS[me.level][index];
  if (!topic) return go('truyen');
  const s = STORIES[topic.en];
  const complete = () => { me.stories = { ...me.stories, [topic.en]: 1 }; save(); sync(); };
  play(buildStory(s, wordOf), [], COLORS[index], 'truyen', complete, right => {
    const words = storyWords(s).map(wordOf);
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">Đúng ngay ${right - s.scenes.length}/${s.asks.length} câu</h1>
      <p>Từ có trong truyện</p>
      <div class="tiles" lang="en">${words.map(w => `<button type="button" data-word="${w.en}">${w.en}</button>`).join('')}</div>
      <div class="ends">
        <a class="main" href="#truyen">Về Truyện</a>
        <button type="button" class="plain" id="again">Đọc lại</button>
      </div>`, 'finish', COLORS[index]);
    $('#again').onclick = () => story(index);
    wireCards(words);
  });
}

const isDone = g => me.grammar[g.name];
// Lộ trình: bài chưa học đầu tiên mở sẵn, các bài khác thu thành một dòng nhưng vẫn vào học được.
function grammarHome() {
  const lessons = GRAMMAR[me.level];
  if (!lessons) return home('ngu-phap', `<p class="none">${sticker(img('🧩'), '', 'empty')}Level ${me.level} chưa có bài ngữ pháp.</p>`);
  const done = lessons.filter(isDone).length;
  const now = lessons.findIndex(g => !isDone(g));
  home('ngu-phap', `
    <div class="path">
      <p class="done"><progress max="${lessons.length}" value="${done}" aria-label="Số bài đã học"></progress><b>${done}/${lessons.length}</b></p>
      <ol>
        ${lessons.map((g, i) => i === now ? `
        <li class="sheet" style="--sheet:${COLORS[i % 4]}">
          <h2><i>${i + 1}</i>${g.name}</h2>
          <ul class="patterns">
            ${g.rules.map(r => `<li>${pictures({ en: r.en, img: imageOf(r.word) })}<b lang="en">${r.en}</b></li>`).join('')}
          </ul>
          <a class="main" href="#ngu-phap/${i}" aria-label="Học ${g.name}">Học${COST}</a>
        </li>` : `
        <li><a class="row" href="#ngu-phap/${i}" ${isDone(g) ? `aria-label="Ôn lại ${g.name}"` : ''}><i class="${isDone(g) ? 'ok' : ''}">${isDone(g) ? ICON.check : i + 1}</i>${g.name}${sticker(imageOf(g.rules[0].word), '', isDone(g) ? '' : 'empty')}</a></li>`).join('')}
      </ol>
      <a class="main ${now < 0 ? '' : 'alt'}" href="#ngu-phap/on">Ôn cả ${me.level}</a>
    </div>`);
  if (now > 1) $('.path .sheet').scrollIntoView({ block: 'center' });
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
      ${have < topic.words.length ? `<a class="main" href="#hoc/${index}">Học${COST}</a>` : ''}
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
function openGems(title) {
  card.innerHTML = `
    ${sticker(img('💎'), '', 'hero pop')}
    <h2>${title}</h2>
    <p>Mỗi ngày vào học được ${DAILY_GEMS} viên, thêm một người bạn được ${FRIEND_GEMS} viên. Xong một bài mới tốn 1 viên, ôn lại thì miễn phí.</p>
    <form method="dialog"><button class="main">Đóng</button>${app.classList.contains('profile') ? '' : '<a class="plain" href="#ho-so">Kết bạn</a>'}</form>`;
  card.showModal();
}
// Hết kim cương thì không vào bài mới được: về lại mục đang đứng và báo lý do.
function broke(page) {
  history.replaceState(null, '', `#${page}`);
  page ? grammarHome() : album();
  if (!card.open) openGems('Hết kim cương'); // đang mở nghĩa là vừa sang ngày mới và được tặng rồi
}
const pay = () => { me.spent++; save(); sync(); };
function openLock(level) {
  const { words, allWords, done, allLessons } = progressOf(me.open);
  card.innerHTML = `
    ${sticker(imageOf('lock'), '', 'hero')}
    <h2>${level} còn khóa</h2>
    <p>Học hết ${me.open} để mở ${nextLevel()}.</p>
    <p class="need"><b>${words}/${allWords}</b> từ${allLessons ? `, <b>${done}/${allLessons}</b> bài ngữ pháp` : ''}</p>
    <form method="dialog"><button class="main">Đóng</button></form>`;
  card.showModal();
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
  if (!review && gemsOf(me) < 1) return broke('');
  play(steps, topic.words, COLORS[index], '', review ? () => {} : pay, () => {
    const more = topic.words.some(w => !me.learned[w.en]);
    const opened = unlock();
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">${opened ? `Mở khóa ${opened}!` : review ? 'Ôn xong!' : `Thêm ${words.length} sticker!`}</h1>
      ${stickerGrid(words, words)}
      <div class="ends">
        ${more ? `<button type="button" class="main" id="more">Học tiếp${COST}</button>` : ''}
        <a class="${more ? 'plain' : 'main'}" href="#">Về album</a>
      </div>`, 'finish', COLORS[index]);
    if (more) $('#more').onclick = () => lesson(index);
    wireCards(words);
  });
}

function grammar(index) {
  const lessons = GRAMMAR[me.level] ?? [];
  const rules = lessons[index];
  if (!rules) return go('ngu-phap');
  const color = COLORS[index % 4];
  const free = isDone(rules);
  if (!free && gemsOf(me) < 1) return broke('ngu-phap');
  const complete = () => {
    me.grammar = { ...me.grammar, [rules.name]: 1 };
    free ? save() : pay();
  };
  play(buildGrammar(rules, imageOf), [], color, 'ngu-phap', complete, () => {
    const next = lessons.findIndex(g => !isDone(g));
    const opened = unlock();
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">${opened ? `Mở khóa ${opened}!` : 'Xong!'}</h1>
      <ul class="recap">${rules.rules.map(r => `<li><b lang="en">${r.en}</b> ${r.note}</li>`).join('')}</ul>
      <div class="ends">
        ${next < 0 ? '<a class="main" href="#ngu-phap">Về Ngữ pháp</a>' : `<a class="main" href="#ngu-phap/${next}">Bài tiếp${COST}</a><a class="plain" href="#ngu-phap">Về Ngữ pháp</a>`}
        <button type="button" class="plain" id="again">Làm lại</button>
      </div>`, 'finish', color);
    $('#again').onclick = () => grammar(index);
  });
}
function grammarReview() {
  const lessons = GRAMMAR[me.level];
  if (!lessons) return go('ngu-phap');
  play(buildGrammarReview(lessons, imageOf), [], COLORS[1], 'ngu-phap', () => {}, right => {
    show(`
      ${sticker(img(me.avatar), '', 'hero pop')}
      <h1 tabindex="-1">Đúng ngay ${right}/15 câu</h1>
      <div class="ends">
        <a class="main" href="#ngu-phap">Về Ngữ pháp</a>
        <button type="button" class="plain" id="again">Ôn tiếp</button>
      </div>`, 'finish', COLORS[1]);
    $('#again').onclick = grammarReview;
  });
}

// Chạy lần lượt các bước; bước sai quay lại cuối hàng. complete chạy ngay khi đúng bước cuối, finish vẽ màn kết thúc.
function play(steps, topicWords, color, exit, complete, finish) {
  const queue = [...steps];
  let done = 0;
  const missed = new Set();

  function next() {
    if (!queue.length) return finish(done - missed.size);
    const { type, word, ask, options } = queue[0];
    const choice = ['look', 'listen', 'fill', 'ask'].includes(type);
    const reading = ['meet', 'rule', 'scene'].includes(type); // chỉ xem, không chấm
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
      scene: () => `
        ${cast(word.pics)}
        <h1 tabindex="-1" class="sentence" lang="en">${sceneText(word.text)}</h1>
        <button type="button" class="plain" id="mean">Xem nghĩa</button>
        ${listenButtons()}`,
      ask: () => `
        <h1 tabindex="-1" lang="en">${ask.en}</h1>
        <p class="meaning">${ask.vi}</p>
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
        ${choice ? `<div class="options">${(options ?? (type === 'fill' ? word.options.map(en => ({ en })) : pickOptions(word, topicWords))).map(o => `
          <button type="button" data-option="${o.en}">${type === 'listen' ? `${sticker(o.img)}<small>${o.vi}</small>` : `${type === 'ask' ? sticker(o.img) : ''}<span lang="en">${o.en}</span>`}</button>`).join('')}</div>` : ''}
      </div>
      <div class="foot" aria-live="polite">
        ${reading ? '<button type="button" class="main" data-focus>Tiếp</button>' : ''}
        ${type === 'order' ? '<button type="button" class="main" id="check" disabled>Kiểm tra</button>' : ''}
        ${type === 'write' ? '<button class="main" form="write">Kiểm tra</button>' : ''}
      </div>`, 'lesson', color);
    wireListen(app, ask ?? word);

    if (reading || type === 'listen' || type === 'ask') speak(ask ?? word);
    if (type === 'scene') {
      wireCards(ALL_WORDS);
      $('#mean').onclick = e => { e.target.outerHTML = `<p class="meaning">${word.vi}</p>`; };
    }
    if (reading) $('.foot .main').onclick = () => { queue.shift(); done++; next(); };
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
    else { queue.push(step); missed.add(step); } // sai thì gặp lại ở cuối bài
    if (right && step.type === 'write') { me.learned[step.word.en] = 1; save(); }
    if (!queue.length) complete();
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
  render();
}
function render() {
  const [page, arg] = location.hash.slice(1).split('/');
  if (!me || (page === 'ho-so' && arg === 'sua')) setup();
  else if (page === 'ho-so') profile();
  else if (page === 'hoc') lesson(+arg);
  else if (page === 'on') lesson(+arg, true);
  else if (page === 'truyen') arg ? story(+arg) : storyHome();
  else if (page === 'ngu-phap') arg === 'on' ? grammarReview() : arg ? grammar(+arg) : grammarHome();
  else if (page === 'chu-de') topicPage(+arg);
  else album();
}
addEventListener('hashchange', route);
route();
