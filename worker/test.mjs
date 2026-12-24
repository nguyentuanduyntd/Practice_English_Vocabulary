// Chạy API với SQLite có sẵn trong Node thay cho D1.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './index.js';

const db = new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('../migrations/0001_users.sql', import.meta.url), 'utf8'));
const DB = { prepare: sql => {
  const st = db.prepare(sql);
  let args = [];
  const q = { bind: (...a) => (args = a, q), run: async () => st.run(...args), first: async () => st.get(...args), all: async () => ({ results: st.all(...args) }) };
  return q;
} };
const open = { limit: async () => ({ success: true }) };
const env = { DB, ADMIN_KEY: 'khoa', LEARNER_LIMIT: open, ADMIN_LIMIT: open };
const call = (method, path, { body, key, on = env } = {}) => worker.fetch(new Request(`http://x${path}`, {
  method, body: typeof body === 'object' ? JSON.stringify(body) : body, headers: key ? { authorization: `Bearer ${key}` } : {},
}), on);
const user = { id: crypto.randomUUID(), name: 'Lan', avatar: '🦊', level: 'A1', learned: 3, grammar: 0 };

assert.equal((await call('POST', '/api/me', { body: user })).status, 200);
assert.equal((await call('POST', '/api/me', { body: { ...user, learned: 8 } })).status, 200);
assert.equal((await call('POST', '/api/me', { body: { ...user, id: crypto.randomUUID(), name: "'); DROP TABLE users;".slice(0, 16), level: 'B2' } })).status, 200);
db.prepare('INSERT INTO users VALUES (?, ?, ?, ?, 0, 0, ?, ?)').run('cu', 'Cũ', '🐼', 'A1', Date.now() - 30 * 864e5, Date.now() - 30 * 864e5);
for (const bad of ['{', 'null', { ...user, id: 'x' }, { ...user, name: '  ' }, { ...user, name: 'a'.repeat(17) }, { ...user, level: 'Z9' }, { ...user, learned: -1 }, { ...user, learned: '5' }]) {
  assert.equal((await call('POST', '/api/me', { body: bad })).status, 400, JSON.stringify(bad));
}
assert.equal((await call('POST', '/api/me', { body: 'a'.repeat(1001) })).status, 413);

assert.equal((await call('GET', '/api/admin')).status, 401);
assert.equal((await call('GET', '/api/admin', { key: 'sai' })).status, 401);
assert.equal((await call('GET', '/api/admin', { key: 'undefined', on: { ...env, ADMIN_KEY: undefined } })).status, 503);
assert.equal((await call('GET', '/api/admin', { key: 'khoa', on: { ...env, ADMIN_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429);
assert.equal((await call('GET', '/api/me')).status, 404);
for (const res of [await call('OPTIONS', '/api/admin'), await call('GET', '/api/admin'), await call('POST', '/api/me', { body: { ...user, learned: 8 } })]) {
  assert.equal(res.headers.get('access-control-allow-origin'), 'https://nguyentuanduyntd.github.io');
}
const data = await (await call('GET', '/api/admin', { key: 'khoa' })).json();
assert.deepEqual([data.total, data.today, data.week, data.fresh], [3, 2, 2, 2]);
assert.deepEqual(data.levels, [{ level: 'A1', n: 2 }, { level: 'B2', n: 1 }]);
assert.equal(data.users.find(u => u.name === 'Lan').learned, 8);
assert.ok(data.users.every(u => !('id' in u)), 'không lộ mã người học');
console.log('OK: API người học và quản lý');
