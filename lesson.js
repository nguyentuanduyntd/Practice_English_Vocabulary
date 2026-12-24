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
