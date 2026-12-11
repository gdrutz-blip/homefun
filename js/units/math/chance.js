// GRADE 2 — PROBABILITY: Mia's Fun Fair 🎡 / La fête foraine de Mia
// Chance words: impossible / possible / certain, then likely / unlikely,
// then comparing chances and choosing the bag or spinner that makes something happen.
import { rand, pick, sample, shuffle } from '../../util.js';
import { wordQ, visualQ } from '../common.js';
import { card } from '../../visuals.js';
import { FAMILY } from '../../config.js';
import { L, cap } from '../../i18n.js';

const { kid: M, bigSister: F, baby: G } = FAMILY;

// Colours: fr is the feminine form (une bille bleue, une partie verte), m the colour's own name (le bleu).
const COL = {
  red: { e: '🔴', en: 'red', fr: 'rouge', m: 'rouge', hex: '#e53935' },
  blue: { e: '🔵', en: 'blue', fr: 'bleue', m: 'bleu', hex: '#1e88e5' },
  yellow: { e: '🟡', en: 'yellow', fr: 'jaune', m: 'jaune', hex: '#fdd835' },
  green: { e: '🟢', en: 'green', fr: 'verte', m: 'vert', hex: '#43a047' },
  purple: { e: '🟣', en: 'purple', fr: 'violette', m: 'violet', hex: '#8e24aa' },
};
const KEYS = Object.keys(COL);
const cn = (k) => L(COL[k].en, COL[k].fr);
const cLabel = (k) => `${COL[k].e} ${cap(L(COL[k].en, COL[k].m))}`;

const WORDS = () => ({
  impossible: L('Impossible', 'Impossible'),
  possible: L('Possible', 'Possible'),
  certain: L('Certain', 'Certain'),
  likely: L('Likely', 'Probable'),
  unlikely: L('Unlikely', 'Peu probable'),
  equal: L('Equally likely', 'Aussi probable'),
});
const BADGES = () => L(
  ['🎡 Fun fair!', '🎪 Step right up!', '🎯 Try your luck!', '🎠 Carousel time!'],
  ['🎡 Fête foraine!', '🎪 Approchez!', '🎯 Tente ta chance!', '🎠 Tour de manège!'],
);
const HINT3 = () => L('Certain means it will happen for sure. Impossible means it can never happen. Possible means it might happen.',
  'Certain veut dire que ça va arriver à coup sûr. Impossible veut dire que ça ne peut jamais arriver. Possible veut dire que ça peut arriver.');
const HINT_LIKELY = () => L('Likely means it will probably happen. Unlikely means it probably won’t, but it could.',
  'Probable veut dire que ça va sûrement arriver. Peu probable veut dire que ça n’arrivera sûrement pas, mais ça se pourrait.');

const bag = (counts) => {
  const items = shuffle(Object.entries(counts).flatMap(([k, n]) => Array(n).fill(COL[k].e)));
  return card(`<div class="marbles">${items.join(' ')}</div>`);
};
const bagKey = (counts) => Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `${k[0]}${n}`).sort().join('');

/** Spinner with equal sections. `secs` is a list of colour keys, one per section. */
function spinner(secs, size = 150) {
  const n = secs.length, r = 46, cx = 50, cy = 50;
  let paths = '';
  secs.forEach((k, i) => {
    const a0 = (2 * Math.PI * i) / n - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / n - Math.PI / 2;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    paths += `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${COL[k].hex}" stroke="#fff" stroke-width="2"/>`;
  });
  const arrow = '<polygon points="50,14 46,52 54,52" fill="#333"/><circle cx="50" cy="50" r="5" fill="#333"/>';
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="spinner"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#333" stroke-width="2"/>${paths}${arrow}</svg>`;
}
const spinKey = (secs) => secs.join('').replace(/(red|blue|yellow|green|purple)/g, (m) => m[0]);

// ---------- everyday events ----------
// [en, fr, answer]  answers: impossible / possible / certain (mild) and likely / unlikely (medium)
const EVENTS3 = () => [
  [`A dog will drive ${M}'s school bus.`, `Un chien va conduire l’autobus scolaire de ${M}.`, 'impossible'],
  ['The sun will rise tomorrow morning.', 'Le soleil va se lever demain matin.', 'certain'],
  [`${M} will have pizza for supper this week.`, `${M} va manger de la pizza pour souper cette semaine.`, 'possible'],
  ['A cat will fly to the moon.', 'Un chat va s’envoler vers la Lune.', 'impossible'],
  [`${G} will grow up to be older than she is today.`, `${G} va devenir plus vieille qu’aujourd’hui.`, 'certain'],
  ['It will rain this week.', 'Il va pleuvoir cette semaine.', 'possible'],
  [`${F} will be 100 years old tomorrow.`, `${F} va avoir 100 ans demain.`, 'impossible'],
  ['After Monday comes Tuesday.', 'Après lundi, c’est mardi.', 'certain'],
  [`${M} will lose a tooth this month.`, `${M} va perdre une dent ce mois-ci.`, 'possible'],
  ['A fish will climb a tree.', 'Un poisson va grimper dans un arbre.', 'impossible'],
  ['Ice will melt if you leave it in the sun.', 'La glace va fondre si on la laisse au soleil.', 'certain'],
  [`${M} will see a rainbow this summer.`, `${M} va voir un arc-en-ciel cet été.`, 'possible'],
  ['You will roll a 7 on a regular dice.', 'Tu vas obtenir 7 avec un dé ordinaire.', 'impossible'],
  ['A coin will land on heads or tails.', 'Une pièce va tomber sur pile ou face.', 'certain'],
  [`${F} will win the race at sports day.`, `${F} va gagner la course à la journée sportive.`, 'possible'],
  ['A baby will be born an adult.', 'Un bébé va naître adulte.', 'impossible'],
  ['There will be 7 days in next week.', 'La semaine prochaine aura 7 jours.', 'certain'],
  [`${M}'s teacher will read a story today.`, `L’enseignante de ${M} va lire une histoire aujourd’hui.`, 'possible'],
  ['A pig will talk on the phone.', 'Un cochon va parler au téléphone.', 'impossible'],
  ['A snowman will melt when it gets warm.', 'Un bonhomme de neige va fondre quand il fera chaud.', 'certain'],
  ['It will be windy at the cottage.', 'Il va venter au chalet.', 'possible'],
  ['You will roll a number from 1 to 6 on a dice.', 'Tu vas obtenir un nombre de 1 à 6 avec un dé.', 'certain'],
];
const EVENTS2 = () => [
  ['It will snow in Ontario in January.', 'Il va neiger en Ontario en janvier.', 'likely'],
  ['It will snow in Ontario in July.', 'Il va neiger en Ontario en juillet.', 'unlikely'],
  [`${M} will brush her teeth tonight.`, `${M} va se brosser les dents ce soir.`, 'likely'],
  [`${M} will see a bear at school.`, `${M} va voir un ours à l’école.`, 'unlikely'],
  [`${G} will drink milk today.`, `${G} va boire du lait aujourd’hui.`, 'likely'],
  ['A friend will bring a giraffe to class.', 'Un ami va apporter une girafe en classe.', 'unlikely'],
  ['It will be hot at the beach in summer.', 'Il va faire chaud à la plage en été.', 'likely'],
  [`${F} will find a dinosaur bone in the yard.`, `${F} va trouver un os de dinosaure dans la cour.`, 'unlikely'],
  ['The leaves will change colour in the fall.', 'Les feuilles vont changer de couleur à l’automne.', 'likely'],
  [`${M} will meet the Prime Minister today.`, `${M} va rencontrer le premier ministre aujourd’hui.`, 'unlikely'],
  ['There will be homework this week.', 'Il y aura des devoirs cette semaine.', 'likely'],
  ['You will find a toonie on the sidewalk.', 'Tu vas trouver un 2 $ sur le trottoir.', 'unlikely'],
  [`${M} will laugh today.`, `${M} va rire aujourd’hui.`, 'likely'],
  ['It will thunder on a sunny winter day.', 'Il va tonner lors d’une journée d’hiver ensoleillée.', 'unlikely'],
  ['You will see a car on the way to school.', 'Tu vas voir une voiture en allant à l’école.', 'likely'],
  [`${F} will get 10 sixes in a row on a dice.`, `${F} va obtenir 10 six de suite avec un dé.`, 'unlikely'],
  ['Someone in the class will wear blue today.', 'Quelqu’un dans la classe va porter du bleu aujourd’hui.', 'likely'],
  ['A moose will walk into the grocery store.', 'Un orignal va entrer dans l’épicerie.', 'unlikely'],
];

function eventQ(bank, keys, hint) {
  const [en, fr, ans] = pick(bank());
  const W = WORDS();
  return wordQ({
    key: `ev-${en.slice(0, 40)}`, badge: pick(BADGES()),
    text: L('How likely is this?', 'Quelle est la chance que ça arrive?'),
    big: `<span style="font-size:1.25rem">${L(en, fr)}</span>`,
    say: L(`How likely is this? ${en}`, `Quelle est la chance que ça arrive? ${fr}`),
    options: keys.map((k) => ({ value: k, label: W[k] })),
    answer: ans,
    hint: { text: hint() },
  });
}

// ---------- marble bags ----------
function bag3Q() {
  const [a, b, c] = sample(KEYS, 3);
  const kind = pick(['certain', 'impossible', 'possible', 'possible']);
  let counts, ask;
  if (kind === 'certain') { counts = { [a]: rand(4, 8) }; ask = a; }
  else if (kind === 'impossible') { counts = { [a]: rand(2, 5), [b]: rand(2, 5) }; ask = c; }
  else { counts = { [a]: rand(2, 5), [b]: rand(1, 5) }; ask = pick([a, b]); }
  const W = WORDS();
  return wordQ({
    key: `b3-${bagKey(counts)}-${ask}`, badge: pick(BADGES()),
    text: L(`${M} picks one marble without looking. Picking a ${cn(ask)} marble is…`, `${M} pige une bille sans regarder. Piger une bille ${cn(ask)}, c’est…`),
    visual: bag(counts),
    options: ['impossible', 'possible', 'certain'].map((k) => ({ value: k, label: W[k] })),
    answer: kind,
    hint: { text: L(`Look for ${COL[ask].e} in the bag. All of them ${COL[ask].e}? Certain. None? Impossible. Some? Possible.`, `Cherche des ${COL[ask].e} dans le sac. Toutes ${COL[ask].e}? Certain. Aucune? Impossible. Quelques-unes? Possible.`) },
  });
}

function bagLikelyQ() {
  const [a, b] = sample(KEYS, 2);
  const big = rand(5, 9), small = rand(1, 2);
  const counts = { [a]: big, [b]: small };
  const ask = pick([a, b]);
  const ans = ask === a ? 'likely' : 'unlikely';
  const W = WORDS();
  return wordQ({
    key: `bl-${bagKey(counts)}-${ask}`, badge: pick(BADGES()),
    text: L(`${M} picks one marble without looking. Getting ${cn(ask)} is…`, `${M} pige une bille sans regarder. Obtenir une bille ${cn(ask)}, c’est…`),
    visual: bag(counts),
    options: shuffle(['likely', 'unlikely', pick(['impossible', 'certain'])]).map((k) => ({ value: k, label: W[k] })),
    answer: ans,
    hint: { text: L(`Count: ${big} are ${cn(a)} and ${small} ${small === 1 ? 'is' : 'are'} ${cn(b)}. Lots of them = likely. Only a few = unlikely.`, `Compte : ${big} sont ${cn(a)}s et ${small} ${small === 1 ? 'est' : 'sont'} ${cn(b)}${small === 1 ? '' : 's'}. Beaucoup = probable. Seulement quelques-unes = peu probable.`) },
  });
}

function mostLikelyQ({ least = false } = {}) {
  const ks = sample(KEYS, 3);
  const nums = shuffle(sample([1, 2, 3, 4, 5, 6, 7], 3));
  const counts = Object.fromEntries(ks.map((k, i) => [k, nums[i]]));
  const target = least ? ks[nums.indexOf(Math.min(...nums))] : ks[nums.indexOf(Math.max(...nums))];
  return wordQ({
    key: `ml-${least ? 'l' : 'm'}-${bagKey(counts)}`, badge: pick(BADGES()),
    text: least
      ? L(`Which colour is ${M} LEAST likely to pick?`, `Quelle couleur ${M} a-t-elle le MOINS de chances de piger?`)
      : L(`Which colour is ${M} MOST likely to pick?`, `Quelle couleur ${M} a-t-elle le PLUS de chances de piger?`),
    visual: bag(counts),
    options: ks.map((k) => ({ value: k, label: cLabel(k) })),
    answer: target,
    hint: { text: least ? L('The colour with the fewest marbles has the smallest chance.', 'La couleur qui a le moins de billes a le moins de chances.') : L('The colour with the most marbles has the biggest chance.', 'La couleur qui a le plus de billes a le plus de chances.') },
  });
}

// ---------- spinners ----------
function spinMostQ() {
  const n = pick([4, 6, 8]);
  const [a, b, c] = sample(KEYS, 3);
  const na = Math.floor(n / 2) + rand(0, 1), nb = rand(1, n - na - (n - na > 1 ? 1 : 0));
  const nc = n - na - nb;
  const secs = shuffle([...Array(na).fill(a), ...Array(nb).fill(b), ...Array(nc).fill(c)]);
  const counts = { [a]: na, [b]: nb, [c]: nc };
  const max = Math.max(na, nb, nc);
  if (Object.values(counts).filter((v) => v === max).length > 1) return spinMostQ();
  const shown = Object.keys(counts).filter((k) => counts[k] > 0);
  if (shown.length < 2) return spinMostQ();
  return wordQ({
    key: `sm-${spinKey(secs)}`, badge: L('🎡 Spin it!', '🎡 Fais tourner!'),
    text: L(`${M} spins the prize wheel. Where will the arrow most likely stop?`, `${M} fait tourner la roue des prix. Où la flèche va-t-elle le plus probablement s’arrêter?`),
    visual: card(spinner(secs)),
    options: shown.map((k) => ({ value: k, label: cLabel(k) })),
    answer: Object.keys(counts).find((k) => counts[k] === max),
    hint: { text: L('Count the parts of each colour. The colour with the most space has the best chance.', 'Compte les parties de chaque couleur. La couleur qui prend le plus de place a la meilleure chance.') },
  });
}

function spinWordQ() {
  const n = pick([4, 6, 8]);
  const [a, b, c] = sample(KEYS, 3);
  const kind = pick(['likely', 'unlikely', 'impossible', 'certain', 'equal']);
  let secs, ask;
  if (kind === 'certain') { secs = Array(n).fill(a); ask = a; }
  else if (kind === 'impossible') { secs = [...Array(n / 2).fill(a), ...Array(n / 2).fill(b)]; ask = c; }
  else if (kind === 'equal') { secs = [...Array(n / 2).fill(a), ...Array(n / 2).fill(b)]; ask = pick([a, b]); }
  else { const few = n === 4 ? 1 : rand(1, 2); secs = [...Array(n - few).fill(a), ...Array(few).fill(b)]; ask = kind === 'likely' ? a : b; }
  secs = shuffle(secs);
  const W = WORDS();
  const wrong = sample(['likely', 'unlikely', 'impossible', 'certain', 'equal'].filter((k) => k !== kind), 2);
  return wordQ({
    key: `sw-${spinKey(secs)}-${ask}`, badge: L('🎡 Spin it!', '🎡 Fais tourner!'),
    text: L(`${F} spins once. Landing on ${cn(ask)} is…`, `${F} fait tourner la roue une fois. Tomber sur la partie ${cn(ask)}, c’est…`),
    visual: card(spinner(secs)),
    options: shuffle([kind, ...wrong]).map((k) => ({ value: k, label: W[k] })),
    answer: kind,
    hint: { text: L('All the wheel? Certain. None of it? Impossible. Half? Equally likely. More than half? Likely. Just a little? Unlikely.', 'Toute la roue? Certain. Aucune partie? Impossible. La moitié? Aussi probable. Plus de la moitié? Probable. Juste un peu? Peu probable.') },
  });
}

function fairSpinnerQ() {
  const n = pick([4, 6]);
  const [a, b, c] = sample(KEYS, 3);
  const fair = Math.random() < 0.5;
  let secs;
  if (fair) secs = n === 4 ? [a, b, a, b] : pick([[a, b, c, a, b, c], [a, b, a, b, a, b]]);
  else secs = n === 4 ? shuffle([a, a, a, b]) : shuffle([a, a, a, b, b, c]);
  return wordQ({
    key: `sf-${spinKey(secs)}`, badge: L('⚖️ Is it fair?', '⚖️ Est-ce juste?'),
    text: L(`${M} and ${F} each pick a colour. Is this spinner fair, with every colour having the same chance?`, `${M} et ${F} choisissent chacune une couleur. Cette roue est-elle juste? Chaque couleur a-t-elle la même chance?`),
    visual: card(spinner(secs)),
    options: [{ value: 'yes', label: L('Yes, it’s fair', 'Oui, elle est juste') }, { value: 'no', label: L('No, it’s not fair', 'Non, elle n’est pas juste') }],
    answer: fair ? 'yes' : 'no',
    hint: { text: L('Count the parts of each colour. Fair means every colour has the same number of parts.', 'Compte les parties de chaque couleur. Juste veut dire que chaque couleur a le même nombre de parties.') },
  });
}

// ---------- choose the bag ----------
function pickBagQ() {
  const [a, b, c] = sample(KEYS, 3);
  const goal = pick(['certain', 'impossible', 'likely', 'unlikely']);
  const bags = {
    certain: { [a]: rand(4, 6) },
    impossible: { [b]: rand(2, 4), [c]: rand(2, 3) },
    likely: { [a]: rand(4, 6), [b]: 1 },
    unlikely: { [a]: 1, [c]: rand(4, 6) },
  };
  const others = sample(Object.keys(bags).filter((k) => k !== goal), 2);
  const opts = shuffle([goal, ...others]);
  const want = {
    certain: L(`${M} wants to be CERTAIN to pick ${cn(a)}. Which bag should she use?`, `${M} veut être CERTAINE de piger une bille ${cn(a)}. Quel sac devrait-elle prendre?`),
    impossible: L(`${M} wants it to be IMPOSSIBLE to pick ${cn(a)}. Which bag should she use?`, `${M} veut qu’il soit IMPOSSIBLE de piger une bille ${cn(a)}. Quel sac devrait-elle prendre?`),
    likely: L(`${M} wants it to be LIKELY, but not certain, to pick ${cn(a)}. Which bag?`, `${M} veut qu’il soit PROBABLE, mais pas certain, de piger une bille ${cn(a)}. Quel sac?`),
    unlikely: L(`${M} wants ${cn(a)} to be UNLIKELY, but still possible. Which bag?`, `${M} veut que la bille ${cn(a)} soit PEU PROBABLE, mais encore possible. Quel sac?`),
  }[goal];
  return visualQ({
    key: `pb-${goal}-${a}-${opts.join('')}`, badge: L('🛍️ Pick a bag!', '🛍️ Choisis un sac!'),
    text: want,
    options: opts.map((k) => ({ value: k, html: `<div class="marbles" style="font-size:1.4rem;max-width:120px;padding:6px">${shuffle(Object.entries(bags[k]).flatMap(([col, n]) => Array(n).fill(COL[col].e))).join(' ')}</div>` })),
    answer: goal,
    hint: { text: L(`Look for ${COL[a].e} in each bag. Only ${COL[a].e}? Certain. No ${COL[a].e}? Impossible. Mostly ${COL[a].e}? Likely. Just one ${COL[a].e}? Unlikely.`, `Cherche des ${COL[a].e} dans chaque sac. Seulement des ${COL[a].e}? Certain. Aucune ${COL[a].e}? Impossible. Surtout des ${COL[a].e}? Probable. Une seule ${COL[a].e}? Peu probable.`) },
  });
}

function compareQ() {
  // Is red more likely, less likely, or equally likely as blue?
  const [a, b] = sample(KEYS, 2);
  const na = rand(1, 6), nb = rand(1, 6);
  const counts = { [a]: na, [b]: nb };
  const ans = na > nb ? 'more' : na < nb ? 'less' : 'same';
  const opts = [
    { value: 'more', label: L(`More likely than ${cn(b)}`, `Plus probable qu’une bille ${cn(b)}`) },
    { value: 'less', label: L(`Less likely than ${cn(b)}`, `Moins probable qu’une bille ${cn(b)}`) },
    { value: 'same', label: L('Equally likely', 'Aussi probable') },
  ];
  return wordQ({
    key: `cp-${bagKey(counts)}-${a}`, badge: pick(BADGES()),
    text: L(`Picking ${cn(a)} is…`, `Piger une bille ${cn(a)}, c’est…`),
    visual: bag(counts),
    options: opts,
    answer: ans,
    hint: { text: L(`Count each colour: ${na} ${cn(a)} and ${nb} ${cn(b)}. More marbles = more likely.`, `Compte chaque couleur : ${na} ${cn(a)}${na > 1 ? 's' : ''} et ${nb} ${cn(b)}${nb > 1 ? 's' : ''}. Plus de billes = plus probable.`) },
  });
}

export default {
  id: 'chance',
  emoji: '🎡',
  theme: 'party',
  color: '#e91e63',
  get title() { return L('Mia’s Fun Fair', 'La fête foraine de Mia'); },
  get skill() { return L('Probability', 'La probabilité'); },
  get blurb() { return L('Spin wheels and pick marbles. How likely is it?', 'Fais tourner des roues et pige des billes. Quelle est la chance?'); },
  get intro() {
    return L(`${M} is at the fun fair with ${F} and ${G}! Spin the prize wheels and pick from the marble bags. Is it impossible, possible or certain?`,
      `${M} est à la fête foraine avec ${F} et ${G}! Fais tourner les roues des prix et pige dans les sacs de billes. Est-ce impossible, possible ou certain?`);
  },
  get levels() {
    return {
      mild: { kid: L('Impossible, possible, certain', 'Impossible, possible, certain'), parent: 'Everyday events and marble bags: impossible, possible or certain.' },
      medium: { kid: L('Likely or unlikely?', 'Probable ou peu probable?'), parent: 'Likely and unlikely events; marble bags and spinners; which colour is most likely.' },
      spicy: { kid: L('Pick the best bag', 'Choisis le meilleur sac'), parent: 'Equally likely, more/less likely, least likely, fair spinners, choosing the bag that makes an outcome certain/impossible/likely/unlikely.' },
    };
  },
  get praise() { return L(['You win a prize! 🎁', 'Lucky you! 🍀', 'Ding ding ding! 🔔', 'Great thinking! 🎡'], ['Tu gagnes un prix! 🎁', 'Quelle chance! 🍀', 'Ding ding ding! 🔔', 'Bien pensé! 🎡']); },
  get doneTitles() { return L(['Fun fair champion! 🎡', 'Chance expert! 🎯'], ['Championne de la fête! 🎡', 'Experte des chances! 🎯']); },
  makeQuestion(level) {
    if (level === 'mild') {
      return pick([
        () => eventQ(EVENTS3, ['impossible', 'possible', 'certain'], HINT3),
        () => eventQ(EVENTS3, ['impossible', 'possible', 'certain'], HINT3),
        () => bag3Q(),
        () => bag3Q(),
      ])();
    }
    if (level === 'medium') {
      return pick([
        () => eventQ(EVENTS2, ['likely', 'unlikely'], HINT_LIKELY),
        () => eventQ(EVENTS2, ['likely', 'unlikely'], HINT_LIKELY),
        () => bagLikelyQ(),
        () => mostLikelyQ(),
        () => spinMostQ(),
      ])();
    }
    return pick([
      () => spinWordQ(),
      () => compareQ(),
      () => mostLikelyQ({ least: true }),
      () => fairSpinnerQ(),
      () => pickBagQ(),
      () => pickBagQ(),
    ])();
  },
};
