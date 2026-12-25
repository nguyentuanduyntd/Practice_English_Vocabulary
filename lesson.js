export const LESSON_SIZE = 5;

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 5 từ chưa thuộc tiếp theo. Muốn ôn, hoặc đã thuộc hết, thì lấy 5 từ đã thuộc bất kỳ (bỏ bước làm quen).
export function buildLesson(topicWords, learned, wantReview = false) {
  const known = topicWords.filter(w => learned[w.en]);
  const fresh = topicWords.filter(w => !learned[w.en]).slice(0, LESSON_SIZE);
  const review = known.length > 0 && (wantReview || !fresh.length);
  const words = review ? shuffle(known).slice(0, LESSON_SIZE) : fresh;
  const as = type => word => ({ type, word });
  const steps = [];
  if (review) steps.push(...words.map(as('look')));
  else for (let i = 0; i < words.length; i += 2) {
    const pair = words.slice(i, i + 2);
    steps.push(...pair.map(as('meet')), ...pair.toReversed().map(as('look')));
  }
  steps.push(...shuffle(words).map(as('listen')), ...shuffle(words).map(as('write')));
  return { review, words, steps };
}

// Vài từ trong chủ đề dùng chung ảnh, nên 4 lựa chọn phải khác ảnh nhau.
export function pickOptions(word, topicWords) {
  const options = [word];
  for (const w of shuffle(topicWords)) {
    if (options.length < 4 && options.every(o => o.img !== w.img)) options.push(w);
  }
  return shuffle(options);
}

const clean = s => s.toLowerCase().replace(/[\s-]+/g, ' ').trim();
export const isRight = (typed, word) => clean(typed) === clean(word.en);

// Đã học được bao nhiêu trong một level. finished: thuộc hết từ và xong hết bài ngữ pháp, lúc đó mới mở level kế tiếp.
export function levelProgress(topics, lessons, { learned, grammar = {} }) {
  const all = topics.flatMap(t => t.words);
  const words = all.filter(w => learned[w.en]).length;
  const done = lessons.filter(g => grammar[g.name]).length;
  return { words, allWords: all.length, done, allLessons: lessons.length, finished: words === all.length && done === lessons.length };
}

// Kim cương: mỗi ngày vào học được tặng một lần, thêm một người bạn được 25, học xong một bài mới tốn 1.
// got và spent chỉ tăng nên gộp hai máy bằng số lớn hơn là đúng. gift là ngày nhận quà gần nhất, dạng "2026-12-24".
// shortcut: quà ngày tính theo đồng hồ của máy người học nên gian lận được, chuyển lên server khi kim cương đổi được thứ có giá trị
export const DAILY_GEMS = 10;
export const FRIEND_GEMS = 25;
export const gemsOf = ({ got, spent, friends }) => got - spent + friends.length * FRIEND_GEMS;
export const claimDaily = ({ got, gift }, today) => (today > gift ? { got: got + DAILY_GEMS, gift: today } : null);

// Gộp tiến độ của hai máy dùng chung một hồ sơ: không mất từ hay bài đã học ở máy nào, tên và avatar lấy bản sửa sau.
export function mergeProgress(a, b) {
  const { name, avatar, edited } = b.edited > a.edited ? b : a;
  const max = key => (b[key] > a[key] ? b[key] : a[key]);
  return {
    name, avatar, edited, open: max('open'), got: max('got'), spent: max('spent'), gift: max('gift'),
    learned: { ...a.learned, ...b.learned }, grammar: { ...a.grammar, ...b.grammar }, stories: { ...a.stories, ...b.stories },
  };
}

// Đọc từng cảnh rồi trả lời câu hỏi bằng hình. wordOf: chữ -> từ trong words.js.
export const buildStory = (story, wordOf) => [
  ...story.scenes.map(word => ({ type: 'scene', word })),
  ...story.asks.map(ask => ({ type: 'ask', word: wordOf(ask.answer), ask, options: shuffle([ask.answer, ...ask.wrong]).map(wordOf) })),
];

/* ---------- Ngữ pháp ---------- */
// Giữ chữ hoa ở từ đầu, để câu đảo được như "Today I…" không thành cách xếp thứ hai.
const sentenceTiles = en => en.replace(/[.?!]$/, '').split(' ');
export const isOrdered = (tiles, sentence) => tiles.join(' ') === sentenceTiles(sentence.en).join(' ');

// imageOf: từ -> ảnh.
function fillStep([word, text, vi], imageOf) {
  const [, before, choices, after] = text.match(/^(.*)\{(.+)\}(.*)$/);
  const options = choices.split('|');
  return { type: 'fill', word: { en: before + options[0] + after, vi, img: imageOf(word), before, after, answer: options[0], options: shuffle(options) } };
}
function orderStep([word, en, vi], imageOf) {
  let tiles;
  do tiles = shuffle(sentenceTiles(en)); while (isOrdered(tiles, { en }));
  return { type: 'order', word: { en, vi, img: imageOf(word), tiles } };
}

// Mỗi luật: xem, rồi điền ngay 1 câu. Sau đó mỗi luật thêm 1 câu, cuối cùng xếp 4 câu.
export function buildGrammar(grammar, imageOf) {
  const steps = [], later = [];
  for (const rule of grammar.rules) {
    const [now, next] = shuffle(rule.fill);
    steps.push({ type: 'rule', word: { en: rule.en, vi: rule.vi, note: rule.note, img: imageOf(rule.word) } }, fillStep(now, imageOf));
    later.push(fillStep(next, imageOf));
  }
  return [...steps, ...shuffle(later), ...shuffle(grammar.order).slice(0, 4).map(o => orderStep(o, imageOf))];
}

// Ôn cả level: 10 câu điền và 5 câu xếp, mỗi câu lấy từ một bài khác nhau.
export function buildGrammarReview(lessons, imageOf) {
  const any = list => list[Math.floor(Math.random() * list.length)];
  return [
    ...shuffle(lessons).slice(0, 10).map(g => fillStep(any(any(g.rules).fill), imageOf)),
    ...shuffle(lessons).slice(0, 5).map(g => orderStep(any(g.order), imageOf)),
  ];
}
