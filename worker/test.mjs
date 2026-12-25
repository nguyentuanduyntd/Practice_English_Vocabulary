// Chạy API với SQLite có sẵn trong Node thay cho D1.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './index.js';

const db = new DatabaseSync(':memory:');
for (const f of ['0001_users', '0002_progress_friends']) db.exec(readFileSync(new URL(`../migrations/${f}.sql`, import.meta.url), 'utf8'));
const DB = { prepare: sql => {
  const st = db.prepare(sql);
  let args = [];
  const q = { bind: (...a) => (args = a, q), run: async () => ({ meta: st.run(...args) }), first: async () => st.get(...args), all: async () => ({ results: st.all(...args) }) };
  return q;
} };
const open = { limit: async () => ({ success: true }) };
const env = { DB, ADMIN_KEY: 'khoa', LEARNER_LIMIT: open, ADMIN_LIMIT: open, CODE_LIMIT: open };
const call = (method, path, { body, key, on = env } = {}) => worker.fetch(new Request(`http://x${path}`, {
  method, body: typeof body === 'object' ? JSON.stringify(body) : body, headers: key ? { authorization: `Bearer ${key}` } : {},
}), on);
const user = { id: crypto.randomUUID(), name: 'Lan', avatar: '🦊', edited: 1, open: 'A1', got: 10, spent: 0, gift: '2026-12-24', learned: { cat: 1, dog: 1 }, grammar: {} };

assert.equal((await call('POST', '/api/me', { body: user })).status, 200);
assert.equal((await call('POST', '/api/me', { body: { ...user, learned: { cow: 1 } } })).status, 200);
assert.equal((await call('POST', '/api/me', { body: { ...user, id: crypto.randomUUID(), name: "'); DROP TABLE users;".slice(0, 16), open: 'B2' } })).status, 200);
db.prepare('INSERT INTO users (id, name, avatar, level, learned, grammar, created, seen) VALUES (?, ?, ?, ?, 0, 0, ?, ?)').run('cu', 'Cũ', '🐼', 'A1', Date.now() - 30 * 864e5, Date.now() - 30 * 864e5);
for (const bad of ['{', 'null', { ...user, id: 'x' }, { ...user, name: '  ' }, { ...user, name: 'a'.repeat(17) }, { ...user, open: 'Z9' }, { ...user, got: -1 }, { ...user, spent: '5' }, { ...user, gift: 'mai' },
  { ...user, learned: 5 }, { ...user, learned: ['cat'] }, { ...user, learned: { cat: '<b>' } }, { ...user, learned: { ['a'.repeat(81)]: 1 } }, { ...user, grammar: undefined }, { ...user, stories: [1] }]) {
  assert.equal((await call('POST', '/api/me', { body: bad })).status, 400, JSON.stringify(bad));
}
assert.equal((await call('POST', '/api/me', { body: 'a'.repeat(100001) })).status, 413);

assert.equal((await call('GET', '/api/admin')).status, 401);
assert.equal((await call('GET', '/api/admin', { key: 'sai' })).status, 401);
assert.equal((await call('GET', '/api/admin', { key: 'undefined', on: { ...env, ADMIN_KEY: undefined } })).status, 503);
assert.equal((await call('GET', '/api/admin', { key: 'khoa', on: { ...env, ADMIN_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429);
assert.equal((await call('GET', '/api/me')).status, 404);
for (const res of [await call('OPTIONS', '/api/admin'), await call('GET', '/api/admin'), await call('POST', '/api/me', { body: user }), await call('POST', '/api/login', { body: {} })]) {
  assert.equal(res.headers.get('access-control-allow-origin'), 'https://nguyentuanduyntd.github.io');
}
const data = await (await call('GET', '/api/admin', { key: 'khoa' })).json();
assert.deepEqual([data.total, data.today, data.week, data.fresh], [3, 2, 2, 2]);
assert.deepEqual(data.levels, [{ level: 'A1', n: 2 }, { level: 'B2', n: 1 }]);
assert.equal(data.users.find(u => u.name === 'Lan').learned, 3, 'gộp từ của hai lần gửi');
assert.ok(data.users.every(u => !['id', 'code', 'friend', 'data'].some(k => k in u)), 'không lộ mã người học');

// Mã riêng mở lại đúng hồ sơ ở máy khác, gõ thường hay có gạch đều được; mã không đổi giữa các lần gửi.
const send = async (path, body) => { const res = await call('POST', path, { body }); return { status: res.status, ...await res.json() }; };
const lan = await send('/api/me', user);
assert.match(lan.code, /^[0-9A-HJKMNP-TV-Z]{12}$/);
assert.match(lan.friend, /^[0-9A-HJKMNP-TV-Z]{6}$/);
const again = await send('/api/login', { code: lan.code.toLowerCase().match(/.{4}/g).join('-') });
assert.deepEqual([again.id, again.code, again.friend], [user.id, lan.code, lan.friend]);
assert.deepEqual(again.state.learned, { cat: 1, dog: 1, cow: 1 });
await send('/api/me', { ...user, stories: { Food: 1 } });
assert.deepEqual((await send('/api/me', user)).state.stories, { Food: 1 }, 'web bản cũ gửi lên không làm mất truyện đã đọc');
for (const code of [undefined, '', lan.friend, user.id]) assert.equal((await send('/api/login', { code })).status, 400);
assert.equal((await send('/api/login', { code: '000000000000' })).status, 404);
assert.equal((await call('POST', '/api/login', { body: { code: lan.code }, on: { ...env, CODE_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429);

// Kết bạn: hai bên cùng thấy nhau, làm lại không được thêm, bạn bè không thấy mã của nhau.
const minh = { ...user, id: crypto.randomUUID(), name: 'Minh', learned: {} };
const minhCodes = await send('/api/me', minh);
const added = await send('/api/friend', { id: minh.id, friend: lan.friend });
assert.deepEqual(added, { status: 200, friends: [{ name: 'Lan', avatar: '🦊', learned: 3 }] });
assert.deepEqual((await send('/api/me', user)).friends, [{ name: 'Minh', avatar: '🦊', learned: 0 }]);
assert.equal((await send('/api/friend', { id: minh.id, friend: lan.friend })).status, 409);
assert.equal((await send('/api/friend', { id: user.id, friend: minhCodes.friend })).status, 409);
assert.equal((await send('/api/me', user)).friends.length, 1);
assert.equal((await send('/api/friend', { id: user.id, friend: lan.friend })).status, 400);
assert.equal((await send('/api/friend', { id: user.id, friend: lan.code })).status, 400);
assert.equal((await send('/api/friend', { id: crypto.randomUUID(), friend: lan.friend })).status, 404);
// Người học có từ trước khi có mã: lần gửi đầu được cấp mã.
db.prepare('INSERT INTO users (id, name, avatar, level, learned, grammar, created, seen) VALUES (?, ?, ?, ?, 0, 0, 1, 1)').run('a'.repeat(36), 'Xưa', '🐼', 'A1');
assert.equal((await send('/api/me', { ...user, id: 'a'.repeat(36) })).code.length, 12);
console.log('OK: API người học, mã riêng, kết bạn và quản lý');
