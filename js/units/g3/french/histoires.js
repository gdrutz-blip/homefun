// GRADE 3 FRANÇAIS — reading stories: Les histoires de Farrah 📚 (always in French)
import { pick, shuffle } from '../../../util.js';
import { wordQ } from '../../common.js';
import { FAMILY3 } from '../../../config.js';

const { kid: F, sister: M, baby: G, cousins, uncleFr } = FAMILY3;
const [LO, LA] = cousins;
const base = { lang: 'fr-CA' };
const BADGES = ['📚 Une histoire!', '🔍 Lis bien!', '✏️ Détective de lecture!', '🖍️ Un petit conte!'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// kind: lit = who/what/where, seq = order, inf = why / feelings, vocab = word meaning, title = best title
const STORIES = [
  {
    id: 'chili', d: '🌶️🍲',
    t: `${F} veut préparer du chili pour toute la famille. Elle met des haricots, des tomates et beaucoup de piment dans la marmite. Quand elle goûte, elle crie : « Ouf! C’est trop piquant! » Alors, elle ajoute du fromage et de la crème. Maintenant, tout le monde en reprend deux fois!`,
    qs: [
      { k: 'lit', q: `Qu’est-ce que ${F} prépare?`, a: 'Du chili', o: ['Des crêpes', 'Une salade'] },
      { k: 'inf', q: `Pourquoi ${F} crie-t-elle « Ouf! »?`, a: 'Le chili est trop piquant', o: ['Le chili est froid', 'Elle a perdu sa cuillère'] },
      { k: 'lit', q: `Qu’est-ce que ${F} ajoute pour corriger le chili?`, a: 'Du fromage et de la crème', o: ['Du sel et du sucre', 'Plus de piment'] },
      { k: 'seq', q: 'Qu’est-ce qui arrive en dernier?', a: 'Tout le monde en reprend deux fois', o: ['Elle goûte le chili', 'Elle met du piment'] },
      { k: 'title', q: 'Quel titre va le mieux avec cette histoire?', a: 'Un chili sauvé!', o: ['Un jour de pluie', 'Le chat perdu'] },
    ],
  },
  {
    id: 'spectacle', d: '💃🎶',
    t: `Samedi, c’est le grand spectacle de danse. ${F} a le trac. Ses mains tremblent et son cœur bat très vite. Sa cousine ${LO} lui dit : « Respire, tu es prête! » Sur la scène, la musique commence et ${F} oublie sa peur. À la fin, tout le monde applaudit.`,
    qs: [
      { k: 'lit', q: 'Quand a lieu le spectacle?', a: 'Samedi', o: ['Lundi', 'Dimanche'] },
      { k: 'lit', q: `Qui encourage ${F}?`, a: `Sa cousine ${LO}`, o: [M, cap(uncleFr)] },
      { k: 'vocab', q: 'Que veut dire « avoir le trac »?', a: 'Être nerveux avant quelque chose', o: ['Avoir très faim', 'Être très fatigué'] },
      { k: 'inf', q: `Que se passe-t-il quand la musique commence?`, a: `${F} oublie sa peur`, o: [`${F} sort de la scène`, `${F} pleure`] },
      { k: 'seq', q: 'Qu’est-ce qui arrive après la danse?', a: 'Tout le monde applaudit', o: [`${F} a le trac`, `${LO} dit « Respire! »`] },
    ],
  },
  {
    id: 'chiot', d: '🐶🧺',
    t: `Biscuit, le chiot de ${F}, a disparu! ${F} cherche dans le jardin, sous le lit et derrière le divan. Enfin, elle entend un petit ronflement. Biscuit dort dans le panier à linge, enroulé dans une serviette. ${F} rit et prend une photo.`,
    qs: [
      { k: 'lit', q: 'Où est Biscuit?', a: 'Dans le panier à linge', o: ['Dans le jardin', 'Sous le lit'] },
      { k: 'lit', q: 'Que fait Biscuit?', a: 'Il dort', o: ['Il mange', 'Il joue'] },
      { k: 'seq', q: `Où ${F} cherche-t-elle en premier?`, a: 'Dans le jardin', o: ['Sous le lit', 'Derrière le divan'] },
      { k: 'inf', q: `Pourquoi ${F} rit-elle?`, a: 'Elle est contente et Biscuit est drôle', o: ['Elle est triste', 'Elle a peur'] },
      { k: 'vocab', q: 'Que veut dire « disparu »?', a: 'On ne le trouve plus', o: ['Il est très grand', 'Il est très sale'] },
    ],
  },
  {
    id: 'velo', d: '🚲🌧️',
    t: `${F} et ${M} font du vélo sur le sentier près du chalet. Soudain, il commence à pleuvoir. Elles se dépêchent de rentrer. ${cap(uncleFr)} leur donne des serviettes et du chocolat chaud. Dehors, la pluie tombe fort, mais à l’intérieur, il fait bon.`,
    qs: [
      { k: 'lit', q: 'Où font-elles du vélo?', a: 'Sur le sentier près du chalet', o: ['Dans le parc', 'Dans la ville'] },
      { k: 'lit', q: 'Qu’est-ce qui arrive soudainement?', a: 'Il commence à pleuvoir', o: ['Il commence à neiger', 'Un chien apparaît'] },
      { k: 'inf', q: 'Pourquoi se dépêchent-elles de rentrer?', a: 'Pour ne pas être trempées', o: ['Parce qu’elles ont faim', 'Parce qu’elles sont fâchées'] },
      { k: 'vocab', q: 'Que veut dire « se dépêcher »?', a: 'Aller vite', o: ['Aller doucement', 'S’asseoir'] },
      { k: 'lit', q: `Qu’est-ce que ${uncleFr} leur donne?`, a: 'Des serviettes et du chocolat chaud', o: ['Des vélos', 'Des parapluies'] },
    ],
  },
  {
    id: 'journal', d: '🍌🖍️',
    t: `Cher journal, aujourd’hui j’ai gardé ${G}. Elle a mangé sa banane, puis elle a mis la banane dans mes cheveux! J’ai dessiné un monstre-banane dans mon cahier. ${G} a ri très fort. Finalement, c’était une très bonne journée.`,
    qs: [
      { k: 'lit', q: 'Qui a mis la banane dans les cheveux?', a: G, o: [M, LO] },
      { k: 'lit', q: 'Qu’est-ce que la narratrice dessine?', a: 'Un monstre-banane', o: ['Un chien', 'Une maison'] },
      { k: 'inf', q: 'Qui écrit ce texte?', a: `${F}, qui garde ${G}`, o: [`${G}, qui mange sa banane`, `${M}, qui dessine`] },
      { k: 'inf', q: 'Comment la journée se termine-t-elle?', a: 'Très bien', o: ['Très mal', 'Dans la tristesse'] },
      { k: 'title', q: 'Quel titre va le mieux?', a: 'La banane dans les cheveux', o: ['Le grand spectacle', 'Un voyage en Jamaïque'] },
    ],
  },
  {
    id: 'lit', d: '🛏️🧸',
    t: `Chaque matin, ${F} fait son lit. D’abord, elle tire le drap bien serré. Ensuite, elle met l’oreiller au bon endroit. Enfin, elle place ses toutous en rang. Sa chambre est si bien rangée que ${M} dit : « Tu es la reine du rangement! »`,
    qs: [
      { k: 'seq', q: 'Que fait-elle en premier?', a: 'Elle tire le drap', o: ['Elle met l’oreiller', 'Elle place les toutous'] },
      { k: 'seq', q: 'Que fait-elle en dernier?', a: 'Elle place ses toutous en rang', o: ['Elle tire le drap', 'Elle met l’oreiller'] },
      { k: 'lit', q: 'Qui dit « Tu es la reine du rangement! »?', a: M, o: [G, LO] },
      { k: 'inf', q: `Pourquoi ${M} dit-elle ça?`, a: 'Parce que la chambre est très bien rangée', o: ['Parce que la chambre est en désordre', `Parce que ${F} dort`] },
      { k: 'vocab', q: 'Que veut dire « en rang »?', a: 'L’un à côté de l’autre, bien alignés', o: ['Tout mélangés', 'Cachés sous le lit'] },
    ],
  },
  {
    id: 'patinoire', d: '⛸️❄️',
    t: `C’est l’hiver et il fait très froid. Papa fait une patinoire dans la cour. ${F} met ses patins, son casque et ses mitaines. Au début, elle tombe sur les fesses! Ensuite, elle avance lentement. À la fin de la journée, elle patine comme une championne.`,
    qs: [
      { k: 'lit', q: 'Qui fait la patinoire?', a: 'Papa', o: ['Maman', M] },
      { k: 'lit', q: 'Où est la patinoire?', a: 'Dans la cour', o: ['Au chalet', 'À l’école'] },
      { k: 'lit', q: `Qu’est-ce que ${F} met pour patiner?`, a: 'Ses patins, son casque et ses mitaines', o: ['Ses sandales et son maillot', 'Ses bottes de pluie'] },
      { k: 'seq', q: 'Qu’est-ce qui arrive au début?', a: `${F} tombe sur les fesses`, o: [`${F} patine comme une championne`, `${F} avance lentement`] },
      { k: 'inf', q: `Comment ${F} se sent-elle à la fin?`, a: 'Fière et contente', o: ['Fâchée', 'Triste et fatiguée'] },
      { k: 'vocab', q: 'Que veut dire « lentement »?', a: 'Pas vite', o: ['Très vite', 'Très fort'] },
    ],
  },
  {
    id: 'pommes', d: '🍎🍂',
    t: `En septembre, la famille va cueillir des pommes au verger. ${M} cueille les pommes rouges. ${F} grimpe sur une petite échelle pour attraper les pommes en haut. ${G} mange une pomme dans sa poussette. À la maison, maman fait une tarte aux pommes. Ça sent bon dans toute la cuisine!`,
    qs: [
      { k: 'lit', q: 'Quand la famille va-t-elle au verger?', a: 'En septembre', o: ['En janvier', 'En mai'] },
      { k: 'lit', q: 'Qui grimpe sur une petite échelle?', a: F, o: [M, G] },
      { k: 'lit', q: `Où est ${G} pendant la cueillette?`, a: 'Dans sa poussette', o: ['Dans un arbre', 'Sur l’échelle'] },
      { k: 'seq', q: 'Qu’est-ce que maman fait à la fin?', a: 'Une tarte aux pommes', o: ['Une soupe aux carottes', 'Un bonhomme de neige'] },
      { k: 'vocab', q: 'Que veut dire « cueillir » des pommes?', a: 'Les prendre sur l’arbre', o: ['Les lancer très loin', 'Les peindre en bleu'] },
      { k: 'inf', q: 'Pourquoi ça sent bon dans la cuisine?', a: 'Parce que la tarte aux pommes cuit', o: ['Parce qu’il pleut dehors', 'Parce que le chien a pris un bain'] },
    ],
  },
  {
    id: 'huard', d: '🛶🌅',
    t: `Au chalet, ${F} et ${uncleFr} partent en canot sur le lac. L’eau est calme comme un miroir. Soudain, ${F} voit un huard qui plonge sous l’eau. Elle attend et compte jusqu’à dix. Le huard remonte loin du canot! ${F} chuchote : « C’est mon oiseau préféré. »`,
    qs: [
      { k: 'lit', q: `Avec qui ${F} part-elle en canot?`, a: `Avec ${uncleFr}`, o: [`Avec ${M}`, `Avec ${LO}`] },
      { k: 'lit', q: 'Quel oiseau voit-elle sur le lac?', a: 'Un huard', o: ['Un aigle', 'Un pingouin'] },
      { k: 'lit', q: 'Que fait le huard?', a: 'Il plonge sous l’eau', o: ['Il mange une pomme', 'Il dort dans le canot'] },
      { k: 'seq', q: `Que fait ${F} après avoir vu le huard plonger?`, a: 'Elle compte jusqu’à dix', o: ['Elle saute dans l’eau', 'Elle rentre au chalet'] },
      { k: 'vocab', q: 'Que veut dire « chuchoter »?', a: 'Parler tout doucement', o: ['Crier très fort', 'Chanter une chanson'] },
      { k: 'inf', q: `Comment ${F} se sent-elle quand elle voit le huard?`, a: 'Heureuse et émerveillée', o: ['Fâchée', 'Fatiguée et triste'] },
      { k: 'title', q: 'Quel est le meilleur titre pour cette histoire?', a: 'Le huard du lac', o: ['La tempête de neige', 'Le gâteau d’anniversaire'] },
    ],
  },
  {
    id: 'lunch', d: '🎒🥪',
    t: `Lundi matin, ${F} arrive à l’école. Oh non! Elle a oublié sa boîte à lunch sur le comptoir de la cuisine. À midi, son ventre gargouille. Tout à coup, la secrétaire entre dans la classe avec la boîte à lunch. Papa l’a apportée au bureau! ${F} sourit : « Ouf, merci! »`,
    qs: [
      { k: 'lit', q: 'Quel jour se passe cette histoire?', a: 'Lundi', o: ['Samedi', 'Vendredi'] },
      { k: 'lit', q: `Où ${F} a-t-elle oublié sa boîte à lunch?`, a: 'Sur le comptoir de la cuisine', o: ['Dans l’autobus', 'Au parc'] },
      { k: 'lit', q: 'Qui entre dans la classe avec la boîte à lunch?', a: 'La secrétaire', o: ['Biscuit, le chiot', G] },
      { k: 'seq', q: 'Qu’est-ce qui arrive en premier dans cette histoire?', a: `${F} arrive à l’école`, o: ['La secrétaire entre dans la classe', `Le ventre de ${F} gargouille`] },
      { k: 'vocab', q: 'Que veut dire « son ventre gargouille »?', a: 'Elle a faim', o: ['Elle a froid', 'Elle a sommeil'] },
      { k: 'inf', q: `Comment ${F} se sent-elle à la fin?`, a: 'Contente et soulagée', o: ['Fâchée contre papa', 'Encore inquiète'] },
    ],
  },
  {
    id: 'tempete', d: '🌨️⛄',
    t: `Pendant la nuit, il tombe beaucoup de neige. Le matin, la radio dit que les autobus scolaires sont annulés. ${F} et ${M} crient de joie! Elles mettent leurs habits de neige et sortent dehors. Ensemble, elles font un énorme bonhomme de neige avec une carotte pour le nez.`,
    qs: [
      { k: 'lit', q: 'Quand la neige tombe-t-elle?', a: 'Pendant la nuit', o: ['Pendant le souper', 'À midi'] },
      { k: 'lit', q: 'Qu’est-ce que les filles font dehors?', a: 'Un énorme bonhomme de neige', o: ['Un château de sable', 'Une tarte aux pommes'] },
      { k: 'lit', q: 'Qu’est-ce qui sert de nez au bonhomme?', a: 'Une carotte', o: ['Une banane', 'Un bouton'] },
      { k: 'seq', q: 'Que font-elles avant de sortir dehors?', a: 'Elles mettent leurs habits de neige', o: ['Elles font le bonhomme de neige', 'Elles mangent la carotte'] },
      { k: 'inf', q: 'Pourquoi les filles crient-elles de joie?', a: 'Elles restent à la maison pour jouer dans la neige', o: ['Elles ont perdu leurs mitaines', 'Il fait très chaud dehors'] },
      { k: 'vocab', q: 'Les autobus sont « annulés ». Qu’est-ce que ça veut dire?', a: 'Ils ne roulent pas aujourd’hui', o: ['Ils sont tout neufs', 'Ils vont très vite'] },
      { k: 'title', q: 'Quel titre choisirais-tu pour cette histoire?', a: 'Une journée de neige', o: ['Une journée à la plage', 'Le chili piquant'] },
    ],
  },
  {
    id: 'soccer', d: '⚽🍊',
    t: `Mercredi soir, ${F} joue au soccer avec son équipe, les Abeilles. Son cousin ${LA} est le gardien de but de l’autre équipe. ${F} court vite et frappe le ballon très fort. Le ballon passe à côté de ${LA} et entre dans le filet. But! Après la partie, les deux cousins mangent des quartiers d’orange ensemble.`,
    qs: [
      { k: 'lit', q: `Comment s’appelle l’équipe de ${F}?`, a: 'Les Abeilles', o: ['Les Tigres', 'Les Papillons'] },
      { k: 'lit', q: 'Qui est le gardien de but de l’autre équipe?', a: `Son cousin ${LA}`, o: [`Sa sœur ${M}`, `Sa cousine ${LO}`] },
      { k: 'lit', q: `Quand ${F} joue-t-elle au soccer?`, a: 'Mercredi soir', o: ['Samedi matin', 'Dimanche midi'] },
      { k: 'seq', q: 'Qu’est-ce qui arrive après la partie?', a: 'Les cousins mangent des quartiers d’orange', o: [`${F} frappe le ballon`, 'Le ballon entre dans le filet'] },
      { k: 'inf', q: 'Comment sait-on que les cousins restent amis?', a: 'Ils mangent des oranges ensemble', o: ['Ils crient très fort', 'Ils rentrent chacun chez eux sans parler'] },
      { k: 'vocab', q: 'Dans cette histoire, que veut dire « le filet »?', a: 'Le but où entre le ballon', o: ['Un filet pour attraper des poissons', 'Un sac pour les oranges'] },
    ],
  },
  {
    id: 'jardin', d: '🌻🌱',
    t: `Au printemps, ${F} plante des graines de tournesol avec grand-maman. D’abord, elles creusent de petits trous. Ensuite, elles mettent une graine dans chaque trou. Enfin, ${F} arrose la terre. Chaque jour, elle regarde le jardin. Après deux semaines, de petites pousses vertes sortent de la terre!`,
    qs: [
      { k: 'lit', q: `Avec qui ${F} plante-t-elle des graines?`, a: 'Avec grand-maman', o: [`Avec ${G}`, `Avec ${LO}`] },
      { k: 'lit', q: 'Quelles graines plantent-elles?', a: 'Des graines de tournesol', o: ['Des graines de citrouille', 'Des pépins de pomme'] },
      { k: 'seq', q: 'Que font-elles d’abord?', a: 'Elles creusent de petits trous', o: ['Elles arrosent la terre', 'Elles mettent les graines'] },
      { k: 'seq', q: 'Qu’est-ce qui arrive après deux semaines?', a: 'De petites pousses vertes sortent', o: ['Il commence à neiger', `${F} creuse des trous`] },
      { k: 'vocab', q: 'Que veut dire « arroser » la terre?', a: 'Lui donner de l’eau', o: ['La couper', 'La peindre'] },
      { k: 'inf', q: `Pourquoi ${F} regarde-t-elle le jardin chaque jour?`, a: 'Elle a hâte de voir les plantes pousser', o: ['Elle a peur du jardin', 'Elle cherche son chiot'] },
    ],
  },
];

const KINDS_BY_LEVEL = { mild: ['lit'], medium: ['lit', 'seq'], spicy: ['inf', 'vocab', 'title', 'seq'] };

function storyQ(level) {
  const kinds = KINDS_BY_LEVEL[level];
  const pool = STORIES.flatMap((s) => s.qs.filter((q) => kinds.includes(q.k)).map((q) => ({ s, q })));
  const { s, q } = pick(pool);
  return wordQ({
    ...base,
    key: `h-${s.id}-${q.q}`, badge: pick(BADGES),
    text: `<span class="diary">${s.d}<br>${s.t}</span><br><b>${q.q}</b>`,
    say: `${s.t} ${q.q}`,
    options: shuffle([q.a, ...q.o]), answer: q.a,
    hint: { text: q.k === 'vocab' ? 'Relis la phrase. Les mots autour t’aident à trouver le sens.' : q.k === 'title' ? 'Pense à ce qui se passe dans toute l’histoire, pas juste une phrase.' : q.k === 'seq' ? 'Cherche les mots : d’abord, ensuite, enfin, à la fin.' : 'Relis l’histoire. La réponse est cachée dans les phrases!', say: `Relis l’histoire : ${s.t}` },
    plain: `${s.t} — ${q.q}`,
  });
}

export default {
  id: 'histoires',
  emoji: '📚',
  theme: 'doodle',
  color: '#6a1b9a',
  forceLang: 'fr',
  title: 'Les histoires de Farrah',
  skill: 'Lecture d’histoires',
  blurb: 'Lis de petites histoires et réponds aux questions!',
  intro: `${F} adore lire! Lis chaque histoire lentement, puis réponds aux questions. Tu peux toucher un mot pour l’entendre!`,
  levels: {
    mild: { kid: 'Qui? Quoi? Où?', parent: 'Short story reading: literal questions (who, what, where, when).' },
    medium: { kid: 'Qui, quoi et dans quel ordre?', parent: 'Literal questions plus sequencing (first, next, last).' },
    spicy: { kid: 'Pourquoi? Sens des mots et titres', parent: 'Inference (why, how does she feel), vocabulary in context, best title, sequencing.' },
  },
  praise: ['Super lectrice! 📚', 'Bravo! ✏️', 'Tu as tout compris! 🌟', 'Quelle détective! 🔍'],
  doneTitles: ['Histoire terminée! 📚', 'Quelle lectrice! 🌟'],
  makeQuestion(level) { return storyQ(level); },
};
