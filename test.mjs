import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { LEVELS, AVATARS, VOICES, audio, img } from './words.js';
import { buildLesson, buildStory, buildGrammar, buildGrammarReview, levelProgress, claimDaily, DAILY_GEMS, FRIEND_GEMS, gemsOf, mergeProgress, pickOptions, isRight, isOrdered } from './lesson.js';
import { SENTENCES } from './sentences.js';
import { GRAMMAR, SPOKEN } from './grammar.js';
import { STORIES, storyWords } from './stories.js';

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
// Kim cương mỗi ngày tặng đúng một lần, viên chưa dùng được giữ lại, lùi đồng hồ không được tặng thêm.
assert.deepEqual(claimDaily({ got: 0, gift: '' }, '2026-12-24'), { got: DAILY_GEMS, gift: '2026-12-24' });
assert.equal(claimDaily({ got: 3, gift: '2026-12-24' }, '2026-12-24'), null);
assert.equal(claimDaily({ got: 3, gift: '2026-12-24' }, '2026-12-23'), null);
assert.deepEqual(claimDaily({ got: 3, gift: '2026-12-31' }, '2027-01-01'), { got: 3 + DAILY_GEMS, gift: '2027-01-01' });
assert.equal(gemsOf({ got: 10, spent: 4, friends: [{}, {}] }), 6 + 2 * FRIEND_GEMS);
// Hai máy cùng hồ sơ: gộp lại đủ cả hai, quà cùng một ngày chỉ tính một lần, gộp mấy lần cũng ra vậy.
{
  const old = { name: 'Lan', avatar: '🦊', edited: 1, open: 'A1', got: 10, spent: 2, gift: '2026-12-23', learned: { cat: 1 }, grammar: {} };
  const a = { ...old, ...claimDaily(old, '2026-12-24'), spent: 3, learned: { cat: 1, dog: 1 } };
  const b = { ...old, ...claimDaily(old, '2026-12-24'), name: 'Mai', edited: 2, open: 'A2', grammar: { x: 1 }, stories: { Food: 1 } };
  const both = { name: 'Mai', avatar: '🦊', edited: 2, open: 'A2', got: 20, spent: 3, gift: '2026-12-24', learned: { cat: 1, dog: 1 }, grammar: { x: 1 }, stories: { Food: 1 } };
  for (const m of [mergeProgress(a, b), mergeProgress(b, a), mergeProgress(mergeProgress(a, b), old)]) assert.deepEqual(m, both);
}
// Chỉ mở level kế tiếp khi thuộc hết từ và xong hết bài ngữ pháp.
for (const [level, list] of Object.entries(LEVELS)) {
  const grammarLessons = GRAMMAR[level] ?? [];
  const learned = Object.fromEntries(list.flatMap(t => t.words).map(w => [w.en, 1]));
  const grammar = Object.fromEntries(grammarLessons.map(g => [g.name, 1]));
  assert.ok(levelProgress(list, grammarLessons, { learned, grammar }).finished, level);
  assert.equal(levelProgress(list, grammarLessons, { learned }).finished, !grammarLessons.length, level);
  delete learned[list[0].words[0].en];
  assert.ok(!levelProgress(list, grammarLessons, { learned, grammar }).finished, level);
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
const checkSteps = steps => {
  for (const { type, word } of steps) {
    assert.ok(SPOKEN.includes(word.en) && word.vi && word.img, word.en);
    if (type === 'fill') assert.ok(word.options.includes(word.answer) && word.before + word.answer + word.after === word.en);
    if (type === 'order') assert.ok(!isOrdered(word.tiles, word));
  }
};
assert.deepEqual(Object.keys(GRAMMAR), ['A1', 'A2', 'B1', 'B2', 'C1']);
const lessons = Object.values(GRAMMAR).flat();
assert.equal(new Set(lessons.map(g => g.name)).size, lessons.length, 'tên bài bị trùng: tiến độ lưu theo tên');
for (const level of Object.values(GRAMMAR)) for (let i = 0; i < 50; i++) {
  const steps = buildGrammarReview(level, imageOf);
  assert.equal(steps.length, 15);
  checkSteps(steps);
}
for (const grammar of lessons) {
  for (const [, text] of grammar.rules.flatMap(r => r.fill)) {
    const options = text.match(/^[^{}]*\{([^{}]+)\}[^{}]*$/)?.[1].split('|');
    assert.ok(options?.length >= 2 && new Set(options).size === options.length, `lựa chọn sai: ${text}`);
  }
  assert.ok(grammar.order.length >= 4 && grammar.rules.every(r => r.fill.length >= 2), grammar.name);
  for (const [word] of [...grammar.order, ...grammar.rules.flatMap(r => [[r.word], ...r.fill])]) assert.ok(imageOf(word), `${grammar.name}: không có ảnh cho ${word}`);
  for (let i = 0; i < 50; i++) {
    const steps = buildGrammar(grammar, imageOf);
    assert.equal(steps.length, grammar.rules.length * 3 + 4);
    checkSteps(steps);
  }
}
// Truyện: mỗi chủ đề một truyện, từ đánh dấu phải thuộc chủ đề, các lựa chọn phải khác hình nhau.
const wordOf = en => words.find(w => w.en === en);
assert.deepEqual(Object.keys(STORIES), topics.map(t => t.en));
for (const t of topics) {
  const s = STORIES[t.en], marked = storyWords(s);
  assert.ok(s.en && s.vi && s.scenes.length === 6 && s.asks.length === 3, t.en);
  assert.ok(marked.length >= 5 && marked.every(en => t.words.includes(wordOf(en))), `${t.en}: ${marked}`);
  for (const c of s.scenes) assert.ok(c.vi && !/[[\]]/.test(c.en) && new Set(c.pics.map(imageOf)).size === c.pics.length && c.pics.every(imageOf), c.en);
  for (const { word, ask, options } of buildStory(s, wordOf).slice(6)) {
    assert.ok(ask.vi && options.includes(word) && options.length === 3 && new Set(options.map(o => o.img)).size === 3, ask.en);
  }
}
assert.ok(isOrdered(['The', 'duck', 'can', 'swim'], { en: 'The duck can swim.' }));
assert.ok(isOrdered(['I', 'have', 'a', 'cat'], { en: 'I have a cat.' }));
console.log(`OK: ${topics.length} chủ đề, ${words.length} từ, ${VOICES.length} giọng, ${lessons.length} bài ngữ pháp, ${topics.length} truyện`);
