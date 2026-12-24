import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { LEVELS, AVATARS, VOICES, audio, img } from './words.js';
import { buildLesson, buildGrammar, pickOptions, isRight, isOrdered } from './lesson.js';
import { SENTENCES, GRAMMAR, SPOKEN } from './sentences.js';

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

// Câu ví dụ và ngữ pháp
for (const [word, { en, vi }] of Object.entries(SENTENCES)) {
  assert.ok(words.some(w => w.en === word) && vi, `câu cho từ lạ: ${word}`);
  assert.ok(new RegExp(`\\b${word}`, 'i').test(en), `câu thiếu từ ${word}: ${en}`);
  const count = en.split(' ').length;
  assert.ok(count >= 3 && count <= 7, `câu quá ngắn hoặc quá dài: ${en}`);
}
const clips = SPOKEN.map(en => audio({ en }, 'us-f'));
assert.equal(new Set(clips).size, clips.length, 'hai câu trùng tên file');
for (const en of SPOKEN) for (const v of ['us-f', 'uk-m']) {
  const file = audio({ en }, v);
  assert.ok(existsSync(file) && statSync(file).size > 1000, `thiếu giọng câu: ${file}`);
}
const imageOf = en => words.find(w => w.en === en)?.img;
for (const grammar of Object.values(GRAMMAR).flat()) {
  assert.ok(grammar.order.length >= 4 && grammar.rules.every(r => r.fill.length >= 2), grammar.name);
  for (const [word] of [...grammar.order, ...grammar.rules.flatMap(r => [[r.word], ...r.fill])]) assert.ok(imageOf(word), `${grammar.name}: không có ảnh cho ${word}`);
  for (let i = 0; i < 50; i++) {
    const steps = buildGrammar(grammar, imageOf);
    assert.equal(steps.length, grammar.rules.length * 3 + 4);
    for (const { type, word } of steps) {
      assert.ok(SPOKEN.includes(word.en) && word.vi && word.img, word.en);
      if (type === 'fill') assert.ok(word.options.includes(word.answer) && word.before + word.answer + word.after === word.en);
      if (type === 'order') assert.ok(!isOrdered(word.tiles, word));
    }
  }
}
assert.ok(isOrdered(['the', 'duck', 'can', 'swim'], { en: 'The duck can swim.' }));
assert.ok(isOrdered(['I', 'have', 'a', 'cat'], { en: 'I have a cat.' }));
console.log(`OK: ${topics.length} chủ đề, ${words.length} từ, ${VOICES.length} giọng`);
