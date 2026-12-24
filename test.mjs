import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { LEVELS, AVATARS, img } from './words.js';
import { buildLesson, pickOptions, isRight } from './lesson.js';

assert.deepEqual(Object.keys(LEVELS), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const topics = Object.values(LEVELS).flat();
const words = topics.flatMap(t => t.words);
assert.equal(new Set(words.map(w => w.en)).size, words.length, 'từ bị trùng');
for (const w of words) {
  assert.ok(w.vi && /^\/.+\/$/.test(w.ipa), `thiếu nghĩa hoặc phiên âm: ${w.en}`);
  assert.ok(existsSync(w.img), `thiếu ảnh: ${w.en}`);
}
for (const a of AVATARS) assert.ok(existsSync(img(a)), `thiếu avatar ${a}`);

for (const { en, words } of topics) {
  assert.equal(words.length, 8, en);
  assert.equal(new Set(words.map(w => w.img)).size, 8, `ảnh trùng trong ${en}`);
  const learned = {};
  for (let round = 0; round < 2; round++) {
    const lesson = buildLesson(words, learned);
    assert.ok(!lesson.review);
    for (const w of lesson.words) {
      assert.deepEqual(lesson.steps.filter(s => s.word === w).map(s => s.type), ['meet', 'look', 'listen', 'write']);
      learned[w.en] = 1;
    }
  }
  const review = buildLesson(words, learned);
  assert.ok(review.review && review.steps.length === 12);
  // Còn lẻ 1 từ vẫn học được.
  delete learned[words[7].en];
  assert.equal(buildLesson(words, learned).steps.length, 4);
  const options = pickOptions(words[0], words);
  assert.ok(new Set(options).size === 4 && options.includes(words[0]));
}
assert.ok(isRight(' Cable-Car ', { en: 'cable car' }));
assert.ok(!isRight('cat', { en: 'cap' }));
assert.ok(!isRight('', { en: 'cat' }));
console.log(`OK: ${topics.length} chủ đề, ${words.length} từ`);
