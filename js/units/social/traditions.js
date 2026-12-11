// SOCIAL STUDIES — Changing Family and Community Traditions: Family Celebrations 🎉 / Les fêtes en famille
import { pick, sample, shuffle } from '../../util.js';
import { wordQ, emojiQ, factQ } from '../common.js';
import { card } from '../../visuals.js';
import { FAMILY } from '../../config.js';
import { L } from '../../i18n.js';

const { kid: M, bigSister: F, baby: G } = FAMILY;

const CELEB = {
  birthday: { e: '🎂', n: ['a birthday', 'un anniversaire'], season: null },
  halloween: { e: '🎃', n: ['Halloween', "l'Halloween"], season: 'fall', month: 10 },
  christmas: { e: '🎄', n: ['Christmas', 'Noël'], season: 'winter', month: 12 },
  diwali: { e: '🪔', n: ['Diwali', 'Diwali'], season: 'fall' },
  lunar: { e: '🧧', n: ['Lunar New Year', 'le Nouvel An lunaire'], season: 'winter' },
  hanukkah: { e: '🕎', n: ['Hanukkah', 'Hanoukka'], season: 'winter' },
  canada: { e: '🍁', n: ['Canada Day', 'la fête du Canada'], season: 'summer', month: 7 },
  thanks: { e: '🦃', n: ['Thanksgiving', "l'Action de grâce"], season: 'fall', month: 10 },
  eid: { e: '🌙', n: ['Eid al-Fitr', "l'Aïd al-Fitr"] },
  valentine: { e: '💝', n: ["Valentine's Day", 'la Saint-Valentin'], season: 'winter', month: 2 },
  earth: { e: '🌎', n: ['Earth Day', 'le Jour de la Terre'], season: 'spring', month: 4 },
  newyear: { e: '🎆', n: ["New Year's Day", 'le jour de l’An'], season: 'winter', month: 1 },
  kwanzaa: { e: '🕯️', n: ['Kwanzaa', 'Kwanzaa'], season: 'winter' },
  mothers: { e: '💐', n: ["Mother's Day", 'la fête des Mères'], season: 'spring', month: 5 },
  remembrance: { e: '🎖️', n: ['Remembrance Day', 'le jour du Souvenir'], season: 'fall', month: 11, noPic: true },
  fathers: { e: '👔', n: ["Father's Day", 'la fête des Pères'], month: 6, noPic: true },
};
// Celebrations with a clear picture symbol (used for the picture-matching questions).
const PIC = Object.keys(CELEB).filter((k) => !CELEB[k].noPic);
const cn = (k) => L(...CELEB[k].n);

const SEASONS = { winter: ['winter', "l'hiver"], spring: ['spring', 'le printemps'], summer: ['summer', "l'été"], fall: ['fall', "l'automne"] };
const MONTHS = [null, ['January', 'janvier'], ['February', 'février'], ['March', 'mars'], ['April', 'avril'], ['May', 'mai'], ['June', 'juin'],
  ['July', 'juillet'], ['August', 'août'], ['September', 'septembre'], ['October', 'octobre'], ['November', 'novembre'], ['December', 'décembre']];

const SYMBOL_FACTS = () => ({
  birthday: L('Birthdays have cake and candles!', "Les anniversaires ont un gâteau et des bougies!"),
  halloween: L('Halloween has jack-o’-lanterns and costumes.', "L'Halloween a des citrouilles et des costumes."),
  christmas: L('Many families decorate a tree at Christmas.', 'Beaucoup de familles décorent un sapin à Noël.'),
  diwali: L('Diwali is a festival of lights. Families light little oil lamps called diyas.', 'Diwali est une fête des lumières. Les familles allument de petites lampes appelées diyas.'),
  lunar: L('At Lunar New Year, children often get red envelopes with money for good luck.', 'Au Nouvel An lunaire, les enfants reçoivent souvent des enveloppes rouges pour la chance.'),
  hanukkah: L('At Hanukkah, families light candles on a menorah for eight nights.', 'À Hanoukka, les familles allument les bougies d’une ménorah pendant huit soirs.'),
  canada: L('Canada Day has maple leaf flags and fireworks on July 1.', 'La fête du Canada a des drapeaux à la feuille d’érable et des feux d’artifice le 1er juillet.'),
  thanks: L('At Thanksgiving, families share a big meal and say what they are thankful for.', "À l'Action de grâce, les familles partagent un grand repas et disent merci."),
  eid: L('Eid al-Fitr starts when the new crescent moon is seen.', "L'Aïd al-Fitr commence quand on voit le nouveau croissant de lune."),
  valentine: L("Valentine's Day has hearts and cards for people we love.", 'La Saint-Valentin a des cœurs et des cartes pour les gens qu’on aime.'),
  earth: L('On Earth Day, people help take care of our planet.', 'Le Jour de la Terre, on prend soin de notre planète.'),
  newyear: L("On New Year's Day we start a brand new year!", 'Le jour de l’An, on commence une nouvelle année!'),
  kwanzaa: L('Kwanzaa lasts seven days, from December 26 to January 1. Families light candles on a kinara.', 'Kwanzaa dure sept jours, du 26 décembre au 1er janvier. Les familles allument les bougies d’une kinara.'),
  mothers: L("On Mother's Day in May, many kids give their mom flowers or a card.", 'À la fête des Mères, en mai, beaucoup d’enfants offrent des fleurs ou une carte à leur maman.'),
  remembrance: L('On Remembrance Day, people wear poppies and remember soldiers.', 'Le jour du Souvenir, on porte un coquelicot et on se souvient des soldats.'),
  fathers: L("Father's Day is in June. Many kids make a card for their dad.", 'La fête des Pères est en juin. Beaucoup d’enfants font une carte pour leur papa.'),
});

function symbolQ() {
  const k = pick(PIC);
  const others = sample(PIC.filter((x) => x !== k), 3);
  return emojiQ({
    key: `sym-${k}`, badge: L('🎉 Party time!', '🎉 C’est la fête!'),
    text: L(`Which picture goes with ${cn(k)}?`, `Quelle image va avec ${cn(k)}?`),
    options: shuffle([k, ...others]).map((x) => ({ value: x, e: CELEB[x].e, say: cn(x) })),
    answer: k,
    revealSay: cn(k),
    hint: { text: SYMBOL_FACTS()[k] },
  });
}

function nameQ() {
  const k = pick(PIC);
  const others = sample(PIC.filter((x) => x !== k), 2);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  return wordQ({
    key: `celname-${k}`, badge: L('🎉 Party time!', '🎉 C’est la fête!'),
    text: L('Which celebration is this?', 'Quelle fête est-ce?'),
    visual: card(`<span class="big-emoji">${CELEB[k].e}</span>`),
    options: shuffle([k, ...others]).map((x) => ({ value: x, label: cap(cn(x)) })),
    answer: k,
    hint: { text: SYMBOL_FACTS()[k] },
  });
}

function seasonQ() {
  const k = pick(Object.keys(CELEB).filter((x) => CELEB[x].season && CELEB[x].month));
  return wordQ({
    key: `season-${k}`, badge: L('📅 Calendar!', '📅 Le calendrier!'),
    text: L(`In which season is ${cn(k)}?`, `En quelle saison est ${cn(k)}?`),
    visual: card(`<span class="big-emoji">${CELEB[k].e}</span>`),
    options: Object.keys(SEASONS).map((s) => ({ value: s, label: L(...SEASONS[s]) })),
    answer: CELEB[k].season,
    hint: { text: L(`${cn(k)} is in ${MONTHS[CELEB[k].month][0]}.`, `${cn(k).charAt(0).toUpperCase() + cn(k).slice(1)} est en ${MONTHS[CELEB[k].month][1]}.`) },
  });
}

function monthQ() {
  const k = pick(Object.keys(CELEB).filter((x) => CELEB[x].month));
  const m = CELEB[k].month;
  const opts = shuffle([m, ...sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((x) => x !== m), 2)]);
  return wordQ({
    key: `month-${k}`, badge: L('📅 Calendar!', '📅 Le calendrier!'),
    text: L(`In which month is ${cn(k)}?`, `En quel mois est ${cn(k)}?`),
    visual: card(`<span class="big-emoji">${CELEB[k].e}</span>`),
    options: opts.map((x) => ({ value: x, label: L(...MONTHS[x]) })),
    answer: m,
    hint: { text: L(`Think about the weather at ${cn(k)}. Is it cold, warm or hot?`, `Pense à la météo pendant cette fête. Fait-il froid, doux ou chaud?`) },
  });
}

const MILD_FACTS = () => [
  { e: '🎉', t: L('What is a celebration?', 'Qu’est-ce qu’une célébration?'), a: L('A special time when people get together to have fun or remember', 'Un moment spécial où les gens se réunissent pour s’amuser ou se souvenir'), o: [L('A math test', 'Un test de maths'), L('A chore, like cleaning your room', 'Une corvée, comme ranger ta chambre')], h: L('Birthdays, holidays and festivals are all celebrations.', 'Les anniversaires, les jours de fête et les festivals sont tous des célébrations.') },
  { e: '🍁', t: L('On Canada Day, which colours do many people wear?', 'À la fête du Canada, quelles couleurs beaucoup de gens portent-ils?'), a: L('Red and white', 'Rouge et blanc'), o: [L('Purple and orange', 'Mauve et orange'), L('Green and brown', 'Vert et brun')], h: L('Canada’s flag is red and white, with a maple leaf.', 'Le drapeau du Canada est rouge et blanc, avec une feuille d’érable.') },
  { e: '🕊️', t: L('Before Remembrance Day, many Canadians wear a red flower on their coat. Which flower?', 'Avant le jour du Souvenir, beaucoup de Canadiens portent une fleur rouge sur leur manteau. Laquelle?'), a: L('A poppy', 'Un coquelicot'), o: [L('A sunflower', 'Un tournesol'), L('A tulip', 'Une tulipe')], h: L('The poppy helps us remember the soldiers who served in wars.', 'Le coquelicot nous aide à nous souvenir des soldats qui ont servi pendant les guerres.') },
  { e: '🧧', t: L('At Lunar New Year, which colour is used for good luck?', 'Au Nouvel An lunaire, quelle couleur porte chance?'), a: L('Red', 'Le rouge'), o: [L('Grey', 'Le gris'), L('Brown', 'Le brun')], h: L('Red lanterns, red decorations and red envelopes bring good wishes.', 'Les lanternes rouges, les décorations rouges et les enveloppes rouges apportent de bons vœux.') },
  { e: '🕎', t: L('How many nights does Hanukkah last?', 'Combien de soirs dure Hanoukka?'), a: L('Eight nights', 'Huit soirs'), o: [L('One night', 'Un soir'), L('One hundred nights', 'Cent soirs')], h: L('Each night, one more candle is lit on the menorah.', 'Chaque soir, on allume une bougie de plus sur la ménorah.') },
  { e: '🌙', t: L('At Eid al-Fitr, what do many Muslim families do?', 'À l’Aïd al-Fitr, que font beaucoup de familles musulmanes?'), a: L('Pray, visit family and share special food', 'Elles prient, visitent la famille et partagent des plats spéciaux'), o: [L('Carve pumpkins', 'Elles sculptent des citrouilles'), L('Stay in bed all day', 'Elles restent au lit toute la journée')], h: L('Eid is a happy day. People often say “Eid Mubarak!” to each other.', 'L’Aïd est une journée joyeuse. On se dit souvent « Aïd Moubarak! ».') },
  { e: '🥁', t: L('At a powwow, many First Nations people…', 'À un pow-wow, beaucoup de membres des Premières Nations…'), a: L('Sing, drum and dance together', 'Chantent, jouent du tambour et dansent ensemble'), o: [L('Build snowmen', 'Font des bonshommes de neige'), L('Play video games', 'Jouent à des jeux vidéo')], h: L('The big drum is like a heartbeat. Visitors can come and watch respectfully.', 'Le grand tambour est comme un battement de cœur. Les visiteurs peuvent venir regarder avec respect.') },
  { e: '🎂', t: L('Which song do we often sing at a birthday party?', 'Quelle chanson chante-t-on souvent à une fête d’anniversaire?'), a: L('“Happy Birthday”', '« Bonne fête »'), o: [L('“O Canada”', '« Ô Canada »'), L('“Jingle Bells”', '« Vive le vent »')], h: L('We sing to the birthday person before they blow out the candles.', 'On chante pour la personne fêtée avant qu’elle souffle les bougies.') },
  { e: '🦃', t: L('Thanksgiving is a time to…', 'L’Action de grâce, c’est un moment pour…'), a: L('Give thanks for food, family and friends', 'Dire merci pour la nourriture, la famille et les amis'), o: [L('Hide chocolate eggs', 'Cacher des œufs en chocolat'), L('Dress up in costumes', 'Se déguiser')], h: L('In Canada, Thanksgiving is in October, after the harvest.', 'Au Canada, l’Action de grâce est en octobre, après les récoltes.') },
  { e: '🎄', t: L('Many families who celebrate Christmas…', 'Beaucoup de familles qui fêtent Noël…'), a: L('Decorate a tree and give gifts', 'Décorent un sapin et donnent des cadeaux'), o: [L('Carve pumpkins', 'Sculptent des citrouilles'), L('Fly kites in the snow', 'Font voler des cerfs-volants dans la neige')], h: L('Christmas is on December 25. Many Christians also go to church.', 'Noël est le 25 décembre. Beaucoup de chrétiens vont aussi à l’église.') },
];

const SPICY_FACTS = () => [
  { e: '🌍', t: L('Many families in Ontario came from other countries. What often happens to their traditions?', 'Beaucoup de familles de l’Ontario viennent d’autres pays. Qu’arrive-t-il souvent à leurs traditions?'), a: L('They bring them here and share them', 'Elles les apportent ici et les partagent'), o: [L('They must forget them', 'Elles doivent les oublier'), L('They all turn into hockey', 'Elles deviennent toutes du hockey')], h: L('Newcomers bring celebrations, foods and languages that make our communities richer.', 'Les nouveaux arrivants apportent des fêtes, des plats et des langues qui enrichissent nos communautés.') },
  { e: '🕯️', t: L('Diwali, Hanukkah and Kwanzaa are different. What do they have in common?', 'Diwali, Hanoukka et Kwanzaa sont différentes. Qu’ont-elles en commun?'), a: L('Lights or candles are part of them', 'On y allume des lumières ou des bougies'), o: [L('They are all in summer', 'Elles sont toutes en été'), L('They all have a turkey dinner', 'Elles ont toutes un souper de dinde')], h: L('Diyas, menorah candles and kinara candles all bring light.', 'Les diyas, les bougies de la ménorah et celles de la kinara apportent toutes de la lumière.') },
  { e: '🌺', t: L('Why are Canadians quiet for two minutes on Remembrance Day?', 'Pourquoi les Canadiens gardent-ils le silence deux minutes le jour du Souvenir?'), a: L('To remember and thank people who served in wars', 'Pour se souvenir et remercier ceux qui ont servi pendant les guerres'), o: [L('To practise for a spelling test', 'Pour se pratiquer pour une dictée'), L('Because the TV is broken', 'Parce que la télé est brisée')], h: L('At 11 o’clock on November 11, we stop and remember.', 'À 11 heures, le 11 novembre, on s’arrête pour se souvenir.') },
  { e: '🌾', t: L('Why is Thanksgiving in Canada held in the fall?', 'Pourquoi l’Action de grâce au Canada est-elle à l’automne?'), a: L('It is harvest time, when farmers bring in the crops', 'C’est le temps des récoltes, quand les fermiers ramassent les cultures'), o: [L('Because turkeys only grow in fall', 'Parce que les dindes poussent seulement l’automne'), L('Because it is the hottest season', 'Parce que c’est la saison la plus chaude')], h: L('Families give thanks for the food that was grown that year.', 'Les familles disent merci pour la nourriture cultivée pendant l’année.') },
  { e: '🌑', t: L('Lunar New Year is on a different date each year. Why?', 'Le Nouvel An lunaire change de date chaque année. Pourquoi?'), a: L('It follows the moon’s calendar', 'Il suit le calendrier de la lune'), o: [L('People forget the date', 'Les gens oublient la date'), L('It is only on Mondays', 'Il tombe seulement le lundi')], h: L('It starts with a new moon, in late January or in February.', 'Il commence avec une nouvelle lune, à la fin janvier ou en février.') },
  { e: '🌙', t: L('Eid al-Fitr comes right after Ramadan. What does Eid celebrate?', 'L’Aïd al-Fitr arrive juste après le ramadan. Qu’est-ce que l’Aïd célèbre?'), a: L('The end of a month of fasting', 'La fin d’un mois de jeûne'), o: [L('The first snowfall', 'La première neige'), L('The end of summer camp', 'La fin du camp d’été')], h: L('During Ramadan, many Muslim grown-ups do not eat or drink in the daytime. Then Eid is a joyful feast.', 'Pendant le ramadan, beaucoup d’adultes musulmans ne mangent pas et ne boivent pas le jour. Puis l’Aïd est une fête joyeuse.') },
  { e: '🪶', t: L('At a powwow, dancers wear special clothing called regalia. Why is it special?', 'À un pow-wow, les danseurs portent des vêtements spéciaux appelés « regalia ». Pourquoi sont-ils spéciaux?'), a: L('It is made with care and has meaning for the dancer’s family', 'Ils sont faits avec soin et ont un sens pour la famille du danseur'), o: [L('It is a Halloween costume', 'C’est un costume d’Halloween'), L('It is a hockey uniform', 'C’est un chandail de hockey')], h: L('Regalia is not a costume. It is often handmade and honours family and culture.', 'Les regalia ne sont pas des costumes. Ils sont souvent faits à la main et honorent la famille et la culture.') },
  { e: '🤝', t: L('Your friend celebrates a holiday your family does not. What is a kind thing to do?', 'Ton ami célèbre une fête que ta famille ne fête pas. Que peux-tu faire de gentil?'), a: L('Ask about it and listen', 'Lui poser des questions et l’écouter'), o: [L('Say it is weird', 'Dire que c’est bizarre'), L('Ignore your friend', 'Ignorer ton ami')], h: L('Being curious and respectful helps everyone feel welcome.', 'Être curieux et respectueux aide tout le monde à se sentir bienvenu.') },
  { e: '🍲', t: L('How might a family tradition change over time?', 'Comment une tradition familiale peut-elle changer avec le temps?'), a: L('A new family member adds a new food or game', 'Un nouveau membre de la famille ajoute un plat ou un jeu'), o: [L('It can never change', 'Elle ne peut jamais changer'), L('It turns into a dinosaur', 'Elle se transforme en dinosaure')], h: L('Traditions grow: some old parts stay and new parts are added.', 'Les traditions grandissent : certaines parties restent et on en ajoute de nouvelles.') },
  { e: '🇨🇦', t: L('Why do Canadians celebrate Canada Day on July 1?', 'Pourquoi les Canadiens fêtent-ils la fête du Canada le 1er juillet?'), a: L('It is Canada’s birthday as a country', 'C’est l’anniversaire du Canada comme pays'), o: [L('It is the first day of school', 'C’est la première journée d’école'), L('It is the coldest day of the year', 'C’est la journée la plus froide de l’année')], h: L('Canada became a country on July 1, 1867.', 'Le Canada est devenu un pays le 1er juillet 1867.') },
  { e: '🍽️', t: L('Which tradition is shared by MANY different celebrations?', 'Quelle tradition est partagée par BEAUCOUP de fêtes différentes?'), a: L('Sharing special food with family and friends', 'Partager des plats spéciaux en famille et entre amis'), o: [L('Carving pumpkins', 'Sculpter des citrouilles'), L('Lighting a menorah', 'Allumer une ménorah')], h: L('Food brings people together at Eid, Thanksgiving, Lunar New Year, Christmas and more.', 'La nourriture rassemble les gens à l’Aïd, à l’Action de grâce, au Nouvel An lunaire, à Noël et plus encore.') },
  { e: '🖤', t: L('Kwanzaa lasts seven days and has seven candles. What does it celebrate?', 'Kwanzaa dure sept jours et a sept bougies. Qu’est-ce qu’elle célèbre?'), a: L('African heritage, family and community', 'L’héritage africain, la famille et la communauté'), o: [L('Winter sports', 'Les sports d’hiver'), L('The first day of spring', 'Le premier jour du printemps')], h: L('Each day of Kwanzaa, families light one candle on the kinara.', 'Chaque jour de Kwanzaa, les familles allument une bougie de la kinara.') },
  { e: '⛸️', t: L(`${M}’s family goes skating every New Year’s Day. Grandpa did it as a kid too. This tradition was…`, `La famille de ${M} va patiner chaque jour de l’An. Grand-papa le faisait aussi enfant. Cette tradition a été…`), a: L('Passed down from older family members', 'Transmise par les plus vieux de la famille'), o: [L('Invented yesterday', 'Inventée hier'), L('Copied from a cartoon', 'Copiée d’un dessin animé')], h: L('Many traditions are passed down from grandparents to parents to kids.', 'Beaucoup de traditions passent des grands-parents aux parents, puis aux enfants.') },
];

function factTQ(bank, prefix) {
  return factQ(pick(bank()), { badge: L('🎉 Traditions!', '🎉 Les traditions!'), prefix });
}

const FAMILY_Q = () => [
  { t: L("Your mom's mom is your…", 'La mère de ta mère, c’est ta…'), a: L('grandmother', 'grand-mère'), o: [L('aunt', 'tante'), L('cousin', 'cousine')] },
  { t: L("Your dad's dad is your…", 'Le père de ton père, c’est ton…'), a: L('grandfather', 'grand-père'), o: [L('uncle', 'oncle'), L('brother', 'frère')] },
  { t: L("Your mom's sister is your…", 'La sœur de ta mère, c’est ta…'), a: L('aunt', 'tante'), o: [L('grandmother', 'grand-mère'), L('cousin', 'cousine')] },
  { t: L("Your dad's brother is your…", 'Le frère de ton père, c’est ton…'), a: L('uncle', 'oncle'), o: [L('cousin', 'cousin'), L('grandfather', 'grand-père')] },
  { t: L("Your aunt's daughter is your…", 'La fille de ta tante, c’est ta…'), a: L('cousin', 'cousine'), o: [L('sister', 'sœur'), L('aunt', 'tante')] },
  { t: L(`${G} is ${M}'s baby sister. So ${M} is ${G}'s…`, `${G} est la petite sœur de ${M}. Alors ${M} est la…`), a: L('big sister', 'grande sœur'), o: [L('mom', 'maman'), L('cousin', 'cousine')] },
  { t: L(`${F} and ${M} are…`, `${F} et ${M} sont…`), a: L('sisters', 'sœurs'), o: [L('cousins', 'cousines'), L('aunts', 'tantes')] },
];

function familyQ() {
  const f = pick(FAMILY_Q());
  return wordQ({
    key: `fam-${f.a}`, badge: L('👨‍👩‍👧‍👧 Family tree!', '👨‍👩‍👧‍👧 L’arbre généalogique!'), text: f.t,
    options: shuffle([f.a, ...f.o]), answer: f.a,
    hint: { text: L('Draw a little family tree in your head. Who is whose mom, dad, sister or brother?', 'Imagine un petit arbre généalogique. Qui est la maman, le papa, la sœur ou le frère de qui?') },
  });
}

const CHANGE_Q = () => [
  { t: L('Long ago, families sent letters by mail. Today they can also…', 'Il y a longtemps, les familles envoyaient des lettres. Aujourd’hui, elles peuvent aussi…'), a: L('video call', 'faire un appel vidéo'), o: [L('send a carrier pigeon', 'envoyer un pigeon voyageur'), L('ride a horse to visit', 'aller à cheval')] },
  { t: L('Long ago, families listened to music on records. Today we often use…', 'Il y a longtemps, on écoutait de la musique sur des disques. Aujourd’hui, on utilise souvent…'), a: L('phones and speakers', 'des téléphones et des haut-parleurs'), o: [L('only drums', 'seulement des tambours'), L('candles', 'des bougies')] },
  { t: L('A tradition is something a family…', 'Une tradition, c’est quelque chose qu’une famille…'), a: L('does again and again, often for a special day', 'refait souvent, surtout pour une journée spéciale'), o: [L('does only one time ever', 'fait une seule fois'), L('never talks about', 'ne dit jamais')] },
  { t: L('Why do families have traditions?', 'Pourquoi les familles ont-elles des traditions?'), a: L('To feel close and remember what is special to them', 'Pour être proches et se souvenir de ce qui compte'), o: [L('To make homework longer', 'Pour avoir plus de devoirs'), L('Because it is a rule at school', 'Parce que c’est une règle à l’école')] },
];

function changeQ() {
  const c = pick(CHANGE_Q());
  return wordQ({
    key: `chg-${c.a}`, badge: L('⏳ Then and now!', '⏳ Avant et maintenant!'), text: c.t,
    options: shuffle([c.a, ...c.o]), answer: c.a,
    hint: { text: L('Think about what your own family does today.', 'Pense à ce que ta famille fait aujourd’hui.') },
  });
}

export default {
  id: 'traditions',
  emoji: '🎉',
  theme: 'party',
  color: '#e91e63',
  get title() { return L('Family Celebrations', 'Les fêtes en famille'); },
  get skill() { return L('Traditions & celebrations', 'Traditions et célébrations'); },
  get blurb() { return L('Holidays, seasons and family trees!', 'Fêtes, saisons et arbre généalogique!'); },
  get intro() {
    return L(`Families and communities celebrate in lots of ways! Let's learn about traditions with ${M}, ${F} and ${G}.`,
      `Les familles et les communautés célèbrent de plein de façons! Découvrons les traditions avec ${M}, ${F} et ${G}.`);
  },
  get levels() {
    return {
      mild: { kid: L('Match the celebration', 'Associe la fête'), parent: 'Recognizing symbols of celebrations from many cultures (Diwali, Lunar New Year, Hanukkah, Christmas, Eid, Kwanzaa, Canada Day, Mother’s Day…); simple facts about celebrations (poppies, powwows, Thanksgiving, birthdays).' },
      medium: { kid: L('Seasons and months', 'Les saisons et les mois'), parent: 'When celebrations happen (season, month); naming celebrations from symbols.' },
      spicy: { kid: L('Family trees and then & now', 'Arbre généalogique et avant/maintenant'), parent: 'Family relationships (grandparent, aunt, cousin…); how traditions and family life change over time; why we celebrate (Remembrance Day, Thanksgiving, Canada Day, Eid, Kwanzaa, Lunar New Year); traditions brought by newcomers; comparing celebrations; respecting others’ traditions, including powwow regalia.' },
    };
  },
  get praise() { return L(['Party on! 🎉', 'Hooray! 🎈', 'Celebrate! 🥳'], ['C’est la fête! 🎉', 'Hourra! 🎈', 'On célèbre! 🥳']); },
  get doneTitles() { return L(['What a celebration! 🎉', 'Tradition expert! 🎈'], ['Quelle fête! 🎉', 'Experte des traditions! 🎈']); },
  makeQuestion(level) {
    if (level === 'mild') return pick([symbolQ, symbolQ, nameQ, () => factTQ(MILD_FACTS, 'trm')])();
    if (level === 'medium') return pick([seasonQ, monthQ, nameQ, symbolQ])();
    return pick([familyQ, familyQ, changeQ, monthQ, () => factTQ(SPICY_FACTS, 'trs'), () => factTQ(SPICY_FACTS, 'trs')])();
  },
};
