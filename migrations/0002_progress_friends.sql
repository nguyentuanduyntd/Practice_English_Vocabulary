-- code: mã riêng, mở được cả hồ sơ. friend: mã kết bạn, đưa cho người khác được. data: tiến độ dạng JSON.
ALTER TABLE users ADD COLUMN code TEXT;
ALTER TABLE users ADD COLUMN friend TEXT;
ALTER TABLE users ADD COLUMN data TEXT;
CREATE UNIQUE INDEX users_code ON users (code);
CREATE UNIQUE INDEX users_friend ON users (friend);
-- Mỗi cặp bạn có hai dòng, mỗi chiều một dòng.
CREATE TABLE friends (
  user TEXT NOT NULL,
  friend TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY (user, friend)
);
