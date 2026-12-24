import { AVATARS, img } from './words.js';
import { API } from './api.js';

const main = document.querySelector('main');
const login = document.querySelector('.login');
const board = document.getElementById('board');
const KEY = 'dan-tu-admin'; // chỉ giữ trong tab này, đóng tab là phải nhập lại
const time = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' });
const el = (tag, text, cls = '') => Object.assign(document.createElement(tag), { textContent: text, className: cls });

function askKey(message = '') {
  main.replaceChildren(login, board);
  login.hidden = false;
  login.querySelector('.error').textContent = message;
  login.key.focus();
}

async function load() {
  let data, status;
  try {
    const res = await fetch(`${API}/api/admin`, { headers: { authorization: `Bearer ${encodeURIComponent(sessionStorage.getItem(KEY))}` } });
    status = res.status;
    data = await res.json();
  } catch { /* mất mạng hoặc máy chủ không có API */ }
  if (status === 401) { sessionStorage.removeItem(KEY); return askKey('Sai mật khẩu.'); }
  if (status !== 200 || !data) return askKey(status === 429 ? 'Thử quá nhiều lần, đợi một phút nhé.' : 'Chưa kết nối được máy chủ.');

  const view = board.content.cloneNode(true);
  const stat = (label, n) => { const d = el('div', ''); d.append(el('dt', label), el('dd', n.toLocaleString('vi-VN'))); return d; };
  view.querySelector('.stats').append(
    stat('Tổng người học', data.total), stat('Học hôm nay', data.today), stat('Học 7 ngày qua', data.week), stat('Mới trong 7 ngày', data.fresh));
  view.querySelector('#levels').textContent = data.levels.map(l => `${l.level}: ${l.n} người`).join(', ');
  view.querySelector('tbody').append(...data.users.map(u => {
    const row = el('tr', ''), who = el('td', ''), name = el('span', '', 'who');
    if (AVATARS.includes(u.avatar)) name.append(Object.assign(new Image(), { src: img(u.avatar), alt: '', className: 'sticker' }));
    name.append(u.name);
    who.append(name);
    row.append(who, el('td', u.level), el('td', u.learned, 'num'), el('td', u.grammar, 'num'), el('td', time.format(u.created)), el('td', time.format(u.seen)));
    return row;
  }));
  view.querySelector('#note').textContent = data.total === 0 ? 'Chưa có ai học.' : data.total > data.users.length ? `Đang hiện ${data.users.length} người học gần nhất.` : '';
  main.replaceChildren(view, board);
  main.querySelector('#reload').onclick = load;
  main.querySelector('#out').onclick = () => { sessionStorage.removeItem(KEY); login.reset(); askKey(); };
}

login.onsubmit = e => {
  e.preventDefault();
  sessionStorage.setItem(KEY, login.key.value);
  load();
};
if (sessionStorage.getItem(KEY)) load(); else askKey();
