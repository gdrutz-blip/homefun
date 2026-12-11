// SCIENCE — Properties of Liquids and Solids: Mia's Chocolate Kitchen 🍫 / La cuisine chocolatée de Mia
import { pick, sample, shuffle } from '../../util.js';
import { wordQ, emojiQ } from '../common.js';
import { card } from '../../visuals.js';
import { FAMILY } from '../../config.js';
import { L } from '../../i18n.js';

const { kid: M, bigSister: F } = FAMILY;

const SOLIDS = [
  { e: '🧊', n: ['an ice cube', 'un glaçon'] },
  { e: '🍫', n: ['a chocolate bar', 'une tablette de chocolat'] },
  { e: '🥄', n: ['a spoon', 'une cuillère'] },
  { e: '🪨', n: ['a rock', 'une roche'] },
  { e: '🧸', n: ['a teddy bear', 'un ourson en peluche'] },
  { e: '🍎', n: ['an apple', 'une pomme'] },
  { e: '🧈', n: ['a block of butter', 'un bloc de beurre'] },
  { e: '🥕', n: ['a carrot', 'une carotte'] },
  { e: '🍪', n: ['a cookie', 'un biscuit'] },
];
const LIQUIDS = [
  { e: '🥛', n: ['milk', 'du lait'] },
  { e: '💧', n: ['water', 'de l’eau'] },
  { e: '🧃', n: ['juice', 'du jus'] },
  { e: '🍯', n: ['honey', 'du miel'] },
  { e: '🍵', n: ['tea', 'du thé'] },
  { e: '🫗', n: ['syrup', 'du sirop'] },
];
const nm = (x) => L(...x.n);

const FLOATS = [
  { e: '🍎', n: ['an apple', 'une pomme'] }, { e: '🍃', n: ['a leaf', 'une feuille'] },
  { e: '🪵', n: ['a piece of wood', 'un morceau de bois'] }, { e: '🧽', n: ['a sponge', 'une éponge'] },
  { e: '🎈', n: ['a balloon', 'un ballon gonflé'] }, { e: '🪶', n: ['a feather', 'une plume'] },
  { e: '🦆', n: ['a rubber duck', 'un canard en caoutchouc'] }, { e: '🧊', n: ['an ice cube', 'un glaçon'] },
];
const SINKS = [
  { e: '🪨', n: ['a rock', 'une roche'] }, { e: '🪙', n: ['a coin', 'une pièce de monnaie'] },
  { e: '🔑', n: ['a key', 'une clé'] }, { e: '⚓', n: ['an anchor', 'une ancre'] },
  { e: '🥄', n: ['a metal spoon', 'une cuillère en métal'] }, { e: '🔩', n: ['a bolt', 'un boulon'] },
  { e: '🔨', n: ['a hammer', 'un marteau'] }, { e: '🔮', n: ['a glass marble', 'une bille de verre'] },
];
const DISSOLVES = [
  { e: '🧂', n: ['salt', 'le sel'] }, { e: '🍬', n: ['sugar', 'le sucre'] }, { e: '🍫', n: ['hot chocolate powder', 'la poudre de chocolat chaud'] },
  { e: '🍋', n: ['lemonade powder', 'la poudre de limonade'] },
];
const NO_DISSOLVE = [
  { e: '🏖️', n: ['sand', 'le sable'] }, { e: '🪨', n: ['pebbles', 'les cailloux'] }, { e: '🔮', n: ['marbles', 'les billes'] }, { e: '🥄', n: ['a spoon', 'une cuillère'] }, { e: '🍚', n: ['uncooked rice', 'le riz cru'] },
];

const BADGES = () => L(['🍫 Chocolate lab!', '👩‍🍳 Kitchen science!', '🧪 Experiment time!'], ['🍫 Labo chocolat!', '👩‍🍳 Science en cuisine!', '🧪 L’heure de l’expérience!']);
const SL = () => [{ value: 'solid', label: L('solid', 'solide') }, { value: 'liquid', label: L('liquid', 'liquide') }];

function solidOrLiquid() {
  const isSolid = Math.random() < 0.5;
  const it = pick(isSolid ? SOLIDS : LIQUIDS);
  return wordQ({
    key: `sl-${it.e}`, badge: pick(BADGES()),
    text: L(`Is ${nm(it)} a solid or a liquid?`, `Est-ce que ${nm(it)}, c'est un solide ou un liquide?`),
    visual: card(`<span class="big-emoji">${it.e}</span>`),
    options: SL(),
    answer: isSolid ? 'solid' : 'liquid',
    hint: {
      text: L('A solid keeps its own shape. A liquid flows and you can pour it.', 'Un solide garde sa forme. Un liquide coule et on peut le verser.'),
    },
  });
}

function pickOne() {
  const wantLiquid = Math.random() < 0.5;
  const target = pick(wantLiquid ? LIQUIDS : SOLIDS);
  const others = sample(wantLiquid ? SOLIDS : LIQUIDS, 3);
  return emojiQ({
    key: `pick-${wantLiquid}-${target.e}`, badge: pick(BADGES()),
    text: wantLiquid ? L('Tap the LIQUID.', 'Touche le LIQUIDE.') : L('Tap the SOLID.', 'Touche le SOLIDE.'),
    options: shuffle([target, ...others]).map((x) => ({ value: x.e, e: x.e, say: nm(x) })),
    answer: target.e,
    revealSay: nm(target),
    hint: { text: L('Which one could you pour into a cup?', 'Lequel pourrais-tu verser dans une tasse?') },
  });
}

const CHANGES = () => [
  { t: L(`${M} heats a chocolate bar in a pot. What happens?`, `${M} chauffe une tablette de chocolat dans une casserole. Que se passe-t-il?`), e: '🍫🔥', a: 'melt' },
  { t: L(`${F} puts juice in the freezer. What happens?`, `${F} met du jus au congélateur. Que se passe-t-il?`), e: '🧃❄️', a: 'freeze' },
  { t: L('An ice cream cone sits in the hot sun. What happens?', 'Un cornet de crème glacée reste au soleil. Que se passe-t-il?'), e: '🍦☀️', a: 'melt' },
  { t: L('Water goes into an ice cube tray in the freezer. What happens?', 'On met de l’eau dans un bac à glaçons au congélateur. Que se passe-t-il?'), e: '💧❄️', a: 'freeze' },
  { t: L('Butter is warmed in a frying pan. What happens?', 'Le beurre chauffe dans une poêle. Que se passe-t-il?'), e: '🧈🔥', a: 'melt' },
  { t: L('Melted chocolate goes into the fridge. What happens?', 'Le chocolat fondu va au réfrigérateur. Que se passe-t-il?'), e: '🍫❄️', a: 'freeze' },
  { t: L('The sun shines all day on a snowman. What happens?', 'Le soleil brille toute la journée sur un bonhomme de neige. Que se passe-t-il?'), e: '⛄☀️', a: 'melt' },
  { t: L('Cheese on a pizza bakes in a hot oven. What happens?', 'Le fromage d’une pizza cuit dans un four chaud. Que se passe-t-il?'), e: '🧀🔥', a: 'melt' },
  { t: L('A puddle sits outside on a freezing winter night. What happens?', 'Une flaque d’eau reste dehors par une nuit d’hiver glaciale. Que se passe-t-il?'), e: '💦❄️', a: 'freeze' },
  { t: L('A rock sits in the warm sun all afternoon. What happens?', 'Une roche reste au soleil tout l’après-midi. Que se passe-t-il?'), e: '🪨☀️', a: 'same' },
  { t: L('A candle burns for a while. What happens to the wax near the flame?', 'Une chandelle brûle un bon moment. Qu’arrive-t-il à la cire près de la flamme?'), e: '🕯️🔥', a: 'melt' },
];
const CHANGE_OPTS = () => [
  { value: 'melt', label: L('It melts into a liquid', 'Ça fond et devient liquide') },
  { value: 'freeze', label: L('It hardens into a solid', 'Ça durcit et devient solide') },
  { value: 'same', label: L('Nothing changes', 'Rien ne change') },
];

function heatCool() {
  const c = pick(CHANGES());
  return wordQ({
    key: `chg-${c.e}`, badge: L('🔥❄️ Hot or cold!', '🔥❄️ Chaud ou froid!'), text: c.t,
    visual: card(`<span class="big-emoji">${c.e}</span>`),
    options: CHANGE_OPTS(), answer: c.a,
    hint: { text: L('Heat can make some solids melt. Cold makes liquids freeze into solids. A rock needs much, much more heat than the sun to melt.', 'La chaleur peut faire fondre certains solides. Le froid fait geler les liquides. Une roche a besoin de bien plus de chaleur que le soleil pour fondre.') },
  });
}

const FACTS = () => [
  {
    t: L('Mia pours milk from a jug into a glass. What shape is the milk now?', 'Mia verse du lait d’un pichet dans un verre. Quelle forme a le lait maintenant?'),
    opts: [L('The shape of the glass', 'La forme du verre'), L('The shape of the jug', 'La forme du pichet'), L('A square', 'Un carré')], a: 0,
    hint: L('A liquid takes the shape of its container.', 'Un liquide prend la forme de son contenant.'),
  },
  {
    t: L('You put a block in a bowl. What shape is the block now?', 'Tu mets un bloc dans un bol. Quelle forme a le bloc maintenant?'),
    opts: [L('It keeps its own shape', 'Il garde sa forme'), L('The shape of the bowl', 'La forme du bol'), L('It becomes flat', 'Il devient plat')], a: 0,
    hint: L('A solid keeps its own shape wherever you put it.', 'Un solide garde sa forme partout.'),
  },
  {
    t: L('Which one can you POUR?', 'Lequel peut-on VERSER?'),
    opts: [L('Juice', 'Le jus'), L('A cookie', 'Un biscuit'), L('A spoon', 'Une cuillère')], a: 0,
    hint: L('Liquids flow, so you can pour them.', 'Les liquides coulent, alors on peut les verser.'),
  },
  {
    t: L('Honey and water: which one pours more slowly?', 'Le miel et l’eau : lequel coule le plus lentement?'),
    opts: [L('Honey', 'Le miel'), L('Water', 'L’eau'), L('They pour the same', 'Ils coulent pareil')], a: 0,
    hint: L('Some liquids are thick and flow slowly, like honey and syrup.', 'Certains liquides sont épais et coulent lentement, comme le miel et le sirop.'),
  },
  {
    t: L(`${F} spills juice on the table. What does the juice do?`, `${F} renverse du jus sur la table. Que fait le jus?`),
    opts: [L('It spreads out flat', 'Il s’étale sur la table'), L('It stands up tall', 'Il reste debout bien droit'), L('It keeps the shape of the glass', 'Il garde la forme du verre')], a: 0,
    hint: L('With no container to hold it, a liquid spreads out.', 'Sans contenant pour le retenir, un liquide s’étale.'),
  },
  {
    t: L('What does a solid always keep, even when you move it?', 'Qu’est-ce qu’un solide garde toujours, même quand on le déplace?'),
    opts: [L('Its own shape', 'Sa propre forme'), L('The shape of its cup', 'La forme de sa tasse'), L('A puddle', 'Une flaque')], a: 0,
    hint: L('A spoon is spoon-shaped in a drawer, a bowl or your hand.', 'Une cuillère a la même forme dans un tiroir, un bol ou ta main.'),
  },
  {
    t: L('Sand can be poured, but each tiny grain of sand is a…', 'On peut verser du sable, mais chaque petit grain de sable est un…'),
    opts: [L('Solid', 'Solide'), L('Liquid', 'Liquide'), L('Drink', 'Breuvage')], a: 0,
    hint: L('Look closely: every grain keeps its own shape, so it is a solid.', 'Regarde de près : chaque grain garde sa forme, alors c’est un solide.'),
  },
  {
    t: L('To measure milk for pancakes, what is the best tool?', 'Pour mesurer le lait des crêpes, quel est le meilleur outil?'),
    opts: [L('A measuring cup', 'Une tasse à mesurer'), L('A ruler', 'Une règle'), L('A fork', 'Une fourchette')], a: 0,
    hint: L('A measuring cup holds a liquid and shows how much there is.', 'Une tasse à mesurer contient le liquide et montre la quantité.'),
  },
  {
    t: L('Why do we keep ice cream in the freezer?', 'Pourquoi garde-t-on la crème glacée au congélateur?'),
    opts: [L('So it stays solid', 'Pour qu’elle reste solide'), L('So it turns into juice', 'Pour qu’elle devienne du jus'), L('So it gets warm', 'Pour qu’elle se réchauffe')], a: 0,
    hint: L('Cold keeps ice cream frozen. In a warm room it melts into a liquid.', 'Le froid garde la crème glacée gelée. Dans une pièce chaude, elle fond.'),
  },
];

function fact() {
  const f = pick(FACTS());
  return wordQ({
    key: `fact-${f.t.slice(0, 12)}`, badge: pick(BADGES()), text: f.t,
    options: f.opts.map((o, i) => ({ value: i, label: o })), answer: f.a,
    hint: { text: f.hint },
  });
}

function sinkFloat() {
  const floats = Math.random() < 0.5;
  const it = pick(floats ? FLOATS : SINKS);
  return wordQ({
    key: `sf-${it.e}`, badge: L('🛁 Sink or float?', '🛁 Coule ou flotte?'),
    text: L(`${M} drops ${nm(it)} into a tub of water. Will it sink or float?`, `${M} met ${nm(it)} dans un bac d’eau. Est-ce que ça coule ou ça flotte?`),
    visual: card(`<span class="big-emoji">${it.e}</span>`),
    options: [{ value: 'float', label: L('It floats', 'Ça flotte') }, { value: 'sink', label: L('It sinks', 'Ça coule') }],
    answer: floats ? 'float' : 'sink',
    hint: { text: L('Light things and things with air inside often float. Heavy metal and stone things sink.', 'Les objets légers ou remplis d’air flottent souvent. Les objets en métal ou en pierre coulent.') },
  });
}

function dissolve() {
  const yes = Math.random() < 0.5;
  const target = pick(yes ? DISSOLVES : NO_DISSOLVE);
  const others = sample(yes ? NO_DISSOLVE : DISSOLVES, yes ? 2 : 2).filter((x) => x.e !== target.e);
  return emojiQ({
    key: `dis-${yes}-${target.e}`, badge: L('🥄 Stir it!', '🥄 Brasse!'),
    text: yes
      ? L('Which one will DISSOLVE (disappear) when you stir it into warm water?', 'Lequel va se DISSOUDRE (disparaître) si tu le brasses dans l’eau tiède?')
      : L('Which one will NOT dissolve in water? It stays at the bottom.', 'Lequel ne va PAS se dissoudre dans l’eau? Il reste au fond.'),
    options: shuffle([target, ...others]).map((x) => ({ value: x.e, e: x.e, say: L(...x.n) })),
    answer: target.e,
    revealSay: L(...target.n),
    hint: { text: L('Salt, sugar and drink powders dissolve. Sand, stones and rice do not.', 'Le sel, le sucre et les poudres à boisson se dissolvent. Le sable, les cailloux et le riz, non.') },
  });
}

export default {
  id: 'matter',
  emoji: '🍫',
  theme: 'kitchen',
  color: '#8d5524',
  get title() { return L(`${M}'s Chocolate Kitchen`, `La cuisine chocolatée de ${M}`); },
  get skill() { return L('Solids & liquids', 'Les solides et les liquides'); },
  get blurb() { return L('Melt chocolate, freeze juice and do kitchen experiments!', 'Fais fondre du chocolat, geler du jus et des expériences!'); },
  get intro() {
    return L(`${M} and ${F} are doing science in the kitchen! Let's find out about solids and liquids.`,
      `${M} et ${F} font de la science dans la cuisine! Découvrons les solides et les liquides.`);
  },
  get levels() {
    return {
      mild: { kid: L('Solid or liquid?', 'Solide ou liquide?'), parent: 'Classifying everyday objects as solids or liquids.' },
      medium: { kid: L('Melting, freezing and pouring', 'Fondre, geler et verser'), parent: 'Effects of heating/cooling (melting, freezing, no change); liquids take the shape of their container and spread out; thick and runny liquids; solids keep their shape (even grains of sand); measuring liquids.' },
      spicy: { kid: L('Sink, float and dissolve', 'Couler, flotter et dissoudre'), parent: 'Predicting sink/float; which solids dissolve in water; mixed review.' },
    };
  },
  get praise() { return L(['Choc-tastic! 🍫', 'Super scientist! 🧪', 'Yummy science! 😋'], ['Chocolat-tastique! 🍫', 'Super scientifique! 🧪', 'Science délicieuse! 😋']); },
  get doneTitles() { return L(['Experiment complete! 🧪', 'Kitchen scientist! 👩‍🍳'], ['Expérience terminée! 🧪', 'Scientifique en cuisine! 👩‍🍳']); },
  makeQuestion(level) {
    if (level === 'mild') return pick([solidOrLiquid, solidOrLiquid, pickOne])();
    if (level === 'medium') return pick([heatCool, heatCool, fact, pickOne])();
    return pick([sinkFloat, sinkFloat, dissolve, dissolve, heatCool])();
  },
};
