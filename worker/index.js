import { mergeProgress } from '../lesson.js';

const DAY = 86400000;
const VN = 7 * 3600000; // ngày tính theo giờ Việt Nam
// Web trên GitHub Pages gọi sang đây từ địa chỉ khác nên phải được phép rõ ràng.
const CORS = {
  'access-control-allow-origin': 'https://nguyentuanduyntd.github.io',
  'access-control-allow-headers': 'authorization',
  'access-control-max-age': '86400',
};
const json = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store', ...CORS } });
const isCount = n => Number.isInteger(n) && n >= 0 && n <= 100000;
const isText = (s, max) => typeof s === 'string' && s.trim() !== '' && s.length <= max;
const digest = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))).join();

// Header chỉ chứa được ASCII nên trang admin mã hóa mật khẩu trước khi gửi.
const decodeURIComponentSafe = s => { try { return decodeURIComponent(s); } catch { return ''; } };

// 32 ký tự, bỏ I L O U cho khỏi đọc nhầm.
const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const newCode = length => [...crypto.getRandomValues(new Uint8Array(length))].map(n => LETTERS[n & 31]).join('');
const cleanCode = s => String(s).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');

const isMarks = (o, max) => o !== null && typeof o === 'object' && !Array.isArray(o)
  && Object.keys(o).length <= max && Object.entries(o).every(([k, v]) => v === 1 && k.length <= 80);
const isId = s => /^[0-9a-f-]{36}$/.test(s);
const isProgress = u => isText(u.name, 16) && isText(u.avatar, 8) && Number.isSafeInteger(u.edited) && u.edited >= 0
  && /^[ABC][12]$/.test(u.open) && isCount(u.got) && isCount(u.spent) && /^(\d{4}-\d\d-\d\d)?$/.test(u.gift)
  && isMarks(u.learned, 5000) && isMarks(u.grammar, 500) && isMarks(u.stories ?? {}, 100); // web bản cũ chưa gửi stories

async function readBody(request) {
  const body = await request.text();
  if (body.length > 100000) return { error: json({ error: 'quá dài' }, 413) };
  try {
    const u = JSON.parse(body);
    if (u && typeof u === 'object') return { u };
  } catch { /* không phải JSON */ }
  return { error: json({ error: 'sai dữ liệu' }, 400) };
}
const friendsOf = async (env, id) => (await env.DB.prepare(`
  SELECT u.name, u.avatar, u.learned FROM friends f JOIN users u ON u.id = f.friend
  WHERE f.user = ? ORDER BY u.learned DESC, f.created`).bind(id).all()).results;

// Người học gửi tiến độ, nhận về bản đã gộp với các máy khác. id do trình duyệt tự sinh và được coi như mật khẩu.
// shortcut: hai máy gửi đúng cùng lúc thì bản lưu có thể thiếu một bên, lần gửi sau tự bù vì mỗi máy giữ đủ phần của mình
async function saveLearner(request, env) {
  const { u, error } = await readBody(request);
  if (error) return error;
  if (!isId(u.id) || !isProgress(u)) return json({ error: 'sai dữ liệu' }, 400);
  const saved = await env.DB.prepare('SELECT data FROM users WHERE id = ?').bind(u.id).first();
  const state = mergeProgress(u, saved?.data ? JSON.parse(saved.data) : u);
  state.name = state.name.trim();
  const codes = await env.DB.prepare(`
    INSERT INTO users (id, name, avatar, level, learned, grammar, created, seen, data, code, friend)
    VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?7, ?8, ?9, ?10)
    ON CONFLICT (id) DO UPDATE SET name = ?2, avatar = ?3, level = ?4, learned = ?5, grammar = ?6, seen = ?7, data = ?8,
      code = COALESCE(code, ?9), friend = COALESCE(friend, ?10)
    RETURNING code, friend`)
    .bind(u.id, state.name, state.avatar, state.open, Object.keys(state.learned).length, Object.keys(state.grammar).length,
      Date.now(), JSON.stringify(state), newCode(12), newCode(6)).first();
  return json({ ...codes, state, friends: await friendsOf(env, u.id) });
}

// Máy khác nhập mã riêng để lấy lại hồ sơ.
async function openLearner(request, env) {
  const { u, error } = await readBody(request);
  if (error) return error;
  const code = cleanCode(u.code);
  if (code.length !== 12) return json({ error: 'Mã riêng có 12 ký tự.' }, 400);
  const row = await env.DB.prepare('SELECT id, code, friend, data FROM users WHERE code = ?').bind(code).first();
  if (!row) return json({ error: 'Không tìm thấy mã này.' }, 404);
  const { data, ...user } = row;
  return json({ ...user, state: JSON.parse(data), friends: await friendsOf(env, row.id) });
}

// Nhập mã kết bạn là hai bên thành bạn luôn. Kim cương tính từ số bạn nên kết bạn lại với cùng một người không được thêm.
// shortcut: chưa chặn một người tự tạo nhiều hồ sơ để lấy kim cương, chặn khi kim cương đổi được thứ có giá trị
async function addFriend(request, env) {
  const { u, error } = await readBody(request);
  if (error) return error;
  const code = cleanCode(u.friend);
  if (code.length !== 6) return json({ error: 'Mã kết bạn có 6 ký tự.' }, 400);
  const me = isId(u.id) && await env.DB.prepare('SELECT id FROM users WHERE id = ?').bind(u.id).first();
  const other = me && await env.DB.prepare('SELECT id FROM users WHERE friend = ?').bind(code).first();
  if (!other) return json({ error: 'Không tìm thấy mã này.' }, 404);
  if (other.id === me.id) return json({ error: 'Đây là mã của chính bạn.' }, 400);
  const { changes } = (await env.DB.prepare('INSERT OR IGNORE INTO friends (user, friend, created) VALUES (?1, ?2, ?3), (?2, ?1, ?3)')
    .bind(me.id, other.id, Date.now()).run()).meta;
  if (!changes) return json({ error: 'Hai bạn đã là bạn bè rồi.' }, 409);
  return json({ friends: await friendsOf(env, me.id) });
}

async function listLearners(request, env) {
  if (!env.ADMIN_KEY) return json({ error: 'chưa đặt ADMIN_KEY' }, 503);
  const key = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
  if (await digest(decodeURIComponentSafe(key)) !== await digest(env.ADMIN_KEY)) return json({ error: 'sai mật khẩu' }, 401);
  const today = Math.floor((Date.now() + VN) / DAY) * DAY - VN;
  const week = today - 6 * DAY;
  const totals = await env.DB.prepare(`
    SELECT COUNT(*) AS total, COALESCE(SUM(seen >= ?1), 0) AS today, COALESCE(SUM(seen >= ?2), 0) AS week,
      COALESCE(SUM(created >= ?2), 0) AS fresh FROM users`).bind(today, week).first();
  const levels = await env.DB.prepare('SELECT level, COUNT(*) AS n FROM users GROUP BY level ORDER BY level').all();
  // shortcut: chỉ liệt kê 200 người học gần nhất, thêm phân trang khi số người vượt mức đó
  const users = await env.DB.prepare('SELECT name, avatar, level, learned, grammar, created, seen FROM users ORDER BY seen DESC LIMIT 200').all();
  return json({ ...totals, levels: levels.results, users: users.results });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const route = `${request.method} ${new URL(request.url).pathname}`;
    const [handler, limiter] = {
      'POST /api/me': [saveLearner, env.LEARNER_LIMIT],
      'POST /api/login': [openLearner, env.CODE_LIMIT],
      'POST /api/friend': [addFriend, env.CODE_LIMIT],
      'GET /api/admin': [listLearners, env.ADMIN_LIMIT],
    }[route] ?? [];
    if (!handler) return json({ error: 'không có' }, 404);
    const { success } = await limiter.limit({ key: request.headers.get('cf-connecting-ip') ?? 'local' });
    if (!success) return json({ error: 'Thử quá nhiều lần, đợi một phút nhé.' }, 429);
    return handler(request, env);
  },
};
