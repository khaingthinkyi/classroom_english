// Builds a 3-question quiz from the expressions a student just practised.
// Every question uses real workbook sentences; nothing is generated.
//   1. choice — pick the right reply to the first line
//   2. match  — connect three first lines to their replies
//   3. blank  — choose the missing word in a reply

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const clean = (word) => word.replace(/[^A-Za-z'’-]/g, '');

function choiceQuestion(item, others) {
  const [prompt, reply] = item.lines;
  const wrong = shuffle(others).slice(0, 2).map((x) => x.lines[1].en);
  return {
    type: 'choice',
    prompt,
    answer: reply.en,
    options: shuffle([reply.en, ...wrong]),
    explain: reply,
  };
}

function matchQuestion(items) {
  const pairs = items.map((x) => ({ id: x.id, prompt: x.lines[0], reply: x.lines[1].en }));
  return { type: 'match', pairs, replies: shuffle(pairs.map((p) => p.reply)) };
}

function blankQuestion(item, allItems) {
  const line = item.lines[1];
  const tokens = line.en.split(' ');
  // Hide the longest word — usually the most meaningful one.
  let target = 0;
  tokens.forEach((t, i) => {
    if (clean(t).length > clean(tokens[target]).length) target = i;
  });
  const answer = clean(tokens[target]);
  const sentence = tokens.map((t, i) => (i === target ? t.replace(answer, '_____') : t)).join(' ');

  const pool = new Set();
  allItems.forEach((x) =>
    x.lines.forEach((l) =>
      l.en.split(' ').forEach((w) => {
        const c = clean(w).toLowerCase();
        if (c.length >= 4 && c !== answer.toLowerCase()) pool.add(c);
      }),
    ),
  );
  const wrong = shuffle([...pool]).slice(0, 2);
  // All options are lowercase, so a capital letter (e.g. "Paragraph") can't give the answer away.
  const lower = answer.toLowerCase();
  return { type: 'blank', sentence, answer: lower, options: shuffle([lower, ...wrong]), explain: line };
}

export function buildQuiz(sessionItems, allItems) {
  const items = shuffle(sessionItems);
  const others = allItems.filter((x) => x.id !== items[0].id);
  const sameSession = items.slice(1);
  return [
    choiceQuestion(items[0], sameSession.length >= 2 ? sameSession : others),
    matchQuestion(shuffle(sessionItems).slice(0, 3)),
    blankQuestion(items[1] || items[0], allItems),
  ];
}
