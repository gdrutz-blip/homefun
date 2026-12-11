// GRADE 3 SCIENCE — Growth and Changes in Plants: Farrah's Chili Garden 🌶️ / Le potager à chili de Farrah
import { pick, sample, shuffle } from '../../../util.js';
import { wordQ, factQ } from '../../common.js';
import { sequence, card } from '../../../visuals.js';
import { FAMILY3 } from '../../../config.js';
import { L } from '../../../i18n.js';

const { kid: F, sister: M, uncle, uncleFr } = FAMILY3;
const BADGES = () => L(['🌶️ Chili garden!', '🌱 Grow, grow!', '🪴 Garden time!', '🐝 Busy bees!'], ['🌶️ Potager à chili!', '🌱 Pousse, pousse!', '🪴 Au jardin!', '🐝 Les abeilles!']);

const PARTS = () => ({
  roots: { n: L('roots', 'les racines'), job: L('soak up water and hold the plant in the soil', 'absorbent l’eau et tiennent la plante dans le sol') },
  stem: { n: L('stem', 'la tige'), job: L('holds the plant up and carries water to the leaves', 'tient la plante debout et transporte l’eau jusqu’aux feuilles') },
  leaves: { n: L('leaves', 'les feuilles'), job: L('use sunlight to make food for the plant', 'utilisent la lumière du soleil pour fabriquer la nourriture de la plante') },
  flower: { n: L('flower', 'la fleur'), job: L('makes seeds so new plants can grow', 'fabrique des graines pour que de nouvelles plantes poussent') },
  fruit: { n: L('fruit', 'le fruit'), job: L('protects the seeds inside it', 'protège les graines à l’intérieur') },
});

const EAT = () => [
  { e: '🥕', n: L('a carrot', 'une carotte'), p: 'roots' }, { e: '🥬', n: L('lettuce', 'la laitue'), p: 'leaves' },
  { e: '🥦', n: L('broccoli', 'le brocoli'), p: 'flower' }, { e: '🍎', n: L('an apple', 'une pomme'), p: 'fruit' },
  { e: '🍅', n: L('a tomato', 'une tomate'), p: 'fruit' }, { e: '🌶️', n: L('a chili pepper', 'un piment'), p: 'fruit' },
  { e: '🍓', n: L('a strawberry', 'une fraise'), p: 'fruit' }, { e: '🌿', n: L('celery', 'le céleri'), p: 'stem' },
  { e: '🫛', n: L('peas', 'les pois'), p: 'seeds' }, { e: '🌽', n: L('corn kernels', 'les grains de maïs'), p: 'seeds' },
  { e: '🫘', n: L('beans for chili', 'les haricots pour le chili'), p: 'seeds' },
  { e: '🥒', n: L('a cucumber', 'un concombre'), p: 'fruit' }, { e: '🎃', n: L('a pumpkin', 'une citrouille'), p: 'fruit' },
  { e: '🫑', n: L('a green pepper', 'un poivron vert'), p: 'fruit' }, { e: '🍠', n: L('a sweet potato', 'une patate douce'), p: 'roots' },
  { e: '🌻', n: L('sunflower seeds', 'des graines de tournesol'), p: 'seeds' },
];
const PART_LABEL = () => ({ roots: L('root', 'racine'), stem: L('stem', 'tige'), leaves: L('leaf', 'feuille'), flower: L('flower', 'fleur'), fruit: L('fruit', 'fruit'), seeds: L('seed', 'graine') });

function partJob() {
  const parts = PARTS();
  const k = pick(Object.keys(parts));
  return wordQ({
    key: `job-${k}`, badge: pick(BADGES()),
    text: L(`Which part of a plant ${parts[k].job}?`, `Quelle partie de la plante ${parts[k].job}?`),
    visual: card('<span class="big-emoji">🪴</span>'),
    options: sample(Object.keys(parts), 3, k).map((x) => ({ value: x, label: parts[x].n })),
    answer: k,
    hint: { text: L('Roots are underground, the stem holds it up, leaves catch sunlight, flowers make seeds, fruit protects seeds.', 'Les racines sont sous la terre, la tige tient la plante, les feuilles captent le soleil, les fleurs font des graines, le fruit protège les graines.') },
  });
}

function weEat() {
  const it = pick(EAT());
  const labels = PART_LABEL();
  return wordQ({
    key: `eat-${it.e}`, badge: L('🥗 Snack from the garden!', '🥗 Collation du jardin!'),
    text: L(`${F} picks ${it.n} for her chili. Which part of the plant is it?`, `${F} cueille ${it.n} pour son chili. Quelle partie de la plante est-ce?`),
    visual: card(`<span class="big-emoji">${it.e}</span>`),
    options: sample(Object.keys(labels), 3, it.p).map((x) => ({ value: x, label: labels[x] })),
    answer: it.p,
    hint: { text: L('If it has seeds inside, it is a fruit (even tomatoes and peppers!). Carrots grow underground, so they are roots.', 'S’il a des graines à l’intérieur, c’est un fruit (même la tomate et le piment!). Les carottes poussent sous la terre : ce sont des racines.') },
  });
}

function needs() {
  const real = L(['sunlight', 'water', 'air', 'soil with nutrients', 'space to grow'], ['la lumière du soleil', 'de l’eau', 'de l’air', 'un sol nutritif', 'de l’espace pour pousser']);
  const fake = pick(L(['candy', 'a blanket', 'music', 'a toy', 'a TV', 'a pillow'], ['des bonbons', 'une couverture', 'de la musique', 'un jouet', 'une télé', 'un oreiller']));
  return wordQ({
    key: `need-${fake}`, badge: pick(BADGES()),
    text: L('Which one is NOT something a plant needs to grow?', 'Lequel n’est PAS un besoin d’une plante?'),
    options: shuffle([...sample(real, 3), fake]),
    answer: fake,
    hint: { text: L('Plants need sunlight, water, air, good soil and space.', 'Les plantes ont besoin de soleil, d’eau, d’air, d’un bon sol et d’espace.') },
  });
}

function lifeCycle() {
  const stages = [['🫘', L('seed', 'graine')], ['🌱', L('sprout', 'pousse')], ['🪴', L('young plant', 'jeune plante')], ['🌼', L('flowering plant', 'plante en fleur')], ['🌶️', L('fruit with seeds', 'fruit avec graines')]];
  const blank = 1 + Math.floor(Math.random() * 4);
  const wrong = sample(stages.map((_, i) => i).filter((i) => i !== blank), 2);
  return {
    ...wordQ({
      key: `cycle-${blank}`, badge: L('🔄 Life cycle!', '🔄 Cycle de vie!'),
      text: L('This is the life cycle of a chili plant. What goes in the empty box?', 'Voici le cycle de vie d’un plant de piment. Qu’est-ce qui va dans la case vide?'),
      visual: sequence(stages.map((s) => `${s[0]}<small>${s[1]}</small>`), { blank, cls: 'words', jumps: '➜' }),
      options: shuffle([blank, ...wrong]).map((i) => ({ value: i, label: `${stages[i][0]} ${stages[i][1]}`, say: stages[i][1] })),
      answer: blank,
      hint: { text: L('Seed → sprout → young plant → flowers → fruit with new seeds… and it starts again!', 'Graine → pousse → jeune plante → fleurs → fruit avec de nouvelles graines… et ça recommence!') },
    }),
    revealSay: stages[blank][1],
  };
}

const SEEDS = () => [
  { e: '🌼', t: L('Dandelion seeds have fluffy parachutes. How do they travel?', 'Les graines de pissenlit ont des petits parachutes. Comment voyagent-elles?'), a: L('By the wind', 'Par le vent') },
  { e: '🍁', t: L(`The maple trees at ${uncle}'s cottage drop "helicopter" seeds that spin. How do they travel?`, `Les érables au chalet de ${uncleFr} laissent tomber des graines « hélicoptères ». Comment voyagent-elles?`), a: L('By the wind', 'Par le vent') },
  { e: '🐕', t: L('Burrs stick to a puppy’s fur and fall off later. How do these seeds travel?', 'Des graines qui piquent s’accrochent au poil d’un chiot. Comment voyagent-elles?'), a: L('By animals', 'Par les animaux') },
  { e: '🐦', t: L('A bird eats berries and drops the seeds far away. How do the seeds travel?', 'Un oiseau mange des petits fruits et laisse tomber les graines plus loin. Comment voyagent-elles?'), a: L('By animals', 'Par les animaux') },
  { e: '🐿️', t: L('A squirrel buries acorns and forgets some. How do these seeds travel?', 'Un écureuil enterre des glands et en oublie quelques-uns. Comment ces graines voyagent-elles?'), a: L('By animals', 'Par les animaux') },
  { e: '🏞️', t: L('Some seeds fall into a river and float downstream. How do they travel?', 'Des graines tombent dans une rivière et flottent plus loin. Comment voyagent-elles?'), a: L('By water', 'Par l’eau') },
  { e: '🌾', t: L('Milkweed pods burst open and fluffy seeds float off in the breeze. How do they travel?', 'Les cosses d’asclépiade s’ouvrent et les graines duveteuses s’envolent dans la brise. Comment voyagent-elles?'), a: L('By the wind', 'Par le vent') },
  { e: '🥥', t: L('A coconut falls into the ocean and floats to a new beach in Jamaica. How did it travel?', 'Une noix de coco tombe dans l’océan et flotte jusqu’à une plage de la Jamaïque. Comment a-t-elle voyagé?'), a: L('By water', 'Par l’eau') },
];

function seedTravel() {
  const s = pick(SEEDS());
  const all = [L('By the wind', 'Par le vent'), L('By animals', 'Par les animaux'), L('By water', 'Par l’eau')];
  return factQ({ ...s, o: all.filter((x) => x !== s.a), h: L('Seeds move by wind, water or animals so new plants can grow in new places.', 'Les graines voyagent par le vent, l’eau ou les animaux pour pousser à de nouveaux endroits.') }, { badge: L('🌬️ Seed travel!', '🌬️ Les graines voyagent!'), prefix: 'seed' });
}

const FACTS = () => [
  { e: '🌞', t: L(`${F} puts a plant by the window. After a week, it leans toward the window. Why?`, `${F} met une plante près de la fenêtre. Après une semaine, elle penche vers la fenêtre. Pourquoi?`), a: L('Plants grow toward light', 'Les plantes poussent vers la lumière'), o: [L('The plant is tired', 'La plante est fatiguée'), L('The wind pushed it', 'Le vent l’a poussée')], h: L('Leaves need sunlight to make food, so plants turn toward light.', 'Les feuilles ont besoin de soleil pour faire leur nourriture, alors la plante se tourne vers la lumière.') },
  { e: '🐝', t: L('Why are bees important for the chili garden?', 'Pourquoi les abeilles sont-elles importantes pour le potager?'), a: L('They carry pollen from flower to flower so fruit can grow', 'Elles transportent le pollen de fleur en fleur pour que les fruits poussent'), o: [L('They water the plants', 'Elles arrosent les plantes'), L('They eat the weeds', 'Elles mangent les mauvaises herbes')], h: L('Bees spread pollen. Pollen helps flowers turn into fruit with seeds.', 'Les abeilles transportent le pollen. Le pollen aide les fleurs à devenir des fruits.') },
  { e: '👕', t: L('Which of these comes from a plant?', 'Lequel vient d’une plante?'), a: L('A cotton T-shirt', 'Un t-shirt en coton'), o: [L('A glass marble', 'Une bille de verre'), L('A metal spoon', 'Une cuillère en métal')], h: L('Cotton grows on a plant! Wood, paper and many foods come from plants too.', 'Le coton pousse sur une plante! Le bois, le papier et beaucoup d’aliments viennent aussi des plantes.') },
  { e: '🌳', t: L('What do plants give off that people and animals need to breathe?', 'Que donnent les plantes dont les humains et les animaux ont besoin pour respirer?'), a: L('Oxygen', 'L’oxygène'), o: [L('Smoke', 'De la fumée'), L('Sand', 'Du sable')], h: L('Leaves make oxygen while they make food.', 'Les feuilles fabriquent de l’oxygène quand elles font leur nourriture.') },
  { e: '🍂', t: L(`In the fall at ${uncle}'s cottage, why do maple leaves change colour and fall off?`, `À l’automne au chalet de ${uncleFr}, pourquoi les feuilles d’érable changent-elles de couleur et tombent-elles?`), a: L('The tree gets ready for winter', 'L’arbre se prépare pour l’hiver'), o: [L('The tree is sick', 'L’arbre est malade'), L('Squirrels pull them off', 'Les écureuils les arrachent')], h: L('Less sunlight and cold weather mean the tree rests for winter.', 'Moins de soleil et le froid : l’arbre se repose pour l’hiver.') },
  { e: '🌵', t: L('A cactus has thick stems that store water. Where does it live?', 'Un cactus a des tiges épaisses qui gardent l’eau. Où vit-il?'), a: L('In a hot, dry desert', 'Dans un désert chaud et sec'), o: [L('In a pond', 'Dans un étang'), L('Under the snow', 'Sous la neige')], h: L('Storing water helps plants live where it rarely rains.', 'Garder de l’eau aide la plante à vivre là où il pleut peu.') },
  { e: '🌽', t: L('The Haudenosaunee grow the “Three Sisters” together. What are they?', 'Les Haudenosaunee cultivent les « Trois Sœurs » ensemble. Quelles sont-elles?'), a: L('Corn, beans and squash', 'Le maïs, les haricots et la courge'), o: [L('Apples, pears and plums', 'Les pommes, les poires et les prunes'), L('Roses, tulips and daisies', 'Les roses, les tulipes et les marguerites')], h: L('Many First Nations plant corn, beans and squash together because the three plants help each other grow.', 'Plusieurs Premières Nations plantent le maïs, les haricots et la courge ensemble parce que ces trois plantes s’entraident.') },
  { e: '🫘', t: L('In the Three Sisters garden, how does the tall corn help the beans?', 'Dans le jardin des Trois Sœurs, comment le maïs aide-t-il les haricots?'), a: L('The bean vines climb up the corn stalks', 'Les haricots grimpent le long des tiges de maïs'), o: [L('The corn waters the beans', 'Le maïs arrose les haricots'), L('The corn eats the bugs', 'Le maïs mange les insectes')], h: L('Corn is like a pole for the beans to climb, and the beans add nutrients to the soil.', 'Le maïs sert de tuteur aux haricots, et les haricots ajoutent des nutriments au sol.') },
  { e: '🎃', t: L('Big, prickly squash leaves cover the ground in the Three Sisters garden. How does that help?', 'Les grandes feuilles piquantes de la courge couvrent le sol du jardin des Trois Sœurs. Comment ça aide?'), a: L('They shade the soil, keep it damp and block weeds', 'Elles gardent le sol humide et à l’ombre et bloquent les mauvaises herbes'), o: [L('They make the corn shorter', 'Elles rendent le maïs plus petit'), L('They make it rain', 'Elles font pleuvoir')], h: L('Shade keeps water in the soil, and the prickly leaves keep some hungry animals away.', 'L’ombre garde l’eau dans le sol, et les feuilles piquantes éloignent certains animaux affamés.') },
  { e: '🛶', t: L('The Anishinaabe made canoes covered with the bark of which tree?', 'Les Anishinaabe faisaient des canots recouverts de l’écorce de quel arbre?'), a: L('The birch tree', 'Le bouleau'), o: [L('The palm tree', 'Le palmier'), L('The banana tree', 'Le bananier')], h: L('Birch bark is light and waterproof, so it is great for canoes and baskets.', 'L’écorce de bouleau est légère et imperméable : parfaite pour les canots et les paniers.') },
  { e: '🌿', t: L('Aloe vera gel soothes a sunburn. Which part of the plant does it come from?', 'Le gel d’aloès soulage les coups de soleil. De quelle partie de la plante vient-il?'), a: L('The leaves', 'Les feuilles'), o: [L('The flowers', 'Les fleurs'), L('The seeds', 'Les graines')], h: L('Aloe has thick, juicy leaves full of gel. Many medicines and remedies come from plants.', 'L’aloès a des feuilles épaisses pleines de gel. Beaucoup de médicaments et de remèdes viennent des plantes.') },
  { e: '🦋', t: L('Which of these animals is also a pollinator, like a bee?', 'Lequel de ces animaux est aussi un pollinisateur, comme l’abeille?'), a: L('A butterfly', 'Un papillon'), o: [L('A fish', 'Un poisson'), L('A turtle', 'Une tortue')], h: L('Butterflies, moths, hummingbirds and bees all carry pollen from flower to flower.', 'Les papillons, les papillons de nuit, les colibris et les abeilles transportent le pollen de fleur en fleur.') },
  { e: '🌸', t: L(`${F}'s family plants wildflowers in their Richmond Hill backyard. How does this help?`, `La famille de ${F} plante des fleurs sauvages dans sa cour à Richmond Hill. À quoi ça sert?`), a: L('It gives food to bees and butterflies', 'À nourrir les abeilles et les papillons'), o: [L('It scares away the birds', 'À faire peur aux oiseaux'), L('It turns the grass blue', 'À rendre le gazon bleu')], h: L('Pollinators feed on flowers. Helping pollinators helps our fruits and vegetables grow.', 'Les pollinisateurs se nourrissent dans les fleurs. Les aider, c’est aider nos fruits et légumes à pousser.') },
  { e: '🧪', t: L(`${F} tests if light helps beans grow: one pot in the sun, one in the dark. What must stay the SAME?`, `${F} vérifie si la lumière aide les haricots : un pot au soleil, un dans le noir. Qu’est-ce qui doit rester PAREIL?`), a: L('The water, soil and kind of seed', 'L’eau, le sol et la sorte de graine'), o: [L('The amount of light', 'La quantité de lumière'), L('Nothing, everything should change', 'Rien, tout doit changer')], h: L('In a fair test, you change only one thing (here, the light) and keep everything else the same.', 'Dans un test équitable, on change une seule chose (ici, la lumière) et on garde tout le reste pareil.') },
  { e: '🌲', t: L('Why is it important to plant new trees when old ones are cut down?', 'Pourquoi est-ce important de planter de nouveaux arbres quand on en coupe?'), a: L('Trees give us oxygen, shade and homes for animals', 'Les arbres donnent de l’oxygène, de l’ombre et des abris aux animaux'), o: [L('Trees make the air dirty', 'Les arbres salissent l’air'), L('So there will be fewer birds', 'Pour qu’il y ait moins d’oiseaux')], h: L('Plants clean the air, hold the soil in place and give animals food and shelter.', 'Les plantes purifient l’air, retiennent le sol et donnent de la nourriture et un abri aux animaux.') },
  { e: '🐇', t: L(`Rabbits keep nibbling the beans in ${F}'s garden. What is the BEST way to protect them?`, `Des lapins grignotent les haricots du potager de ${F}. Quelle est la MEILLEURE façon de les protéger?`), a: L('Put a small fence around the garden', 'Mettre une petite clôture autour du potager'), o: [L('Paint the beans blue', 'Peindre les haricots en bleu'), L('Stop watering the beans', 'Arrêter d’arroser les haricots')], h: L('A fence keeps hungry animals out without hurting them. Caring for plants means protecting them.', 'Une clôture garde les animaux affamés dehors sans leur faire de mal. Prendre soin des plantes, c’est aussi les protéger.') },
];

const MILD_FACTS = () => [
  { e: '🌱', t: L('What do we call a tiny new plant that just came out of its seed?', 'Comment appelle-t-on la petite plante qui vient de sortir de sa graine?'), a: L('A sprout', 'Une pousse'), o: [L('A pine cone', 'Une pomme de pin'), L('A pebble', 'Un caillou')], h: L('A seed sprouts into a tiny plant, which keeps growing bigger.', 'Une graine germe et devient une petite pousse, qui continue de grandir.') },
  { e: '🌼', t: L('The colourful parts of a flower are called…', 'Les parties colorées d’une fleur s’appellent…'), a: L('Petals', 'Les pétales'), o: [L('Roots', 'Les racines'), L('Bark', 'L’écorce')], h: L('Bright petals help bees and butterflies find the flower.', 'Les pétales colorés aident les abeilles et les papillons à trouver la fleur.') },
  { e: '🥜', t: L('What is hiding inside a seed?', 'Qu’est-ce qui se cache dans une graine?'), a: L('A tiny baby plant and its food', 'Une minuscule plante et sa nourriture'), o: [L('A little bug', 'Un petit insecte'), L('Just air', 'Seulement de l’air')], h: L('A seed holds a tiny plant plus stored food to help it start growing.', 'Une graine contient une plante minuscule et de la nourriture pour l’aider à commencer à pousser.') },
  { e: '🍃', t: L('How do green plants get their food?', 'Comment les plantes vertes obtiennent-elles leur nourriture?'), a: L('They make it in their leaves using sunlight', 'Elles la fabriquent dans leurs feuilles grâce au soleil'), o: [L('They buy it at the store', 'Elles l’achètent à l’épicerie'), L('They eat bread', 'Elles mangent du pain')], h: L('Leaves use sunlight, air and water to make food for the plant.', 'Les feuilles utilisent le soleil, l’air et l’eau pour fabriquer la nourriture de la plante.') },
  { e: '🌳', t: L('Is a tree a plant?', 'Un arbre est-il une plante?'), a: L('Yes, a tree is a big plant', 'Oui, un arbre est une grande plante'), o: [L('No, it is a rock', 'Non, c’est une roche'), L('No, it is an animal', 'Non, c’est un animal')], h: L('Trees have roots, a stem (the trunk), leaves and seeds, just like other plants.', 'Les arbres ont des racines, une tige (le tronc), des feuilles et des graines, comme les autres plantes.') },
  { e: '🥀', t: L(`${F} forgets to water her chili plant for two weeks. What will happen?`, `${F} oublie d’arroser son plant de piment pendant deux semaines. Qu’arrivera-t-il?`), a: L('It will wilt and droop', 'Il va se faner et pencher'), o: [L('It will grow faster', 'Il va pousser plus vite'), L('It will turn into a cactus', 'Il va se transformer en cactus')], h: L('Plants need water to stay firm and grow. Without water, they droop and dry out.', 'Les plantes ont besoin d’eau pour rester fermes et pousser. Sans eau, elles penchent et sèchent.') },
  { e: '🌑', t: L('A plant is left in a dark closet for two weeks. What happens to it?', 'On laisse une plante dans un placard sombre pendant deux semaines. Que lui arrive-t-il?'), a: L('It turns pale and weak', 'Elle devient pâle et faible'), o: [L('It turns bright green', 'Elle devient d’un vert vif'), L('It grows big fruit', 'Elle fait de gros fruits')], h: L('Without light, leaves cannot make food, so the plant gets pale and weak.', 'Sans lumière, les feuilles ne peuvent pas fabriquer de nourriture : la plante devient pâle et faible.') },
  { e: '🟫', t: L('What does soil give a plant?', 'Qu’est-ce que le sol donne à une plante?'), a: L('Nutrients and a place for roots to grow', 'Des nutriments et une place pour ses racines'), o: [L('Sunlight', 'La lumière du soleil'), L('Bright colours', 'Des couleurs vives')], h: L('Healthy soil has nutrients, like vitamins for plants, and it holds the roots.', 'Un sol en santé contient des nutriments, comme des vitamines pour les plantes, et il tient les racines.') },
  { e: '🪴', t: L('Where do roots usually grow?', 'Où poussent habituellement les racines?'), a: L('Under the ground', 'Sous la terre'), o: [L('On top of the flowers', 'Sur les fleurs'), L('In the clouds', 'Dans les nuages')], h: L('Roots grow down into the soil to find water and hold the plant tight.', 'Les racines poussent dans le sol pour trouver de l’eau et bien tenir la plante.') },
  { e: '🌻', t: L('Are plants living things?', 'Les plantes sont-elles des êtres vivants?'), a: L('Yes, they grow, need food and water, and make new plants', 'Oui : elles grandissent, se nourrissent et font de nouvelles plantes'), o: [L('No, they never change', 'Non, elles ne changent jamais'), L('Only when they have flowers', 'Seulement quand elles ont des fleurs')], h: L('Living things grow, need food, water and air, and make more of their kind.', 'Les êtres vivants grandissent, ont besoin de nourriture, d’eau et d’air, et se reproduisent.') },
  { e: '🫘', t: L(`${M} plants ten bean seeds in one tiny cup. What problem will they have?`, `${M} sème dix graines de haricot dans un tout petit pot. Quel problème vont-elles avoir?`), a: L('Not enough space to grow', 'Pas assez d’espace pour pousser'), o: [L('Too much space', 'Trop d’espace'), L('They will feel lonely', 'Elles vont se sentir seules')], h: L('Crowded plants fight for water, light and nutrients, so each one grows less.', 'Les plantes tassées se disputent l’eau, la lumière et les nutriments, alors chacune pousse moins.') },
  { e: '🍃', t: L('What colour are most leaves in the summer?', 'De quelle couleur sont la plupart des feuilles en été?'), a: L('Green', 'Vertes'), o: [L('Blue', 'Bleues'), L('Purple', 'Violettes')], h: L('Leaves are green because of chlorophyll, which helps them catch sunlight.', 'Les feuilles sont vertes grâce à la chlorophylle, qui les aide à capter la lumière du soleil.') },
  { e: '🌰', t: L('An acorn is the seed of which tree?', 'Le gland est la graine de quel arbre?'), a: L('An oak tree', 'Le chêne'), o: [L('A maple tree', 'L’érable'), L('A palm tree', 'Le palmier')], h: L('Squirrels bury acorns. A forgotten acorn can grow into a new oak!', 'Les écureuils enterrent des glands. Un gland oublié peut devenir un nouveau chêne!') },
  { e: '🚿', t: L('What is the best way to water a potted plant?', 'Quelle est la meilleure façon d’arroser une plante en pot?'), a: L('Give it some water when the soil feels dry', 'L’arroser un peu quand la terre est sèche'), o: [L('Pour juice on it', 'Lui verser du jus'), L('Fill the pot to the top every hour', 'Remplir le pot à ras bord chaque heure')], h: L('Too little water dries a plant out, but too much can rot its roots.', 'Trop peu d’eau dessèche la plante, mais trop d’eau peut faire pourrir ses racines.') },
  { e: '🪵', t: L('The trunk of a tree is really a big, woody…', 'Le tronc d’un arbre, c’est en fait une grosse…'), a: L('Stem', 'Tige'), o: [L('Flower', 'Fleur'), L('Seed', 'Graine')], h: L('Like a stem, a trunk holds the tree up and carries water from the roots to the leaves.', 'Comme une tige, le tronc tient l’arbre debout et transporte l’eau des racines aux feuilles.') },
];

const MED_FACTS = () => [
  { e: '💧', t: L('What does a seed need to start sprouting?', 'De quoi une graine a-t-elle besoin pour germer?'), a: L('Water and warmth', 'De l’eau et de la chaleur'), o: [L('Snow and ice', 'De la neige et de la glace'), L('Bright paint', 'De la peinture')], h: L('Most seeds wake up and sprout when they get water and warm temperatures.', 'La plupart des graines se réveillent et germent quand elles ont de l’eau et de la chaleur.') },
  { e: '🌱', t: L('When a seed sprouts, what usually grows out first?', 'Quand une graine germe, qu’est-ce qui sort en premier?'), a: L('A tiny root', 'Une petite racine'), o: [L('A flower', 'Une fleur'), L('A fruit', 'Un fruit')], h: L('The root comes out first and grows down to find water. Then the shoot grows up.', 'La racine sort en premier et pousse vers le bas pour trouver de l’eau. Ensuite, la tige pousse vers le haut.') },
  { e: '🌼', t: L('In a plant’s life cycle, what comes right after the flower?', 'Dans le cycle de vie d’une plante, qu’est-ce qui vient juste après la fleur?'), a: L('A fruit with seeds', 'Un fruit avec des graines'), o: [L('A sprout', 'Une pousse'), L('Bare roots', 'Des racines seules')], h: L('After a flower is pollinated, it turns into a fruit that holds new seeds.', 'Une fois pollinisée, la fleur devient un fruit qui contient de nouvelles graines.') },
  { e: '🔁', t: L('Why do we call it a life CYCLE?', 'Pourquoi parle-t-on d’un CYCLE de vie?'), a: L('The seeds grow into new plants, so it starts over', 'Les graines deviennent de nouvelles plantes, alors ça recommence'), o: [L('Plants ride bicycles', 'Les plantes font du vélo'), L('Plants only live for one day', 'Les plantes vivent un seul jour')], h: L('A cycle goes around in a circle: seed, plant, flower, fruit, then new seeds.', 'Un cycle tourne en rond : graine, plante, fleur, fruit, puis de nouvelles graines.') },
  { e: '🍁', t: L('Which food do we get from the sap of a tree?', 'Quel aliment fait-on avec la sève d’un arbre?'), a: L('Maple syrup', 'Le sirop d’érable'), o: [L('Ketchup', 'Le ketchup'), L('Cheese', 'Le fromage')], h: L('In early spring, maple sap is boiled down to make syrup. Indigenous peoples were the first to do this.', 'Au début du printemps, on fait bouillir la sève d’érable pour faire du sirop. Les peuples autochtones ont été les premiers à le faire.') },
  { e: '🍞', t: L('Bread and pasta are made from the seeds of which plant?', 'Le pain et les pâtes sont faits avec les graines de quelle plante?'), a: L('Wheat', 'Le blé'), o: [L('Roses', 'Les roses'), L('Pine trees', 'Les pins')], h: L('Wheat seeds (grains) are ground into flour to make bread and pasta.', 'On moud les grains de blé pour faire la farine du pain et des pâtes.') },
  { e: '🍅', t: L('Frost kills the tomato plants in the fall. How can new ones grow next year?', 'Le gel tue les plants de tomates à l’automne. Comment en faire pousser l’an prochain?'), a: L('From the seeds the plants made', 'Avec les graines que les plants ont produites'), o: [L('From the snow', 'Avec la neige'), L('The old plants wake up', 'Les vieux plants vont se réveiller')], h: L('Plants that live for one season leave seeds behind. The seeds start the life cycle again.', 'Les plantes qui vivent une seule saison laissent des graines. Les graines recommencent le cycle de vie.') },
  { e: '📏', t: L('How do plants change as they grow?', 'Comment une plante change-t-elle en grandissant?'), a: L('They get taller and grow more leaves', 'Elle devient plus haute et a plus de feuilles'), o: [L('They shrink back into seeds', 'Elle redevient une graine'), L('They turn into animals', 'Elle devient un animal')], h: L('As a plant grows, its stem gets longer and thicker and it makes more leaves.', 'En grandissant, la tige s’allonge et grossit, et la plante fait plus de feuilles.') },
  { e: '🌸', t: L('What is pollen?', 'Qu’est-ce que le pollen?'), a: L('A yellow powder made by flowers', 'Une poudre jaune faite par les fleurs'), o: [L('Plant food we add to the soil', 'De l’engrais qu’on met dans le sol'), L('A kind of rain', 'Une sorte de pluie')], h: L('Pollen moves from flower to flower so the flowers can make seeds.', 'Le pollen passe de fleur en fleur pour que les fleurs puissent faire des graines.') },
  { e: '🌿', t: L(`${F} measures her bean plant every Monday. What will she most likely see?`, `${F} mesure son plant de haricot chaque lundi. Que va-t-elle probablement voir?`), a: L('It gets a bit taller each week', 'Il est un peu plus haut chaque semaine'), o: [L('It shrinks each week', 'Il rapetisse chaque semaine'), L('It never changes', 'Il ne change jamais')], h: L('Plants grow a little at a time. Measuring each week shows how they change.', 'Les plantes poussent petit à petit. Mesurer chaque semaine montre comment elles changent.') },
];

function mildFact() {
  return factQ(pick(MILD_FACTS()), { badge: pick(BADGES()), prefix: 'pa' });
}

function medFact() {
  return factQ(pick(MED_FACTS()), { badge: pick(BADGES()), prefix: 'pm' });
}

function fact() {
  return factQ(pick(FACTS()), { badge: pick(BADGES()), prefix: 'pf' });
}

export default {
  id: 'plants',
  emoji: '🌱',
  theme: 'garden',
  color: '#2e7d32',
  get title() { return L(`${F}'s Chili Garden`, `Le potager à chili de ${F}`); },
  get skill() { return L('Plants grow & change', 'La croissance des plantes'); },
  get blurb() { return L('Grow tomatoes, peppers and beans for the best chili ever!', 'Fais pousser tomates, piments et haricots pour le meilleur chili!'); },
  get intro() {
    return L(`${F} is growing a garden so she can make the best chili ever! Help her learn how plants grow and change.`,
      `${F} fait pousser un potager pour préparer le meilleur chili! Aide-la à découvrir comment les plantes poussent et changent.`);
  },
  get levels() {
    return {
      mild: { kid: L('Plant parts and needs', 'Parties et besoins des plantes'), parent: 'Parts of a plant and their jobs; what plants need to grow; seeds, sprouts and plants as living things; caring for plants (water, space, light).' },
      medium: { kid: L('Life cycles and plants we eat', 'Cycle de vie et plantes qu’on mange'), parent: 'Plant life cycle and germination; how plants change as they grow; pollen; which part of the plant we eat (root, stem, leaf, flower, fruit, seed); foods from plants (wheat, maple syrup).' },
      spicy: { kid: L('Seeds, bees and plant facts', 'Graines, abeilles et plantes'), parent: 'Seed dispersal, pollination and pollinators, plants growing toward light, adaptations, how people use plants (food, medicine, materials), Indigenous uses of plants (Three Sisters, birch bark), fair tests, caring for plants and the environment.' },
    };
  },
  get praise() { return L(['Growing strong! 🌱', 'Spicy smart! 🌶️', 'Bloomin’ great! 🌼'], ['Ça pousse! 🌱', 'Piquante et brillante! 🌶️', 'En pleine floraison! 🌼']); },
  get doneTitles() { return L(['Harvest time! 🌶️', 'Green thumb! 🌱'], ['C’est la récolte! 🌶️', 'Tu as le pouce vert! 🌱']); },
  makeQuestion(level) {
    if (level === 'mild') return pick([partJob, needs, mildFact, mildFact])();
    if (level === 'medium') return pick([lifeCycle, weEat, weEat, partJob, medFact, medFact])();
    return pick([seedTravel, fact, fact, fact, weEat])();
  },
};

