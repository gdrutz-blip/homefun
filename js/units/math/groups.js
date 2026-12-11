// GRADE 2 — EQUAL GROUPS & SHARING: Mia's Bake Sale 🧁 / La vente de pâtisseries de Mia
// Early multiplication (equal groups, repeated addition, arrays) and early division
// (sharing equally, making groups). No × or ÷ symbols yet: Grade 2 uses "groups of".
import { rand, pick, sample, shuffle } from '../../util.js';
import { numberQ, wordQ } from '../common.js';
import { card, emojiGroup } from '../../visuals.js';
import { equalGroups, array } from '../../visuals3.js';
import { FAMILY } from '../../config.js';
import { L } from '../../i18n.js';

const { kid: M, bigSister: F, baby: G } = FAMILY;

// [emoji, English plural, French plural]
const TREATS = [
  ['🧁', 'cupcakes', 'petits gâteaux'], ['🍪', 'cookies', 'biscuits'], ['🍩', 'donuts', 'beignes'],
  ['🍓', 'strawberries', 'fraises'], ['🥨', 'pretzels', 'bretzels'], ['🍬', 'candies', 'bonbons'],
  ['🧇', 'waffles', 'gaufres'], ['🍎', 'apples', 'pommes'],
];
// [emoji, English plural, French plural, French "each" phrase, English singular, French "each one"]
const BOXES = [
  ['📦', 'boxes', 'boîtes', 'chaque boîte', 'box', 'Chacune'], ['🍽️', 'plates', 'assiettes', 'chaque assiette', 'plate', 'Chacune'],
  ['🛍️', 'bags', 'sacs', 'chaque sac', 'bag', 'Chacun'], ['🧺', 'baskets', 'paniers', 'chaque panier', 'basket', 'Chacun'],
];
const BADGES = () => L(
  ['🧁 Bake sale!', '🍪 Fresh from the oven!', '📦 Box them up!', '🎀 Treats for sale!'],
  ['🧁 Vente de pâtisseries!', '🍪 Tout juste sorti du four!', '📦 On emballe!', '🎀 Gâteries à vendre!'],
);
const plus = (b, a) => Array.from({ length: a }, () => b).join(' + ');
const skip = (b, a) => Array.from({ length: a }, (_, i) => b * (i + 1)).join(', ');

/** Groups that may not all be the same size (for "are these equal?"). */
function groupsPic(counts, e, container) {
  return `<div class="eqgroups">${counts.map((n) => `<div class="eqg"><span class="eqg-c">${container}</span><div class="eqg-items" style="--cols:${Math.min(n, 4)}">${`<span>${e}</span>`.repeat(n)}</div></div>`).join('')}</div>`;
}

// ---------- multiplication: equal groups ----------
function totalQ(a, b, { pic = true } = {}) {
  const t = pick(TREATS), x = pick(BOXES);
  const text = L(`${M} puts ${b} ${t[1]} in each of ${a} ${x[1]}. How many ${t[1]} in all?`,
    `${M} met ${b} ${t[2]} dans ${x[3]}. Il y a ${a} ${x[2]}. Combien de ${t[2]} en tout?`);
  return numberQ({
    key: `gt-${a}-${b}-${pic ? 1 : 0}`, badge: pick(BADGES()), text,
    visual: pic ? equalGroups(a, b, t[0], { container: x[0] }) : card(`<span class="big-emoji">${x[0]}</span>`),
    answer: a * b, max: 100, near: [b, -b, 1, -1, a, -a],
    hint: {
      text: L(`${a} groups of ${b}. Add ${b} again and again: ${plus(b, a)}. Or skip count by ${b}s: ${skip(b, a)}.`,
        `${a} groupes de ${b}. Additionne ${b} plusieurs fois : ${plus(b, a)}. Ou compte par bonds de ${b} : ${skip(b, a)}.`),
      visual: equalGroups(a, b, t[0], { container: x[0] }),
    },
  });
}

function addSentenceQ(a, b) {
  const t = pick(TREATS), x = pick(BOXES);
  const right = plus(b, a);
  const wrong = [plus(b, a + 1), `${a} + ${b}`, plus(a, b), plus(b, a - 1 || 2), plus(b + 1, a)]
    .filter((s, i, arr) => s !== right && arr.indexOf(s) === i);
  return wordQ({
    key: `gs-${a}-${b}`, badge: pick(BADGES()),
    text: L(`Which adding sentence matches ${M}'s ${x[1]} of ${t[1]}?`, `Quelle phrase d’addition va avec les ${x[2]} de ${t[2]} de ${M}?`),
    visual: equalGroups(a, b, t[0], { container: x[0] }),
    options: shuffle([right, ...sample(wrong, 2)]),
    answer: right,
    hint: { text: L(`There are ${a} ${x[1]}. Each one has ${b}. Add ${b} one time for each: ${right}.`, `Il y a ${a} ${x[2]}. ${x[5]} en a ${b}. Additionne ${b} une fois pour chacun : ${right}.`) },
  });
}

function groupsOfQ(a, b) {
  const t = pick(TREATS), x = pick(BOXES);
  const say = (g, n) => L(`${g} groups of ${n}`, `${g} groupes de ${n}`);
  const opts = [[a, b], [b, a], [a, a === b ? b + 1 : a], [a + 1, b]]
    .filter(([g, n], i, arr) => arr.findIndex(([g2, n2]) => g2 === g && n2 === n) === i).slice(0, 3);
  return wordQ({
    key: `gg-${a}-${b}`, badge: pick(BADGES()),
    text: L('What does this picture show?', 'Que montre cette image?'),
    visual: equalGroups(a, b, t[0], { container: x[0] }),
    options: shuffle(opts.map(([g, n]) => ({ value: `${g}x${n}`, label: say(g, n) }))),
    answer: `${a}x${b}`,
    hint: { text: L(`Count the ${x[1]} first: that's how many groups. Then count what is in one ${x[4]}.`, `Compte d’abord les ${x[2]} : c’est le nombre de groupes. Puis compte ce qu’il y a dans un seul.`) },
  });
}

function equalQ() {
  const t = pick(TREATS), x = pick(BOXES);
  const a = rand(3, 4), b = rand(2, 4);
  const yes = Math.random() < 0.5;
  const counts = Array(a).fill(b);
  if (!yes) counts[rand(0, a - 1)] = b + pick([1, -1]);
  return wordQ({
    key: `ge-${counts.join('')}-${t[0]}`, badge: pick(BADGES()),
    text: L(`${M} wants the same number of ${t[1]} in every one. Are these equal groups?`, `${M} veut le même nombre de ${t[2]} dans ${x[3]}. Est-ce que ce sont des groupes égaux?`),
    visual: groupsPic(counts, t[0], x[0]),
    options: [{ value: 'yes', label: L('Yes, all the same', 'Oui, tous pareils') }, { value: 'no', label: L('No, not equal', 'Non, pas égaux') }],
    answer: yes ? 'yes' : 'no',
    hint: { text: L('Count each group. Equal groups all have the same number.', 'Compte chaque groupe. Des groupes égaux ont tous le même nombre.') },
  });
}

function arrayQ(r, c) {
  const t = pick(TREATS);
  const text = L(`${F} lines up ${t[1]} on a tray: ${r} rows of ${c}. How many ${t[1]}?`,
    `${F} place des ${t[2]} sur un plateau : ${r} rangées de ${c}. Combien de ${t[2]}?`);
  return numberQ({
    key: `ga-${r}-${c}`, badge: L('🍰 Baking tray!', '🍰 La plaque à biscuits!'), text,
    visual: array(r, c, t[0]), answer: r * c, max: 100, near: [c, -c, r, -r, 1],
    hint: { text: L(`One row has ${c}. There are ${r} rows: ${plus(c, r)}.`, `Une rangée a ${c}. Il y a ${r} rangées : ${plus(c, r)}.`) },
  });
}

function sameTotalQ() {
  // 3 groups of 4 and 4 groups of 3 make the same amount
  const a = rand(2, 5), b = rand(2, 5);
  if (a === b) return sameTotalQ();
  const t = pick(TREATS);
  const say = (g, n) => L(`${g} groups of ${n}`, `${g} groupes de ${n}`);
  const wrong = [[a, b + 1], [a + 1, b], [b, a + 1], [b + 1, a + 1], [a - 1, b]]
    .filter(([g, n]) => g > 1 && g * n !== a * b)
    .filter(([g, n], i, arr) => arr.findIndex(([g2, n2]) => g2 === g && n2 === n) === i);
  const uniq = shuffle([[b, a], ...sample(wrong, 2)]);
  return wordQ({
    key: `gm-${a}-${b}`, badge: L('🔁 Switch it!', '🔁 On inverse!'),
    text: L(`${M} made ${a} groups of ${b} ${t[1]}. Which one makes the SAME number of ${t[1]}?`, `${M} a fait ${a} groupes de ${b} ${t[2]}. Lequel donne le MÊME nombre de ${t[2]}?`),
    visual: equalGroups(a, b, t[0]),
    options: uniq.map(([g, n]) => ({ value: `${g}x${n}`, label: say(g, n) })),
    answer: `${b}x${a}`,
    hint: { text: L(`${a} groups of ${b} is ${a * b}. Find the one that also makes ${a * b}.`, `${a} groupes de ${b}, ça fait ${a * b}. Trouve celui qui donne aussi ${a * b}.`), visual: equalGroups(b, a, t[0]) },
  });
}

// ---------- division: sharing equally and making groups ----------
function shareQ(total, n) {
  const t = pick(TREATS);
  const who = n === 2 ? L(`${F}`, `${F}`) : n === 3 ? L(`${F} and ${G}`, `${F} et ${G}`) : '';
  const text = n === 2
    ? L(`${M} shares ${total} ${t[1]} equally with ${who}. How many does each girl get?`, `${M} partage ${total} ${t[2]} également avec ${who}. Combien chaque fille en reçoit-elle?`)
    : n === 3
      ? L(`${M} shares ${total} ${t[1]} equally with ${who}. How many does each of the 3 girls get?`, `${M} partage ${total} ${t[2]} également avec ${who}. Combien chacune des 3 filles en reçoit-elle?`)
      : L(`${M} shares ${total} ${t[1]} equally on ${n} plates. How many go on each plate?`, `${M} partage ${total} ${t[2]} également sur ${n} assiettes. Combien en met-elle sur chaque assiette?`);
  return numberQ({
    key: `gd-${total}-${n}`, badge: L('🤝 Fair share!', '🤝 Partage juste!'), text,
    visual: card(`${emojiGroup(t[0], total)}<span class="op">→</span><span class="big-emoji" style="font-size:2rem">${'🍽️'.repeat(n)}</span>`),
    answer: total / n, max: 30, near: [1, -1, 2, -2, n],
    hint: {
      text: n <= 3
        ? L(`Deal them out one at a time, like cards: one for each girl, again and again, until none are left.`, `Distribue-les un à la fois, comme des cartes : un pour chaque fille, encore et encore, jusqu’à ce qu’il n’en reste plus.`)
        : L(`Deal them out one at a time, like cards: one on each plate, again and again, until none are left.`, `Distribue-les un à la fois, comme des cartes : un sur chaque assiette, encore et encore, jusqu’à ce qu’il n’en reste plus.`),
      visual: equalGroups(n, total / n, t[0], { container: n <= 3 ? '👧' : '🍽️' }),
    },
  });
}

function makeGroupsQ(total, per) {
  const t = pick(TREATS), x = pick(BOXES);
  const n = total / per;
  const text = L(`${M} has ${total} ${t[1]}. She puts ${per} in each of her ${x[1]}. How many ${x[1]} does she fill?`,
    `${M} a ${total} ${t[2]}. Elle en met ${per} dans ${x[3]}. Combien de ${x[2]} remplit-elle?`);
  return numberQ({
    key: `gb-${total}-${per}`, badge: pick(BADGES()), text,
    visual: card(emojiGroup(t[0], total)),
    answer: n, max: 30, near: [1, -1, 2, -2],
    hint: {
      text: L(`Circle groups of ${per} until all ${total} are used. Count the circles. Skip counting helps: ${skip(per, n)}.`, `Encercle des groupes de ${per} jusqu’à ce que les ${total} soient utilisés. Compte les cercles. Compter par bonds aide : ${skip(per, n)}.`),
      visual: equalGroups(n, per, t[0], { container: x[0] }),
    },
  });
}

function fairQ() {
  const total = pick([6, 8, 10, 12, 14, 16]);
  const t = pick(TREATS);
  const half = total / 2;
  const opts = [[half, half], [half + 1, half - 1], [half + 2, half - 2], [half - 1, half + 1]];
  const chosen = [opts[0], ...sample(opts.slice(1), 2)];
  const lab = ([a, b]) => L(`${M} ${a}, ${F} ${b}`, `${M} ${a}, ${F} ${b}`);
  return wordQ({
    key: `gf-${total}-${t[0]}`, badge: L('🤝 Fair share!', '🤝 Partage juste!'),
    text: L(`${M} and ${F} split ${total} ${t[1]}. Which way is a FAIR share?`, `${M} et ${F} se partagent ${total} ${t[2]}. Quelle façon est un partage JUSTE?`),
    visual: card(emojiGroup(t[0], total)),
    options: shuffle(chosen).map((p) => ({ value: p.join('-'), label: lab(p) })),
    answer: `${half}-${half}`,
    hint: { text: L('Fair means equal: both girls get the same number.', 'Juste veut dire égal : les deux filles en reçoivent le même nombre.') },
  });
}

function leftoverQ() {
  // Can it be shared equally, with none left over?
  const n = pick([2, 3]);
  const total = rand(5, 12);
  const ok = total % n === 0;
  const t = pick(TREATS);
  const kids = n === 2 ? L(`${M} and ${F}`, `${M} et ${F}`) : L(`${M}, ${F} and ${G}`, `${M}, ${F} et ${G}`);
  return wordQ({
    key: `gl-${total}-${n}-${t[0]}`, badge: L('🤔 Think about it!', '🤔 Réfléchis!'),
    text: L(`Can ${kids} share ${total} ${t[1]} equally, with none left over?`, `Est-ce que ${kids} peuvent se partager ${total} ${t[2]} également, sans qu’il en reste?`),
    visual: card(emojiGroup(t[0], total)),
    options: [{ value: 'yes', label: L('Yes', 'Oui') }, { value: 'no', label: L('No, some are left over', 'Non, il en reste') }],
    answer: ok ? 'yes' : 'no',
    hint: {
      text: ok ? L(`Deal them out: each one gets ${total / n} and none are left.`, `Distribue-les : chacun en reçoit ${total / n} et il n’en reste aucun.`)
        : L(`Deal them out: each one gets ${Math.floor(total / n)}, and ${total % n} ${total % n === 1 ? 'is' : 'are'} left over.`, `Distribue-les : chacun en reçoit ${Math.floor(total / n)}, et il en reste ${total % n}.`),
    },
  });
}

export default {
  id: 'groups',
  emoji: '🧁',
  theme: 'icecream',
  color: '#f0609e',
  get title() { return L('Mia’s Bake Sale', 'La vente de pâtisseries de Mia'); },
  get skill() { return L('Equal groups & sharing', 'Groupes égaux et partage'); },
  get blurb() { return L('Fill boxes with treats and share them fairly!', 'Remplis des boîtes de gâteries et partage-les également!'); },
  get intro() {
    return L(`${M} is running a bake sale with ${F}! Put the same number of treats in each box, and share them fairly.`,
      `${M} organise une vente de pâtisseries avec ${F}! Mets le même nombre de gâteries dans chaque boîte et partage-les également.`);
  },
  get levels() {
    return {
      mild: { kid: L('Count equal groups', 'Compte des groupes égaux'), parent: 'Equal groups with pictures (up to 4 groups of 5); are the groups equal?; sharing up to 10 between 2.' },
      medium: { kid: L('Add groups and share', 'Additionne des groupes et partage'), parent: 'Groups of 2, 5 and 10; matching repeated addition (3 + 3 + 3 + 3); "4 groups of 3"; sharing up to 20; how many boxes.' },
      spicy: { kid: L('Arrays and fair shares', 'Tableaux et partages justes'), parent: 'Arrays (rows of), switching the order (3 groups of 4 = 4 groups of 3), fair shares, left over or not, sharing up to 30 without every picture.' },
    };
  },
  get praise() { return L(['Sweet! 🧁', 'That’s a fair share! 🤝', 'Sold out! 🎀', 'Yum, you got it! 🍪'], ['Super! 🧁', 'C’est un partage juste! 🤝', 'Tout est vendu! 🎀', 'Miam, bravo! 🍪']); },
  get doneTitles() { return L(['Bake sale done! 🧁', 'Master baker! 🍪'], ['Vente terminée! 🧁', 'Grande pâtissière! 🍪']); },
  makeQuestion(level) {
    if (level === 'mild') {
      return pick([
        () => totalQ(rand(2, 4), rand(2, 5)),
        () => totalQ(rand(2, 4), rand(2, 5)),
        () => equalQ(),
        () => shareQ(pick([4, 6, 8, 10]), 2),
        () => addSentenceQ(rand(2, 3), rand(2, 4)),
      ])();
    }
    if (level === 'medium') {
      return pick([
        () => totalQ(rand(2, 5), pick([2, 5, 10])),
        () => totalQ(rand(3, 5), rand(3, 5)),
        () => addSentenceQ(rand(3, 5), rand(2, 5)),
        () => groupsOfQ(rand(2, 5), rand(2, 5)),
        () => { const n = rand(2, 4); return shareQ(n * rand(2, 5), n); },
        () => { const per = pick([2, 5, 10]); return makeGroupsQ(per * rand(2, per === 10 ? 2 : 4), per); },
      ])();
    }
    return pick([
      () => arrayQ(rand(2, 5), rand(3, 6)),
      () => sameTotalQ(),
      () => fairQ(),
      () => leftoverQ(),
      () => totalQ(rand(3, 5), pick([5, 10]), { pic: false }),
      () => { const n = rand(3, 5); return shareQ(n * rand(3, 6), n); },
      () => { const per = rand(2, 5); return makeGroupsQ(per * rand(3, 5), per); },
    ])();
  },
};
