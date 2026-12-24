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

// Người học gửi tên và số từ đã thuộc. Mã id do trình duyệt tự sinh, không có tài khoản.
async function saveLearner(request, env) {
  const body = await request.text();
  if (body.length > 1000) return json({ error: 'quá dài' }, 413);
  let u;
  try { u = JSON.parse(body); } catch { return json({ error: 'sai dữ liệu' }, 400); }
  const ok = /^[0-9a-f-]{36}$/.test(u?.id) && isText(u.name, 16) && isText(u.avatar, 8)
    && /^[ABC][12]$/.test(u.level) && isCount(u.learned) && isCount(u.grammar);
  if (!ok) return json({ error: 'sai dữ liệu' }, 400);
  await env.DB.prepare(`
    INSERT INTO users (id, name, avatar, level, learned, grammar, created, seen) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?7)
    ON CONFLICT (id) DO UPDATE SET name = ?2, avatar = ?3, level = ?4, learned = ?5, grammar = ?6, seen = ?7`)
    .bind(u.id, u.name.trim(), u.avatar, u.level, u.learned, u.grammar, Date.now()).run();
  return json({ ok: true });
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
      'GET /api/admin': [listLearners, env.ADMIN_LIMIT],
    }[route] ?? [];
    if (!handler) return json({ error: 'không có' }, 404);
    const { success } = await limiter.limit({ key: request.headers.get('cf-connecting-ip') ?? 'local' });
    if (!success) return json({ error: 'thử lại sau một phút' }, 429);
    return handler(request, env);
  },
};
