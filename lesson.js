export const LESSON_SIZE = 4;

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 4 từ chưa thuộc tiếp theo; thuộc hết rồi thì ôn 4 từ bất kỳ (bỏ bước làm quen).
export function buildLesson(topicWords, learned) {
  const fresh = topicWords.filter(w => !learned[w.en]).slice(0, LESSON_SIZE);
  const review = !fresh.length;
  const words = review ? shuffle(topicWords).slice(0, LESSON_SIZE) : fresh;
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

export const pickOptions = (word, topicWords) =>
  shuffle([word, ...shuffle(topicWords.filter(w => w !== word)).slice(0, 3)]);

const clean = s => s.toLowerCase().replace(/[\s-]+/g, ' ').trim();
export const isRight = (typed, word) => clean(typed) === clean(word.en);
