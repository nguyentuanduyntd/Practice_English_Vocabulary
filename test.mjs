import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { LEVELS, AVATARS, VOICES, audio, img } from './words.js';
import { buildLesson, pickOptions, isRight } from './lesson.js';

assert.deepEqual(Object.keys(LEVELS), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const topics = Object.values(LEVELS).flat();
const words = topics.flatMap(t => t.words);
assert.equal(new Set(words.map(w => w.en)).size, words.length, 'từ bị trùng');
for (const w of words) {
  assert.ok(w.vi && [w.ipa.us, w.ipa.uk].every(s => /^\/[^/]+\/$/.test(s)), `thiếu nghĩa hoặc phiên âm: ${w.en}`);
  assert.ok(existsSync(w.img), `thiếu ảnh: ${w.en}`);
  for (const v of VOICES) assert.ok(existsSync(audio(w, v)) && statSync(audio(w, v)).size > 1000, `thiếu giọng ${v}: ${w.en}`);
}
for (const a of AVATARS) assert.ok(existsSync(img(a)), `thiếu avatar ${a}`);

for (const { en, words } of topics) {
  assert.equal(words.length, 100, en);
  const learned = {};
  for (let round = 0; round < 20; round++) {
    const lesson = buildLesson(words, learned);
    assert.ok(!lesson.review);
    for (const w of lesson.words) {
      assert.deepEqual(lesson.steps.filter(s => s.word === w).map(s => s.type), ['meet', 'look', 'listen', 'write']);
      learned[w.en] = 1;
    }
  }
  const review = buildLesson(words, learned);
  assert.ok(review.review && review.steps.length === 15);
  // Còn lẻ 1 từ vẫn học được.
  delete learned[words[99].en];
  assert.equal(buildLesson(words, learned).steps.length, 4);
  // Chủ động ôn khi chưa thuộc hết: chỉ lấy từ đã thuộc. Chưa thuộc từ nào thì học từ mới.
  const some = { [words[3].en]: 1, [words[60].en]: 1 };
  assert.deepEqual(new Set(buildLesson(words, some, true).words), new Set([words[3], words[60]]));
  assert.ok(!buildLesson(words, {}, true).review);
  for (const w of words) {
    const options = pickOptions(w, words);
    assert.ok(options.includes(w) && new Set(options.map(o => o.img)).size === 4, w.en);
  }
}
assert.ok(isRight(' Cable-Car ', { en: 'cable car' }));
assert.ok(!isRight('cat', { en: 'cap' }));
assert.ok(!isRight('', { en: 'cat' }));
console.log(`OK: ${topics.length} chủ đề, ${words.length} từ, ${VOICES.length} giọng`);
