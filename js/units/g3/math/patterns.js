// GRADE 3 — PATTERNS & CODING: Puppy Parade 🐶 / Le défilé des chiots
// Repeating, growing and shrinking patterns, pattern rules, equality (balancing both sides),
// and code with sequences and repeat loops: trace it, write it shorter, fix the bug.
import { rand, pick, sample, shuffle, QBOX } from '../../../util.js';
import { numberQ, wordQ, emojiQ } from '../../common.js';
import { card, sequence } from '../../../visuals.js';
import { DIR, KEYS, run, same, arrows, words, cellKey, grid, walk, mutations, letterOptions } from '../../math/coding.js';
import { FAMILY3 } from '../../../config.js';
import { L } from '../../../i18n.js';

const { kid: F, sister: M } = FAMILY3;
const BADGES = () => L(
  ['🐶 Puppy parade!', '🦴 Treat trail!', '🎺 March on!', '🧩 Pattern time!'],
  ['🐶 Défilé de chiots!', '🦴 Le sentier des gâteries!', '🎺 En avant, marche!', '🧩 C’est l’heure des régularités!'],
);
const CODE_BADGES = () => L(['💻 Code the puppy!', '🐾 Paw program!', '🦴 Fetch!'], ['💻 Programme le chiot!', '🐾 Programme à pattes!', '🦴 Va chercher!']);

// ---------- repeating patterns ----------
const PICS = ['🐶', '🦴', '🎾', '🐾', '⭐', '🌸', '🍪', '🎀', '🌈', '🐱', '🧸', '🥁'];
const CORES = ['AB', 'AAB', 'ABB', 'ABC', 'AABB', 'ABAC', 'ABCC', 'AABC'];
const fill = (core, pics) => [...core].map((ch) => pics[ch.charCodeAt(0) - 65]);

function nextQ(cores) {
  const core = pick(cores);
  const kinds = new Set(core).size;
  const pics = sample(PICS, kinds);
  const unit = fill(core, pics);
  const len = unit.length * 2 + rand(0, unit.length - 1);
  const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
  const ans = unit[len % unit.length];
  const extra = sample(PICS.filter((p) => !pics.includes(p)), 1);
  const opts = shuffle([...new Set([...pics, ...extra])].slice(0, 4));
  return emojiQ({
    key: `pn-${core}-${pics.join('')}-${len}`, badge: pick(BADGES()),
    text: L('The puppies march in a pattern. What comes next?', 'Les chiots défilent selon une régularité. Qu’est-ce qui vient ensuite?'),
    visual: sequence([...seq, '?'], { blank: seq.length, cls: 'emoji-seq' }),
    options: opts.map((e) => ({ value: e, e })),
    answer: ans,
    hint: { text: L(`Find the part that repeats: ${unit.join(' ')}. Say it out loud and keep going.`, `Trouve la partie qui se répète : ${unit.join(' ')}. Dis-la à voix haute et continue.`) },
  });
}

function coreQ() {
  const core = pick(CORES);
  const pics = sample(PICS, new Set(core).size);
  const unit = fill(core, pics);
  const seq = Array.from({ length: unit.length * 3 }, (_, i) => unit[i % unit.length]);
  // wrong cores: a shorter piece, a longer piece, a shifted piece
  const cand = [
    unit.slice(0, unit.length - 1), [...unit, unit[0]], unit.slice(0, 2), [unit[0], unit[unit.length - 1]], [unit[0], unit[0]],
  ].map((u) => u.join(' ')).filter((s, i, arr) => s && s !== unit.join(' ') && arr.indexOf(s) === i);
  const opts = shuffle([unit.join(' '), ...sample(cand, 2)]);
  return wordQ({
    key: `pc-${core}-${pics.join('')}`, badge: pick(BADGES()),
    text: L('What is the core of this pattern (the part that repeats)?', 'Quel est le motif de cette suite (la partie qui se répète)?'),
    visual: sequence(seq, { cls: 'emoji-seq' }),
    options: opts,
    answer: unit.join(' '),
    hint: { text: L('Start at the beginning. Find the smallest group that keeps repeating, over and over.', 'Commence au début. Trouve le plus petit groupe qui se répète encore et encore.') },
  });
}

function sameStructureQ() {
  // ★ ● ● ★ ● ● has the same structure (ABB) as 🐶 🦴 🦴 🐶 🦴 🦴
  const core = pick(['AB', 'AAB', 'ABB', 'ABC', 'AABB']);
  const [p1, p2] = [sample(PICS, 3), sample(PICS, 3)];
  const show = (c, pics) => Array.from({ length: c.length * 2 }, (_, i) => pics[c.charCodeAt(i % c.length) - 65]).join(' ');
  const others = sample(['AB', 'AAB', 'ABB', 'ABC', 'AABB', 'ABAC'].filter((c) => c !== core), 2);
  const opts = shuffle([core, ...others]);
  return wordQ({
    key: `ps-${core}-${p1.join('')}-${opts.join('')}`, badge: L('🔤 Same pattern, new look!', '🔤 Même régularité, autre allure!'),
    text: L('Which one has the SAME pattern, just with different pictures?', 'Laquelle a la MÊME régularité, mais avec d’autres images?'),
    big: `<span style="font-size:1.6rem">${show(core, p1)}</span>`,
    options: opts.map((c) => ({ value: c, label: show(c, p2) })),
    answer: core,
    hint: { text: L(`Give each picture a letter. ${show(core, p1)} is ${[...core, ...core].join(' ')}. Find the one with the same letters.`, `Donne une lettre à chaque image. ${show(core, p1)}, c’est ${[...core, ...core].join(' ')}. Trouve celle qui a les mêmes lettres.`) },
    sayChoices: false,
  });
}

// ---------- growing and shrinking number patterns ----------
function numSeq(start, step, n) { return Array.from({ length: n }, (_, i) => start + step * i); }

function nextNumQ(steps, maxStart) {
  const step = pick(steps);
  const down = step < 0;
  const start = down ? rand(Math.abs(step) * 6, Math.abs(step) * 6 + maxStart) : rand(0, maxStart);
  const seq = numSeq(start, step, 5);
  const ans = seq[4];
  return numberQ({
    key: `pg-${start}-${step}`, badge: pick(BADGES()),
    text: down ? L('This pattern is shrinking. What number comes next?', 'Cette suite diminue. Quel nombre vient ensuite?') : L('This pattern is growing. What number comes next?', 'Cette suite augmente. Quel nombre vient ensuite?'),
    visual: sequence([...seq.slice(0, 4), '?'], { blank: 4 }),
    answer: ans, max: 1000, near: [1, -1, step, -step, 10, -10],
    hint: { text: L(`Find the jump between numbers: ${seq[0]} to ${seq[1]} is ${down ? 'minus' : 'plus'} ${Math.abs(step)}. Do it again.`, `Trouve le bond entre les nombres : de ${seq[0]} à ${seq[1]}, c’est ${down ? 'moins' : 'plus'} ${Math.abs(step)}. Refais-le.`) },
  });
}

function missingNumQ() {
  const step = pick([3, 4, 5, 10, 25, -2, -5, -10, -25]);
  const start = step < 0 ? rand(Math.abs(step) * 6, Math.abs(step) * 6 + 60) : rand(1, 80);
  const seq = numSeq(start, step, 6);
  const blank = rand(1, 4);
  return numberQ({
    key: `pm-${start}-${step}-${blank}`, badge: L('🐾 Missing paw print!', '🐾 L’empreinte manquante!'),
    text: L('A puppy stepped on the pattern! What number is missing?', 'Un chiot a marché sur la suite! Quel nombre manque?'),
    visual: sequence(seq, { blank }),
    answer: seq[blank], max: 1000, near: [1, -1, step, -step, 10, -10],
    hint: { text: L(`The pattern rule is ${step > 0 ? 'add' : 'subtract'} ${Math.abs(step)} each time.`, `La règle est ${step > 0 ? 'ajouter' : 'enlever'} ${Math.abs(step)} chaque fois.`) },
  });
}

function ruleQ() {
  const step = pick([2, 3, 4, 5, 10, -2, -3, -5, -10]);
  const start = step < 0 ? rand(40, 90) : rand(1, 30);
  const seq = numSeq(start, step, 5);
  const rule = (s, st) => (st > 0
    ? L(`Start at ${s}, add ${st} each time`, `Commence à ${s}, ajoute ${st} chaque fois`)
    : L(`Start at ${s}, subtract ${-st} each time`, `Commence à ${s}, enlève ${-st} chaque fois`));
  const wrong = [[start, step + (step > 0 ? 1 : -1)], [start, -step], [seq[1], step], [start, step * 2]]
    .filter(([s, st], i, arr) => st !== 0 && !(s === start && st === step) && arr.findIndex(([s2, t2]) => s2 === s && t2 === st) === i);
  const opts = shuffle([[start, step], ...sample(wrong, 2)]);
  return wordQ({
    key: `pr-${start}-${step}`, badge: L('📜 Find the rule!', '📜 Trouve la règle!'),
    text: L('What is the pattern rule?', 'Quelle est la règle de la suite?'),
    visual: sequence(seq),
    options: opts.map(([s, st]) => ({ value: `${s}/${st}`, label: rule(s, st) })),
    answer: `${start}/${step}`,
    hint: { text: L('A rule tells where to start and what to do each time. Look at the first number, then the jump.', 'Une règle dit où commencer et quoi faire chaque fois. Regarde le premier nombre, puis le bond.') },
  });
}

function tilesQ() {
  // Growing picture pattern: term n has a*n + b tiles.
  const a = rand(1, 3), b = rand(a === 1 ? 1 : 0, 2);
  const ask = pick([4, 5, 6]);
  const term = (n) => a * n + b;
  const pic = (n) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><span class="cg-tiles" style="display:grid;grid-template-columns:repeat(${Math.min(term(n), 6)},auto);gap:1px;font-size:1rem">${'🟧'.repeat(term(n))}</span><small>${L('Step', 'Étape')} ${n}</small></div>`;
  return numberQ({
    key: `pt-${a}-${b}-${ask}`, badge: L('🧱 Growing pattern!', '🧱 Une suite qui grandit!'),
    text: L(`${F} builds a puppy staircase. How many blocks will step ${ask} have?`, `${F} construit un escalier pour chiots. Combien de blocs l’étape ${ask} aura-t-elle?`),
    visual: card([1, 2, 3].map(pic).join('')),
    answer: term(ask), max: 50, near: [a, -a, 1, -1],
    hint: { text: L(`Count each step: ${term(1)}, ${term(2)}, ${term(3)}. Each step adds ${a}. Keep going to step ${ask}.`, `Compte chaque étape : ${term(1)}, ${term(2)}, ${term(3)}. Chaque étape ajoute ${a}. Continue jusqu’à l’étape ${ask}.`) },
  });
}

// ---------- equality: both sides balance ----------
function balanceQ(max) {
  const x = rand(2, max), y = rand(2, max);
  const total = x + y;
  const p = rand(1, total - 1);
  const kind = pick(['add', 'add', 'sub']);
  if (kind === 'sub') {
    const big = total + rand(2, 12);
    return numberQ({
      key: `pe-s-${x}-${y}-${big}`, badge: L('⚖️ Balance it!', '⚖️ Équilibre-la!'),
      text: L('Make both sides equal. What number goes in the box?', 'Rends les deux côtés égaux. Quel nombre va dans la case?'),
      big: `${x} + ${y} = ${big} − ${QBOX}`,
      say: L(`${x} plus ${y} equals ${big} minus what?`, `${x} plus ${y} égale ${big} moins combien?`),
      answer: big - total, max: 100, near: [1, -1, 2, -2, 10],
      hint: { text: L(`The left side is ${total}. What do you take away from ${big} to get ${total}?`, `Le côté gauche fait ${total}. Combien enlèves-tu de ${big} pour obtenir ${total}?`) },
    });
  }
  return numberQ({
    key: `pe-a-${x}-${y}-${p}`, badge: L('⚖️ Balance it!', '⚖️ Équilibre-la!'),
    text: L('Make both sides equal. What number goes in the box?', 'Rends les deux côtés égaux. Quel nombre va dans la case?'),
    big: `${x} + ${y} = ${p} + ${QBOX}`,
    say: L(`${x} plus ${y} equals ${p} plus what?`, `${x} plus ${y} égale ${p} plus combien?`),
    answer: total - p, max: 100, near: [1, -1, 2, -2, 10],
    hint: { text: L(`The left side is ${x} + ${y} = ${total}. ${p} plus what makes ${total}?`, `Le côté gauche fait ${x} + ${y} = ${total}. ${p} plus combien fait ${total}?`) },
  });
}

function trueFalseQ() {
  const a = rand(3, 20), b = rand(3, 20);
  const t = a + b;
  const yes = Math.random() < 0.5;
  const c = rand(2, t - 2);
  const d = yes ? t - c : t - c + pick([1, -1, 2, 10]);
  if (d <= 0 || c === a) return trueFalseQ();
  return wordQ({
    key: `pf-${a}-${b}-${c}-${d}`, badge: L('⚖️ True or false?', '⚖️ Vrai ou faux?'),
    text: L('Is this equation true? Are both sides equal?', 'Cette équation est-elle vraie? Les deux côtés sont-ils égaux?'),
    big: `${a} + ${b} = ${c} + ${d}`,
    say: L(`Is ${a} plus ${b} equal to ${c} plus ${d}?`, `Est-ce que ${a} plus ${b} égale ${c} plus ${d}?`),
    options: [{ value: 'yes', label: L('True', 'Vrai') }, { value: 'no', label: L('False', 'Faux') }],
    answer: yes ? 'yes' : 'no',
    hint: { text: L(`Work out each side: ${a} + ${b} = ${t}, and ${c} + ${d} = ${c + d}.`, `Calcule chaque côté : ${a} + ${b} = ${t}, et ${c} + ${d} = ${c + d}.`) },
  });
}

// ---------- coding: the puppy 🐶 walks to the bone 🦴 ----------
function reachQ(n, len) {
  for (let t = 0; t < 40; t++) {
    const w = walk(n, len);
    const wrong = [];
    for (const m of mutations(w.prog, w.start, n)) {
      if (!same(run(w.start, m, n), w.end) && !wrong.some((x) => arrows(x) === arrows(m))) wrong.push(m);
      if (wrong.length === 2) break;
    }
    if (wrong.length < 2) continue;
    const opts = shuffle([w.prog, ...wrong]);
    return {
      ...wordQ({
        key: `cr-${n}-${cellKey(w.start)}-${arrows(w.prog)}`, badge: pick(CODE_BADGES()),
        text: L('Which code gets the puppy 🐶 to the bone 🦴?', 'Quel code amène le chiot 🐶 jusqu’à l’os 🦴?'),
        visual: card(grid(n, { [cellKey(w.start)]: '🐶', [cellKey(w.end)]: '🦴' })),
        options: opts.map((p) => ({ value: arrows(p), label: arrows(p), say: words(p) })),
        answer: arrows(w.prog),
        hint: { text: L('Put your finger on the puppy. Follow each arrow one square at a time.', 'Mets ton doigt sur le chiot. Suis chaque flèche, une case à la fois.') },
      }),
      sayChoices: false,
    };
  }
  return nextQ(CORES);
}

function loopTraceQ(n, minBody = 1) {
  for (let t = 0; t < 80; t++) {
    const body = sample(KEYS, rand(minBody, 2));
    if (body.length === 2 && DIR[body[0]].opp === body[1]) continue;
    const times = rand(2, 4);
    const flat = Array.from({ length: times }, () => body).flat();
    const start = [rand(0, n - 1), rand(0, n - 1)];
    const end = run(start, flat, n);
    if (!end || same(end, start)) continue;
    const { marks, answer } = letterOptions(n, start, end, flat);
    marks[cellKey(start)] = '🐶';
    const loop = `🔁 ${times}× ( ${arrows(body)} )`;
    return {
      ...wordQ({
        key: `cl-${n}-${cellKey(start)}-${times}-${arrows(body)}`, badge: L('🔁 Loop it!', '🔁 Une boucle!'),
        text: L('The puppy 🐶 runs this loop. Which letter does it reach?', 'Le chiot 🐶 suit cette boucle. Quelle lettre atteint-il?'),
        big: loop,
        say: L(`Repeat ${times} times: ${words(body)}. Which letter does the puppy reach?`, `Répète ${times} fois : ${words(body)}. Quelle lettre le chiot atteint-il?`),
        visual: card(grid(n, marks)),
        options: ['A', 'B', 'C'],
        answer,
        hint: { text: L(`A loop repeats the code inside it. Written out: ${arrows(flat)}.`, `Une boucle répète le code qu’elle contient. En entier : ${arrows(flat)}.`) },
      }),
      sayChoices: false,
    };
  }
  return reachQ(n, 3);
}

function shortenQ() {
  // Which loop is the same as this long code?
  let body;
  do body = sample(KEYS, rand(2, 3)); while (body.some((k, i) => i > 0 && DIR[body[i - 1]].opp === k));
  const times = rand(2, 4);
  const flat = Array.from({ length: times }, () => body).flat();
  const loop = (tm, b) => `🔁 ${tm}× ( ${arrows(b)} )`;
  const wrong = [
    [times + 1, body], [times - 1 || times + 2, body], [times, [...body].reverse()],
    [times, body.map((k) => DIR[k].opp)], [times, [...body, body[0]]],
  ].filter(([tm, b]) => !(tm === times && arrows(b) === arrows(body)) && arrows(Array.from({ length: tm }, () => b).flat()) !== arrows(flat))
    .filter(([tm, b], i, arr) => arr.findIndex(([t2, b2]) => t2 === tm && arrows(b2) === arrows(b)) === i);
  const opts = shuffle([[times, body], ...sample(wrong, 2)]);
  const steps = flat.map((k) => `<span class="step">${DIR[k].e}</span>`).join('');
  return {
    ...wordQ({
      key: `cs-${times}-${arrows(body)}`, badge: L('✂️ Make it shorter!', '✂️ Raccourcis-le!'),
      text: L(`${M} wrote this long code. Which loop does exactly the same thing?`, `${M} a écrit ce long code. Quelle boucle fait exactement la même chose?`),
      big: `<span class="steps">${steps}</span>`,
      say: L(`${M} wrote: ${words(flat)}. Which loop does the same thing?`, `${M} a écrit : ${words(flat)}. Quelle boucle fait la même chose?`),
      options: opts.map(([tm, b]) => ({ value: `${tm}${arrows(b)}`, label: loop(tm, b), say: L(`Repeat ${tm} times: ${words(b)}`, `Répète ${tm} fois : ${words(b)}`) })),
      answer: `${times}${arrows(body)}`,
      hint: { text: L(`Find the group of arrows that repeats: ${arrows(body)}. Count how many times it repeats.`, `Trouve le groupe de flèches qui se répète : ${arrows(body)}. Compte combien de fois il se répète.`) },
    }),
    sayChoices: true,
  };
}

function debugQ(n, len) {
  for (let t = 0; t < 80; t++) {
    const w = walk(n, len);
    const k = rand(0, len - 1);
    const bug = w.prog.map((x, j) => (j === k ? DIR[x].opp : x));
    if (!run(w.start, bug, n)) continue;
    const fixes = [];
    bug.forEach((x, j) => KEYS.filter((d) => d !== x).forEach((d) => {
      const p = bug.map((y, i) => (i === j ? d : y));
      fixes.push({ j, d, ok: same(run(w.start, p, n), w.end) });
    }));
    const good = fixes.filter((f) => f.ok);
    if (good.length !== 1) continue;
    const bad = sample(fixes.filter((f) => !f.ok && run(w.start, bug.map((y, i) => (i === f.j ? f.d : y)), n)), 2);
    if (bad.length < 2) continue;
    const label = (f) => L(`Change step ${f.j + 1} to ${DIR[f.d].e}`, `Change l’étape ${f.j + 1} pour ${DIR[f.d].e}`);
    const say = (f) => L(`Change step ${f.j + 1} to ${L(...DIR[f.d].w)}`, `Change l’étape ${f.j + 1} pour ${L(...DIR[f.d].w)}`);
    const steps = bug.map((x, i) => `<span class="step"><small>${i + 1}</small>${DIR[x].e}</span>`).join('');
    return {
      ...wordQ({
        key: `cd-${n}-${cellKey(w.start)}-${arrows(bug)}-${cellKey(w.end)}`, badge: L('🐞 Debug it!', '🐞 Débogue-le!'),
        text: L('This code should take the puppy 🐶 to the bone 🦴, but it has a bug. Which change fixes it?', 'Ce code devrait amener le chiot 🐶 jusqu’à l’os 🦴, mais il a une erreur. Quel changement la corrige?'),
        big: `<span class="steps">${steps}</span>`,
        say: L(`The code is: ${words(bug)}. It has a bug. Which change fixes it?`, `Le code est : ${words(bug)}. Il a une erreur. Quel changement la corrige?`),
        visual: card(grid(n, { [cellKey(w.start)]: '🐶', [cellKey(w.end)]: '🦴' })),
        options: shuffle([good[0], ...bad]).map((f) => ({ value: `${f.j}${f.d}`, label: label(f), say: say(f) })),
        answer: `${good[0].j}${good[0].d}`,
        hint: { text: L('Follow the code on the grid. Find the step where the puppy goes the wrong way.', 'Suis le code sur la grille. Trouve l’étape où le chiot va dans la mauvaise direction.') },
      }),
      sayChoices: true,
    };
  }
  return reachQ(n, len);
}

export default {
  id: 'patterns',
  emoji: '🐶',
  theme: 'robot',
  color: '#455a9e',
  get title() { return L('Puppy Parade', 'Le défilé des chiots'); },
  get skill() { return L('Patterns & coding', 'Régularités et programmation'); },
  get blurb() { return L('Patterns, balancing equations and coding with loops!', 'Des régularités, des équations à équilibrer et du code avec des boucles!'); },
  get intro() {
    return L(`${F} is training puppies for the big parade! Spot the patterns, balance the treats and write code to lead the puppy to its bone.`,
      `${F} entraîne des chiots pour le grand défilé! Trouve les régularités, équilibre les gâteries et écris du code pour mener le chiot à son os.`);
  },
  get levels() {
    return {
      mild: { kid: L('What comes next?', 'Qu’est-ce qui vient ensuite?'), parent: 'Repeating patterns (AB, AAB, ABC…): next item and the core; growing patterns by 2, 5, 10; choose the code that reaches the goal.' },
      medium: { kid: L('Rules, balance and loops', 'Règles, équilibre et boucles'), parent: 'Growing and shrinking patterns with a missing number; pattern rules; growing tile patterns; equality (8 + 7 = 5 + ?); tracing code with a repeat loop.' },
      spicy: { kid: L('Debug and shorten code', 'Débogue et raccourcis du code'), parent: 'Same pattern with new pictures; jumps of 25; true/false equations and balancing with subtraction; rewriting long code as a loop; finding and fixing a bug.' },
    };
  },
  get praise() { return L(['Good puppy, good coder! 🐶', 'Pattern pro! 🧩', 'Woof! You got it! 🐾', 'Bug squashed! 🐞'], ['Bon chiot, bonne programmeuse! 🐶', 'Pro des régularités! 🧩', 'Wouf! Bravo! 🐾', 'Erreur réglée! 🐞']); },
  get doneTitles() { return L(['Parade complete! 🎺', 'Code champion! 💻'], ['Défilé terminé! 🎺', 'Championne du code! 💻']); },
  makeQuestion(level) {
    if (level === 'mild') {
      return pick([
        () => nextQ(['AB', 'AAB', 'ABB', 'ABC']),
        () => nextQ(['AB', 'AAB', 'ABB', 'ABC']),
        () => coreQ(),
        () => nextNumQ([2, 5, 10, 3], 40),
        () => reachQ(5, rand(3, 4)),
      ])();
    }
    if (level === 'medium') {
      return pick([
        () => missingNumQ(),
        () => ruleQ(),
        () => tilesQ(),
        () => balanceQ(15),
        () => loopTraceQ(5),
        () => nextQ(CORES),
        () => nextNumQ([4, -2, -5, -10, 25], 100),
      ])();
    }
    return pick([
      () => sameStructureQ(),
      () => trueFalseQ(),
      () => balanceQ(30),
      () => shortenQ(),
      () => debugQ(5, rand(4, 5)),
      () => loopTraceQ(5, 2),
      () => missingNumQ(),
    ])();
  },
};
