// GRADE 3 — GEOMETRY: Kite Festival 🪁 / Le festival de cerfs-volants
// Polygons by sides and vertices (regular and irregular), right angles, lines of symmetry,
// congruent shapes, sorting, shape riddles and a few 3D objects.
import { rand, pick, sample, shuffle } from '../../../util.js';
import { numberQ, wordQ, visualQ, factQ } from '../../common.js';
import { shapeSVG, shapePoints, randomFill } from '../../../shapes2d.js';
import { solidSVG } from '../../../shapes3d.js';
import { card } from '../../../visuals.js';
import { FAMILY3 } from '../../../config.js';
import { L, cap } from '../../../i18n.js';

const { kid: F, sister: M, uncle: U, uncleFr: UF } = FAMILY3;

// Every shape: corner points (0–100 box), sides, right angles, lines of symmetry, and its name.
// 'poly' is the name of the polygon family (by number of sides).
const SH = {
  triangle: { pts: () => shapePoints('triangle'), sides: 3, right: 0, sym: 3, en: 'equilateral triangle', fr: 'triangle équilatéral' },
  isoTri: { pts: () => [[50, 10], [82, 88], [18, 88]], sides: 3, right: 0, sym: 1, en: 'triangle', fr: 'triangle' },
  scalene: { pts: () => [[14, 82], [90, 70], [38, 16]], sides: 3, right: 0, sym: 0, en: 'triangle', fr: 'triangle' },
  rightTri: { pts: () => [[18, 84], [84, 84], [18, 34]], sides: 3, right: 1, sym: 0, en: 'right triangle', fr: 'triangle rectangle' },
  square: { pts: () => shapePoints('square'), sides: 4, right: 4, sym: 4, en: 'square', fr: 'carré' },
  rectangle: { pts: () => shapePoints('rectangle'), sides: 4, right: 4, sym: 2, en: 'rectangle', fr: 'rectangle' },
  rhombus: { pts: () => shapePoints('rhombus'), sides: 4, right: 0, sym: 2, en: 'rhombus', fr: 'losange' },
  trapezoid: { pts: () => shapePoints('trapezoid'), sides: 4, right: 0, sym: 1, en: 'trapezoid', fr: 'trapèze' },
  rightTrap: { pts: () => [[18, 22], [58, 22], [86, 80], [18, 80]], sides: 4, right: 2, sym: 0, en: 'trapezoid', fr: 'trapèze' },
  kite: { pts: () => [[50, 8], [78, 40], [50, 94], [22, 40]], sides: 4, right: 0, sym: 1, en: 'kite', fr: 'cerf-volant' },
  parallelogram: { pts: () => [[30, 25], [90, 25], [70, 75], [10, 75]], sides: 4, right: 0, sym: 0, en: 'parallelogram', fr: 'parallélogramme' },
  house: { pts: () => [[50, 10], [86, 40], [86, 88], [14, 88], [14, 40]], sides: 5, right: 2, sym: 1, en: 'pentagon', fr: 'pentagone' },
  pentagon: { pts: () => shapePoints('pentagon'), sides: 5, right: 0, sym: 5, en: 'pentagon', fr: 'pentagone' },
  hexagon: { pts: () => shapePoints('hexagon'), sides: 6, right: 0, sym: 6, en: 'hexagon', fr: 'hexagone' },
  lShape: { pts: () => [[16, 10], [44, 10], [44, 58], [88, 58], [88, 88], [16, 88]], sides: 6, right: 5, sym: 0, en: 'hexagon', fr: 'hexagone' },
  octagon: { pts: () => shapePoints('octagon'), sides: 8, right: 0, sym: 8, en: 'octagon', fr: 'octogone' },
};
// Polygon family names (all masculine in French).
const POLY = {
  3: ['triangle', 'triangle'], 4: ['quadrilateral', 'quadrilatère'], 5: ['pentagon', 'pentagone'],
  6: ['hexagon', 'hexagone'], 8: ['octagon', 'octogone'],
};
const polyName = (n) => L(...POLY[n]);

const BADGES = () => L(
  ['🪁 Kite festival!', '✂️ Design time!', '🌬️ Up, up and away!', '📐 Shape check!'],
  ['🪁 Festival de cerfs-volants!', '✂️ On dessine!', '🌬️ Ça s’envole!', '📐 Vérifie la figure!'],
);
const KITE = () => L('kite', 'cerf-volant');

// ---------- drawing ----------
const C = 50;
const rotPts = (pts, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y]) => [C + (x - C) * c - (y - C) * s, C + (x - C) * s + (y - C) * c]);
};
const scalePts = (pts, sx, sy = sx) => pts.map(([x, y]) => [C + (x - C) * sx, C + (y - C) * sy]);
const mirror = (pts) => pts.map(([x, y]) => [100 - x, y]);
/** Draw points as a polygon. extra: SVG to lay over it (a dashed line, corner marks). */
const draw = (pts, { fill, dots = false, extra = '' } = {}) => {
  const svg = shapeSVG('polygon', { points: pts, fill: fill || randomFill(), dots });
  return extra ? svg.replace('</svg>', `${extra}</svg>`) : svg;
};
const dash = ([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2.5" stroke-dasharray="6 4"/>`;

/** Small square marks in each right-angle corner (used in hints). */
function rightMarks(pts) {
  let out = '';
  pts.forEach((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]];
    const lu = Math.hypot(...u), lv = Math.hypot(...v);
    if (Math.abs((u[0] * v[0] + u[1] * v[1]) / (lu * lv)) > 0.02) return;
    // only inside corners: the mark's far corner must be inside the shape
    const k = 9, q = [p[0] + (u[0] / lu + v[0] / lv) * k, p[1] + (u[1] / lu + v[1] / lv) * k];
    if (!inside(q, pts)) return;
    const s1 = [p[0] + (u[0] / lu) * k, p[1] + (u[1] / lu) * k], s2 = [p[0] + (v[0] / lv) * k, p[1] + (v[1] / lv) * k];
    out += `<polyline points="${s1.join(',')} ${q.join(',')} ${s2.join(',')}" fill="none" stroke="#222" stroke-width="2"/>`;
  });
  return out;
}
function inside([x, y], pts) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

// ---------- mild: name, count, find ----------
const NAME_SET = ['triangle', 'isoTri', 'scalene', 'rightTri', 'square', 'rectangle', 'kite', 'parallelogram', 'rightTrap', 'house', 'pentagon', 'hexagon', 'lShape', 'octagon'];

/** A polygon to show: one of the shapes above, or a wobbly (irregular) one, turned. */
function somePoly(set = NAME_SET) {
  if (Math.random() < 0.3) {
    const n = pick([3, 5, 6, 8]);
    const base = { 3: 'triangle', 5: 'pentagon', 6: 'hexagon', 8: 'octagon' }[n];
    return { id: `irr${n}-${rand(0, 999)}`, pts: shapePoints(base, { irregular: true }), sides: n };
  }
  const k = pick(set);
  const r = rand(0, 7) * 45;
  return { id: `${k}-${r}`, pts: rotPts(SH[k].pts(), r), sides: SH[k].sides };
}

function nameQ() {
  const s = somePoly();
  const fams = [3, 4, 5, 6, 8];
  const wrong = sample(fams.filter((n) => n !== s.sides), 2);
  return wordQ({
    key: `gn-${s.id}`, badge: pick(BADGES()),
    text: L(`${F} cut out this ${KITE()} shape. What kind of polygon is it?`, `${F} a découpé ce ${KITE()}. Quel genre de polygone est-ce?`),
    visual: card(draw(s.pts), 'big'),
    options: shuffle([s.sides, ...wrong]).map((n) => ({ value: n, label: cap(polyName(n)) })),
    answer: s.sides,
    hint: {
      text: L(`Count the straight sides. 3 = triangle, 4 = quadrilateral, 5 = pentagon, 6 = hexagon, 8 = octagon. Sides can be different lengths!`, `Compte les côtés droits. 3 = triangle, 4 = quadrilatère, 5 = pentagone, 6 = hexagone, 8 = octogone. Les côtés peuvent avoir des longueurs différentes!`),
      visual: card(draw(s.pts, { dots: true })),
    },
  });
}

function countQ() {
  const s = somePoly();
  const what = pick(['sides', 'vertices']);
  return numberQ({
    key: `gc-${what}-${s.id}`, badge: pick(BADGES()),
    text: what === 'sides' ? L('How many sides does this shape have?', 'Combien de côtés cette figure a-t-elle?') : L('How many vertices (corners) does this shape have?', 'Combien de sommets cette figure a-t-elle?'),
    visual: card(draw(s.pts), 'big'),
    answer: s.sides, min: 3, max: 10, near: [1, -1, 2, -2],
    hint: { text: L('Touch each corner and count. A polygon has the same number of sides and vertices!', 'Touche chaque sommet et compte. Un polygone a autant de côtés que de sommets!'), visual: card(draw(s.pts, { dots: true })) },
  });
}

function tapQ() {
  const target = pick([3, 4, 5, 6, 8]);
  const pool = { 3: ['triangle', 'isoTri', 'scalene', 'rightTri'], 4: ['square', 'rectangle', 'kite', 'parallelogram', 'rightTrap', 'rhombus', 'trapezoid'], 5: ['house', 'pentagon'], 6: ['hexagon', 'lShape'], 8: ['octagon'] };
  const others = sample([3, 4, 5, 6, 8].filter((n) => n !== target), 3);
  const opts = shuffle([target, ...others]);
  const art = (n) => {
    if (n !== 4 && Math.random() < 0.35) {
      const base = { 3: 'triangle', 5: 'pentagon', 6: 'hexagon', 8: 'octagon' }[n];
      return draw(shapePoints(base, { irregular: true }));
    }
    return draw(rotPts(SH[pick(pool[n])].pts(), rand(0, 3) * 90));
  };
  return visualQ({
    key: `gt-${target}-${opts.join('')}`, badge: pick(BADGES()),
    text: L(`${M} wants a ${polyName(target)} ${KITE()}. Tap the ${polyName(target)}!`, `${M} veut un cerf-volant en forme de ${polyName(target)}. Touche le ${polyName(target)}!`),
    options: opts.map((n) => ({ value: n, html: art(n) })),
    answer: target,
    hint: { text: L(`A ${polyName(target)} has ${target} sides. Count the sides of each shape.`, `Un ${polyName(target)} a ${target} côtés. Compte les côtés de chaque figure.`) },
  });
}

// Right angles in the world (a "square corner").
const RIGHT_FACTS = () => [
  { t: L('Which one has a right angle (a square corner)?', 'Lequel a un angle droit (un coin carré)?'), a: L('The corner of a book', 'Le coin d’un livre'), o: [L('A soccer ball', 'Un ballon de soccer'), L('The tip of a pizza slice', 'La pointe d’une pointe de pizza')], h: L('A right angle looks like the corner of a sheet of paper.', 'Un angle droit ressemble au coin d’une feuille de papier.') },
  { t: L('Which letter has a right angle?', 'Quelle lettre a un angle droit?'), a: 'L', o: ['O', 'V'], h: L('Look for a corner like the corner of a page.', 'Cherche un coin comme le coin d’une page.') },
  { t: L('Which letter has the most right angles?', 'Quelle lettre a le plus d’angles droits?'), a: 'E', o: ['L', 'A'], h: L('E has 4 square corners. L has 1. A has none.', 'Le E a 4 coins carrés. Le L en a 1. Le A n’en a aucun.') },
  { t: L('A right angle is…', 'Un angle droit, c’est…'), a: L('A square corner', 'Un coin carré'), o: [L('A curved line', 'Une ligne courbe'), L('A pointy corner', 'Un coin pointu')], h: L('Right angles are square corners, like on a window.', 'Les angles droits sont des coins carrés, comme sur une fenêtre.') },
  { t: L('Which one has NO right angles?', 'Lequel n’a AUCUN angle droit?'), a: L('A stop sign', 'Un panneau d’arrêt'), o: [L('A door', 'Une porte'), L('A phone screen', 'Un écran de téléphone')], h: L('A stop sign is an octagon. Its corners are wider than a square corner.', 'Un panneau d’arrêt est un octogone. Ses coins sont plus ouverts qu’un coin carré.') },
  { t: L('How can you check for a right angle?', 'Comment peux-tu vérifier un angle droit?'), a: L('Fit the corner of a paper in it', 'Y placer le coin d’une feuille'), o: [L('Count the sides', 'Compter les côtés'), L('Measure the colour', 'Mesurer la couleur')], h: L('The corner of a sheet of paper is a right angle. Use it like a tester!', 'Le coin d’une feuille est un angle droit. Utilise-le pour vérifier!') },
];

// ---------- medium: right angles, symmetry, odd one out ----------
function rightQ(set) {
  const k = pick(set);
  const r = rand(0, 3) * 90;
  const pts = rotPts(SH[k].pts(), r);
  return numberQ({
    key: `gr-${k}-${r}`, badge: L('📐 Square corners!', '📐 Coins carrés!'),
    text: L(`How many right angles (square corners) does this ${KITE()} have?`, `Combien d’angles droits (coins carrés) ce cerf-volant a-t-il?`),
    visual: card(draw(pts), 'big'),
    answer: SH[k].right, min: 0, max: 8, near: [1, -1, 2, -2],
    hint: { text: L('Check each corner with the corner of a paper. If it fits exactly, it’s a right angle. The marks show them.', 'Vérifie chaque coin avec le coin d’une feuille. S’il est parfait, c’est un angle droit. Les marques les montrent.'), visual: card(draw(pts, { extra: rightMarks(pts) })) },
  });
}

const SYM_SET = ['triangle', 'isoTri', 'scalene', 'square', 'rectangle', 'rhombus', 'trapezoid', 'kite', 'parallelogram', 'house', 'pentagon', 'hexagon', 'octagon'];
function symCountQ(set = SYM_SET) {
  const k = pick(set);
  return numberQ({
    key: `gy-${k}`, badge: L('🦋 Mirror, mirror!', '🦋 Miroir, miroir!'),
    text: L(`How many lines of symmetry does this ${KITE()} have?`, `Combien d’axes de symétrie ce cerf-volant a-t-il?`),
    visual: card(draw(SH[k].pts()), 'big'),
    answer: SH[k].sym, min: 0, max: 9, near: [1, -1, 2, -2],
    hint: { text: L('A line of symmetry folds a shape into two matching halves. Imagine folding it every way you can.', 'Un axe de symétrie plie une figure en deux moitiés pareilles. Imagine-la pliée de toutes les façons possibles.') },
  });
}

function oddOneQ() {
  const rule = pick(['quad', 'tri', 'right', 'sym0']);
  let group, odd, why;
  if (rule === 'quad') { group = sample(['square', 'rectangle', 'kite', 'parallelogram', 'rightTrap', 'rhombus', 'trapezoid'], 3); odd = pick(['house', 'hexagon', 'isoTri', 'pentagon']); why = L('Three of them are quadrilaterals (4 sides). One is not.', 'Trois sont des quadrilatères (4 côtés). Un ne l’est pas.'); }
  else if (rule === 'tri') { group = sample(['triangle', 'isoTri', 'scalene', 'rightTri'], 3); odd = pick(['kite', 'square', 'parallelogram']); why = L('Three of them are triangles, even if their sides are different. One is not.', 'Trois sont des triangles, même si leurs côtés sont différents. Un ne l’est pas.'); }
  else if (rule === 'right') { group = sample(['square', 'rectangle', 'rightTri', 'rightTrap', 'house', 'lShape'], 3); odd = pick(['kite', 'rhombus', 'hexagon', 'parallelogram', 'triangle']); why = L('Three of them have at least one right angle. One has none.', 'Trois ont au moins un angle droit. Un n’en a aucun.'); }
  else { group = sample(['square', 'rectangle', 'kite', 'house', 'hexagon', 'isoTri', 'trapezoid'], 3); odd = pick(['parallelogram', 'scalene', 'rightTrap']); why = L('Three of them have a line of symmetry. One cannot be folded into matching halves.', 'Trois ont un axe de symétrie. Un ne peut pas être plié en deux moitiés pareilles.'); }
  const opts = shuffle([...group, odd]);
  return visualQ({
    key: `go-${rule}-${opts.join('.')}`, badge: L('🔎 Odd one out!', '🔎 L’intrus!'),
    text: L('Which shape does NOT belong with the others?', 'Quelle figure n’est PAS comme les autres?'),
    options: opts.map((k) => ({ value: k, html: draw(SH[k].pts()) })),
    answer: odd,
    hint: { text: why },
  });
}

// ---------- spicy: is it a line of symmetry? congruent? riddles ----------
// [shape, line x1 y1 x2 y2, is it a line of symmetry?]
const LINES = [
  ['square', [14, 14, 86, 86], true], ['square', [50, 6, 50, 94], true], ['square', [20, 35, 80, 65], false],
  ['rectangle', [50, 14, 50, 86], true], ['rectangle', [4, 50, 96, 50], true], ['rectangle', [12, 28, 88, 72], false],
  ['triangle', [50, 4, 50, 90], true], ['triangle', [4, 50, 96, 50], false],
  ['kite', [50, 2, 50, 98], true], ['kite', [10, 40, 90, 40], false],
  ['house', [50, 4, 50, 96], true], ['house', [6, 62, 94, 62], false],
  ['parallelogram', [50, 15, 50, 85], false], ['parallelogram', [4, 50, 96, 50], false],
  ['isoTri', [50, 4, 50, 94], true], ['isoTri', [26, 50, 82, 88], false],
  ['hexagon', [2, 50, 98, 50], true], ['hexagon', [50, 4, 50, 96], true], ['hexagon', [10, 20, 90, 80], false],
  ['trapezoid', [50, 18, 50, 82], true], ['trapezoid', [4, 50, 96, 50], false],
  ['rhombus', [50, 2, 50, 98], true], ['rhombus', [12, 50, 88, 50], true], ['rhombus', [35, 28, 65, 72], false],
  ['octagon', [50, 2, 50, 98], true], ['scalene', [50, 10, 50, 90], false],
];

function symLineQ() {
  const [k, line, yes] = pick(LINES);
  return wordQ({
    key: `gl-${k}-${line.join('.')}`, badge: L('🦋 Fold test!', '🦋 Le test du pliage!'),
    text: L(`${F} folds the ${KITE()} along the dashed line. Is it a line of symmetry?`, `${F} plie le cerf-volant sur la ligne pointillée. Est-ce un axe de symétrie?`),
    visual: card(draw(SH[k].pts(), { extra: dash(line) }), 'big'),
    options: [{ value: 'yes', label: L('Yes, the halves match', 'Oui, les moitiés sont pareilles') }, { value: 'no', label: L('No, they don’t match', 'Non, elles ne sont pas pareilles') }],
    answer: yes ? 'yes' : 'no',
    hint: { text: yes ? L('Fold on the line in your mind. Each side is a mirror image of the other.', 'Plie sur la ligne dans ta tête. Chaque côté est le reflet de l’autre.') : L('Fold on the line in your mind. One half would stick out past the other, so they don’t match.', 'Plie sur la ligne dans ta tête. Une moitié dépasserait l’autre, donc elles ne sont pas pareilles.') },
  });
}

function congruentQ() {
  const k = pick(['kite', 'house', 'rightTri', 'parallelogram', 'trapezoid', 'isoTri', 'scalene', 'rightTrap', 'lShape']);
  const base = SH[k].pts();
  const fill = randomFill();
  const flip = Math.random() < 0.4;
  const turn = pick([90, 180, 270]);
  const same = rotPts(flip ? mirror(base) : base, turn);
  const small = rotPts(scalePts(base, 0.66), pick([0, 90, 180]));
  const squash = rotPts(scalePts(base, 1, 0.62), pick([0, 180]));
  const opts = shuffle([['same', same], ['small', small], ['squash', squash]]);
  return visualQ({
    key: `gk-${k}-${flip ? 'f' : ''}${turn}-${opts.map((o) => o[0][1]).join('')}`, badge: L('👯 Twin kites!', '👯 Cerfs-volants jumeaux!'),
    text: L(`Which ${KITE()} is congruent to ${F}'s, the same size and the same shape?`, `Quel cerf-volant est congru à celui de ${F}, de même grandeur et de même forme?`),
    visual: `<div class="vcard big">${draw(base, { fill })}</div>`,
    options: opts.map(([v, p]) => ({ value: v, html: draw(p, { fill }) })),
    answer: 'same',
    hint: { text: L('Congruent shapes match exactly when you place one on top of the other. They can be turned or flipped, but not shrunk or stretched.', 'Les figures congrues se superposent parfaitement. On peut les tourner ou les retourner, mais pas les rapetisser ni les étirer.') },
  });
}

const RIDDLES = () => [
  { t: L('I have 4 sides and 4 right angles. All my sides are the same length. What am I?', 'J’ai 4 côtés et 4 angles droits. Tous mes côtés ont la même longueur. Qui suis-je?'), a: L('A square', 'Un carré'), o: [L('A rectangle', 'Un rectangle'), L('A rhombus', 'Un losange')], h: L('Square corners AND equal sides: that’s a square.', 'Des coins carrés ET des côtés égaux : c’est un carré.') },
  { t: L('I have 4 right angles, but my sides are not all the same length. What am I?', 'J’ai 4 angles droits, mais mes côtés n’ont pas tous la même longueur. Qui suis-je?'), a: L('A rectangle', 'Un rectangle'), o: [L('A square', 'Un carré'), L('A trapezoid', 'Un trapèze')], h: L('A rectangle has 4 square corners, with 2 long sides and 2 short sides.', 'Un rectangle a 4 coins carrés, avec 2 longs côtés et 2 courts.') },
  { t: L('I have 4 equal sides but no right angles. What am I?', 'J’ai 4 côtés égaux, mais aucun angle droit. Qui suis-je?'), a: L('A rhombus', 'Un losange'), o: [L('A square', 'Un carré'), L('A rectangle', 'Un rectangle')], h: L('A rhombus looks like a square that was pushed over.', 'Un losange ressemble à un carré qu’on a poussé de côté.') },
  { t: L('I have 3 sides and one right angle. What am I?', 'J’ai 3 côtés et un angle droit. Qui suis-je?'), a: L('A right triangle', 'Un triangle rectangle'), o: [L('An equilateral triangle', 'Un triangle équilatéral'), L('A rectangle', 'Un rectangle')], h: L('A triangle with a square corner is called a right triangle.', 'Un triangle avec un coin carré s’appelle un triangle rectangle.') },
  { t: L('I have 3 equal sides and 3 lines of symmetry. What am I?', 'J’ai 3 côtés égaux et 3 axes de symétrie. Qui suis-je?'), a: L('An equilateral triangle', 'Un triangle équilatéral'), o: [L('A right triangle', 'Un triangle rectangle'), L('A square', 'Un carré')], h: L('Equilateral means all sides are equal.', 'Équilatéral veut dire que tous les côtés sont égaux.') },
  { t: L('I have 6 sides and 6 vertices, like a honeycomb cell. What am I?', 'J’ai 6 côtés et 6 sommets, comme une alvéole d’abeille. Qui suis-je?'), a: L('A hexagon', 'Un hexagone'), o: [L('A pentagon', 'Un pentagone'), L('An octagon', 'Un octogone')], h: L('Hexa means 6.', 'Hexa veut dire 6.') },
  { t: L('I have 8 sides, like a stop sign. What am I?', 'J’ai 8 côtés, comme un panneau d’arrêt. Qui suis-je?'), a: L('An octagon', 'Un octogone'), o: [L('A hexagon', 'Un hexagone'), L('A pentagon', 'Un pentagone')], h: L('Octo means 8, like an octopus’s 8 arms.', 'Octo veut dire 8, comme les 8 bras d’une pieuvre.') },
  { t: L('I have 5 sides, like home plate in baseball. What am I?', 'J’ai 5 côtés, comme le marbre au baseball. Qui suis-je?'), a: L('A pentagon', 'Un pentagone'), o: [L('A hexagon', 'Un hexagone'), L('A quadrilateral', 'Un quadrilatère')], h: L('Penta means 5.', 'Penta veut dire 5.') },
  { t: L('I have 4 sides and exactly one line of symmetry. I fly at the festival! What am I?', 'J’ai 4 côtés et un seul axe de symétrie. Je vole au festival! Qui suis-je?'), a: L('A kite', 'Un cerf-volant'), o: [L('A square', 'Un carré'), L('A rectangle', 'Un rectangle')], h: L('A square has 4 lines of symmetry and a rectangle has 2. A kite has just 1, down the middle.', 'Un carré a 4 axes de symétrie et un rectangle en a 2. Un cerf-volant en a un seul, au milieu.') },
  { t: L('My opposite sides are the same length, but I have no right angles and no lines of symmetry. What am I?', 'Mes côtés opposés ont la même longueur, mais je n’ai aucun angle droit et aucun axe de symétrie. Qui suis-je?'), a: L('A parallelogram', 'Un parallélogramme'), o: [L('A rectangle', 'Un rectangle'), L('A kite', 'Un cerf-volant')], h: L('A parallelogram looks like a rectangle that leans over.', 'Un parallélogramme ressemble à un rectangle penché.') },
  { t: L('Any shape with 4 straight sides is called a…', 'Toute figure à 4 côtés droits s’appelle un…'), a: L('Quadrilateral', 'Quadrilatère'), o: [L('Pentagon', 'Pentagone'), L('Triangle', 'Triangle')], h: L('Quad means 4. Squares, rectangles and kites are all quadrilaterals.', 'Quadri veut dire 4. Les carrés, les rectangles et les cerfs-volants sont tous des quadrilatères.') },
  { t: L('I am a 3D object with 6 square faces. What am I?', 'Je suis un solide avec 6 faces carrées. Qui suis-je?'), a: L('A cube', 'Un cube'), o: [L('A rectangular prism', 'Un prisme rectangulaire'), L('A pyramid', 'Une pyramide')], h: L('A dice is a cube: every face is a square.', 'Un dé est un cube : chaque face est un carré.') },
  { t: L('I have 2 triangle faces and 3 rectangle faces, like a tent. What am I?', 'J’ai 2 faces en triangle et 3 faces rectangulaires, comme une tente. Qui suis-je?'), a: L('A triangular prism', 'Un prisme triangulaire'), o: [L('A pyramid', 'Une pyramide'), L('A cube', 'Un cube')], h: L('A prism has the same shape at both ends. A triangular prism has triangles at the ends.', 'Un prisme a la même figure aux deux bouts. Un prisme triangulaire a des triangles aux bouts.') },
  { t: L('I have a square base and 4 triangle faces that meet at the top. What am I?', 'J’ai une base carrée et 4 faces en triangle qui se rejoignent en haut. Qui suis-je?'), a: L('A square-based pyramid', 'Une pyramide à base carrée'), o: [L('A triangular prism', 'Un prisme triangulaire'), L('A cone', 'Un cône')], h: L('Pyramids come to a point at the top.', 'Les pyramides se terminent en pointe.') },
  { t: L('I have 2 flat circle faces and a curved surface, so I can roll. What am I?', 'J’ai 2 faces planes en cercle et une surface courbe, alors je peux rouler. Qui suis-je?'), a: L('A cylinder', 'Un cylindre'), o: [L('A cone', 'Un cône'), L('A sphere', 'Une sphère')], h: L('A soup can is a cylinder.', 'Une boîte de soupe est un cylindre.') },
];

// 3D objects: faces, edges, vertices.
const SOLIDS = [
  ['cube', 6, 12, 8, 'cube', 'cube'], ['prism', 6, 12, 8, 'rectangular prism', 'prisme rectangulaire'],
  ['triprism', 5, 9, 6, 'triangular prism', 'prisme triangulaire'], ['pyramid', 5, 8, 5, 'square-based pyramid', 'pyramide à base carrée'],
];
function solidQ() {
  const [k, f, e, v, en, fr] = pick(SOLIDS);
  const what = pick(['faces', 'edges', 'vertices']);
  const ans = { faces: f, edges: e, vertices: v }[what];
  const ask = {
    faces: L(`How many faces does this ${en} have?`, `Combien de faces ce solide (${fr}) a-t-il?`),
    edges: L(`How many edges does this ${en} have?`, `Combien d’arêtes ce solide (${fr}) a-t-il?`),
    vertices: L(`How many vertices does this ${en} have?`, `Combien de sommets ce solide (${fr}) a-t-il?`),
  }[what];
  return numberQ({
    key: `g3d-${k}-${what}`, badge: L('📦 Kite box!', '📦 La boîte du cerf-volant!'),
    text: ask,
    visual: card(solidSVG(k, rand(0, 4)), 'big'),
    answer: ans, min: 0, max: 16, near: [1, -1, 2, -2, 4],
    hint: { text: L('Faces are the flat sides. Edges are where two faces meet. Vertices are the corners. Don’t forget the ones you can’t see (dashed lines)!', 'Les faces sont les côtés plats. Les arêtes sont là où deux faces se rencontrent. Les sommets sont les coins. N’oublie pas ceux qu’on ne voit pas (lignes pointillées)!') },
  });
}

export default {
  id: 'geometry',
  emoji: '🪁',
  theme: 'park',
  color: '#0091b3',
  get title() { return L('Kite Festival', 'Le festival de cerfs-volants'); },
  get skill() { return L('Shapes & symmetry', 'Figures et symétrie'); },
  get blurb() { return L('Design kites: sides, right angles and symmetry!', 'Dessine des cerfs-volants : côtés, angles droits et symétrie!'); },
  get intro() {
    return L(`${F} and ${M} are making kites for the festival with ${U}! Name the shapes, find the square corners and fold them in half.`,
      `${F} et ${M} fabriquent des cerfs-volants pour le festival avec ${UF}! Nomme les figures, trouve les coins carrés et plie-les en deux.`);
  },
  get levels() {
    return {
      mild: { kid: L('Name and count', 'Nomme et compte'), parent: 'Polygons by number of sides (triangle, quadrilateral, pentagon, hexagon, octagon), including irregular ones; counting sides and vertices; right angles in real life.' },
      medium: { kid: L('Right angles and symmetry', 'Angles droits et symétrie'), parent: 'Counting right angles; counting lines of symmetry; odd one out by sides, right angles or symmetry.' },
      spicy: { kid: L('Fold tests and twins', 'Pliages et jumeaux'), parent: 'Is the dashed line a line of symmetry?; congruent shapes (turned or flipped); shape riddles (square, rhombus, parallelogram, kite…); faces, edges and vertices of prisms and pyramids.' },
    };
  },
  get praise() { return L(['Up it goes! 🪁', 'Shape expert! 📐', 'Perfect fold! 🦋', 'Great eye! 👀'], ['Ça s’envole! 🪁', 'Experte des figures! 📐', 'Pliage parfait! 🦋', 'Bon œil! 👀']); },
  get doneTitles() { return L(['Kites in the sky! 🪁', 'Geometry star! ⭐'], ['Des cerfs-volants dans le ciel! 🪁', 'Étoile de la géométrie! ⭐']); },
  makeQuestion(level) {
    if (level === 'mild') {
      return pick([
        () => nameQ(), () => nameQ(), () => countQ(), () => tapQ(),
        () => factQ(pick(RIGHT_FACTS()), { badge: L('📐 Square corners!', '📐 Coins carrés!'), prefix: 'grf' }),
      ])();
    }
    if (level === 'medium') {
      return pick([
        () => rightQ(['square', 'rectangle', 'rightTri', 'rightTrap', 'kite', 'rhombus', 'triangle', 'house', 'parallelogram', 'hexagon']),
        () => rightQ(['square', 'rectangle', 'rightTri', 'rightTrap', 'house']),
        () => symCountQ(['isoTri', 'square', 'rectangle', 'kite', 'parallelogram', 'house', 'trapezoid', 'scalene', 'rhombus', 'triangle']),
        () => symCountQ(),
        () => oddOneQ(),
        () => nameQ(),
      ])();
    }
    return pick([
      () => symLineQ(), () => symLineQ(),
      () => congruentQ(),
      () => factQ(pick(RIDDLES()), { badge: L('❓ Shape riddle!', '❓ Devinette!'), prefix: 'grd' }),
      () => solidQ(),
      () => rightQ(['lShape', 'house', 'rightTrap', 'rightTri']),
      () => oddOneQ(),
    ])();
  },
};
