CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  avatar TEXT NOT NULL,
  level TEXT NOT NULL,
  learned INTEGER NOT NULL,
  grammar INTEGER NOT NULL,
  created INTEGER NOT NULL,
  seen INTEGER NOT NULL
);
CREATE INDEX users_seen ON users (seen);
