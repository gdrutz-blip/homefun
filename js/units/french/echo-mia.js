// Mia's say-it game: Le micro de Mia 🎤
import { makeEchoUnit } from './echo.js';
import { FAMILY } from '../../config.js';

const { kid: M, baby: G } = FAMILY;

export default makeEchoUnit({
  id: 'echo',
  emoji: '🎤',
  theme: 'band',
  color: '#2f6fed',
  title: 'Le micro de Mia',
  skill: 'Je parle français',
  blurb: 'Écoute et répète des mots et des phrases comme une vedette!',
  intro: `C’est ton tour au micro, ${M}! Écoute le mot ou la phrase, puis répète-le comme une vraie vedette.`,
  levels: {
    mild: { kid: 'Des mots', parent: 'Listen and repeat single French words (animals, food, colours, school).' },
    medium: { kid: 'Des phrases', parent: 'Listen and repeat short French sentences.' },
    spicy: { kid: 'Des nombres et des virelangues', parent: 'Longer sentences, counting, and tongue twisters.' },
  },
  bank: {
    mild: [
      { t: 'chat', e: '🐈' }, { t: 'chien', e: '🐕' }, { t: 'pomme', e: '🍎' }, { t: 'maison', e: '🏠' }, { t: 'lune', e: '🌙' },
      { t: 'fromage', e: '🧀' }, { t: 'crayon', e: '✏️' }, { t: 'ballon', e: '⚽' }, { t: 'poisson', e: '🐟' }, { t: 'soleil', e: '☀️' },
      { t: 'livre', e: '📚' }, { t: 'chocolat', e: '🍫' }, { t: 'guitare', e: '🎸' },
      { t: 'banane', e: '🍌' }, { t: 'fraise', e: '🍓' }, { t: 'lapin', e: '🐰' }, { t: 'oiseau', e: '🐦' }, { t: 'fleur', e: '🌸' },
      { t: 'arbre', e: '🌳' }, { t: 'voiture', e: '🚗' }, { t: 'neige', e: '❄️' }, { t: 'étoile', e: '⭐' }, { t: 'gâteau', e: '🎂' },
      { t: 'papillon', e: '🦋' }, { t: 'tortue', e: '🐢' },
    ],
    medium: [
      { t: `Bonjour, je m’appelle ${M}.`, e: '👋' }, { t: 'J’aime le chocolat.', e: '🍫' }, { t: 'Je veux une crème glacée.', e: '🍦' },
      { t: 'J’ai un chat noir.', e: '🐈‍⬛' }, { t: 'Il fait beau aujourd’hui.', e: '☀️' }, { t: 'Où est ma guitare?', e: '🎸' },
      { t: 'Je fais de la gymnastique.', e: '🤸‍♀️' }, { t: `Ma petite sœur s’appelle ${G}.`, e: '👶' }, { t: 'Je joue avec mes amis.', e: '🎮' },
      { t: 'Le chat dort.', e: '😴' }, { t: 'J’aime l’école.', e: '🏫' }, { t: 'Il neige dehors.', e: '❄️' },
      { t: 'Je bois du lait.', e: '🥛' }, { t: 'Le soleil brille.', e: '☀️' }, { t: 'J’ai faim!', e: '😋' },
      { t: 'Bonne nuit, maman.', e: '🌙' }, { t: 'Merci beaucoup!', e: '🙏' }, { t: 'Je lis un livre.', e: '📖' },
      { t: 'Le chien est content.', e: '🐕' }, { t: `${G} fait dodo.`, e: '👶' }, { t: 'Je mets mes bottes.', e: '👢' },
      { t: 'Ma maison est bleue.', e: '🏠' }, { t: 'Je saute dans les feuilles.', e: '🍂' },
    ],
    spicy: [
      { t: 'Un, deux, trois, quatre, cinq', e: '🔢', accept: ['1 2 3 4 5', '1, 2, 3, 4, 5'] },
      { t: 'Dix, vingt, trente, quarante', e: '🔟', accept: ['10 20 30 40', '10, 20, 30, 40'] },
      { t: 'Je mange des crêpes au chocolat.', e: '🥞' }, { t: 'Mon chien court dans le jardin.', e: '🐕' },
      { t: 'Trois petits chats chassent trois gros rats.', e: '🐈' }, { t: 'Les poissons nagent dans la rivière.', e: '🐟' },
      { t: 'Les chaussettes de l’archiduchesse sont-elles sèches?', e: '🧦' },
      { t: `${M} et ${G} jouent dans la neige.`, e: '⛄' },
      { t: 'Six, sept, huit, neuf, dix', e: '🔢', accept: ['6 7 8 9 10', '6, 7, 8, 9, 10'] },
      { t: 'Onze, douze, treize, quatorze, quinze', e: '🔢', accept: ['11 12 13 14 15', '11, 12, 13, 14, 15'] },
      { t: 'Seize, dix-sept, dix-huit, dix-neuf, vingt', e: '🔢', accept: ['16 17 18 19 20', '16, 17, 18, 19, 20'] },
      { t: 'Deux, quatre, six, huit, dix', e: '✌️', accept: ['2 4 6 8 10', '2, 4, 6, 8, 10'] },
      { t: 'Cinq, dix, quinze, vingt, vingt-cinq', e: '🖐️', accept: ['5 10 15 20 25', '5, 10, 15, 20, 25'] },
      { t: 'J’ai trois crayons et deux livres.', e: '✏️', accept: ['j ai 3 crayons et 2 livres'] },
      { t: 'En hiver, je fais un bonhomme de neige.', e: '⛄' },
      { t: 'Le petit lapin mange une carotte orange.', e: '🥕' },
      { t: 'Ma famille va au parc après l’école.', e: '🌳' },
      { t: 'Le gros chat gris dort sur le divan.', e: '🐈' },
      { t: `${M} met son manteau et ses mitaines.`, e: '🧤' },
      { t: 'Nous patinons sur la glace avec nos amis.', e: '⛸️' },
      { t: 'Le ver vert va vers le verre vert.', e: '🐛' },
      { t: 'Fruits frais, fruits frits, fruits cuits, fruits crus.', e: '🍓' },
    ],
  },
});
