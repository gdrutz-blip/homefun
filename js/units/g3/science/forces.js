// GRADE 3 SCIENCE — Forces Causing Movement: Bike Park & Sports Day 🚲 / Le parc à vélo
import { pick } from '../../../util.js';
import { factQ } from '../../common.js';
import { FAMILY3 } from '../../../config.js';
import { L } from '../../../i18n.js';

const { kid: F, sister: M, baby: G, cousins } = FAMILY3;
const [LO, LA, SY] = cousins;
const BADGES = () => L(['🚲 Bike park!', '⚽ Sports day!', '🤸‍♀️ Gym time!', '🏒 Game on!'], ['🚲 Parc à vélo!', '⚽ Journée sportive!', '🤸‍♀️ Au gymnase!', '🏒 On joue!']);
const PUSH = () => L('A push', 'Une poussée');
const PULL = () => L('A pull', 'Une traction');
const PP_HINT = () => L('A push moves something AWAY from you. A pull moves something TOWARD you.', 'Une poussée éloigne l’objet de toi. Une traction le rapproche de toi.');

const PUSH_PULL = () => [
  { e: '⚽', t: L(`${F} kicks a soccer ball. Is that a push or a pull?`, `${F} botte un ballon de soccer. Est-ce une poussée ou une traction?`), a: PUSH() },
  { e: '🚪', t: L(`${M} opens a door toward herself. Is that a push or a pull?`, `${M} ouvre une porte vers elle. Est-ce une poussée ou une traction?`), a: PULL() },
  { e: '🛷', t: L(`${F} drags ${G} on a sled with a rope. Is that a push or a pull?`, `${F} tire ${G} sur un traîneau avec une corde. Est-ce une poussée ou une traction?`), a: PULL() },
  { e: '🚲', t: L(`${F} presses down on her bike pedals. Is that a push or a pull?`, `${F} appuie sur les pédales de son vélo. Est-ce une poussée ou une traction?`), a: PUSH() },
  { e: '🏀', t: L(`${LA} throws a basketball. Is that a push or a pull?`, `${LA} lance un ballon de basket. Est-ce une poussée ou une traction?`), a: PUSH() },
  { e: '🪢', t: L('Two teams play tug-of-war. Is that a push or a pull?', 'Deux équipes jouent au tir à la corde. Est-ce une poussée ou une traction?'), a: PULL() },
  { e: '🛝', t: L(`${F} pushes ${SY} on the swing. Is that a push or a pull?`, `${F} pousse ${SY} sur la balançoire. Est-ce une poussée ou une traction?`), a: PUSH() },
  { e: '🛏️', t: L(`${F} pulls her sheets tight to make a perfect bed. Is that a push or a pull?`, `${F} tire ses draps pour faire un lit parfait. Est-ce une poussée ou une traction?`), a: PULL() },
  { e: '🪁', t: L(`${F} reels in her kite string. Is that a push or a pull?`, `${F} ramène la ficelle de son cerf-volant vers elle. Est-ce une poussée ou une traction?`), a: PULL() },
  { e: '🛒', t: L(`${M} helps push the grocery cart at the store. Is that a push or a pull?`, `${M} aide à pousser le panier d’épicerie au magasin. Est-ce une poussée ou une traction?`), a: PUSH() },
  { e: '🧦', t: L(`${G} pulls off her socks. Is that a push or a pull?`, `${G} enlève ses bas en tirant dessus. Est-ce une poussée ou une traction?`), a: PULL() },
  { e: '🛗', t: L('You press the elevator button with your finger. Is that a push or a pull?', 'Tu appuies sur le bouton de l’ascenseur avec ton doigt. Est-ce une poussée ou une traction?'), a: PUSH() },
  { e: '🥕', t: L('You yank a carrot out of the garden soil. Is that a push or a pull?', 'Tu arraches une carotte du potager. Est-ce une poussée ou une traction?'), a: PULL() },
  { e: '🏒', t: L(`${LA} shoots a puck into the net with a hockey stick. Is that a push or a pull?`, `${LA} lance la rondelle dans le filet avec son bâton de hockey. Est-ce une poussée ou une traction?`), a: PUSH() },
  { e: '⛄', t: L('You roll a big snowball away from you across the yard. Is that a push or a pull?', 'Tu fais rouler une grosse boule de neige devant toi dans la cour. Est-ce une poussée ou une traction?'), a: PUSH() },
];

function pushPull() {
  const f = pick(PUSH_PULL());
  return factQ({ ...f, o: [f.a === PUSH() ? PULL() : PUSH()], h: PP_HINT() }, { badge: pick(BADGES()), prefix: 'pp' });
}

const FORCES = () => {
  const G_ = L('Gravity', 'La gravité'), FR = L('Friction', 'Le frottement'), MAG = L('Magnetism', 'Le magnétisme'), ST = L('Static electricity', 'L’électricité statique');
  const all = [G_, FR, MAG, ST];
  const o = (a) => all.filter((x) => x !== a).slice(0, 2);
  const hG = L('Gravity pulls everything down toward the Earth.', 'La gravité attire tout vers la Terre.');
  const hF = L('Friction happens when two surfaces rub together. It slows things down.', 'Le frottement se produit quand deux surfaces frottent ensemble. Il ralentit les objets.');
  return [
    { e: '🍎', t: L('An apple falls from a tree to the ground. Which force pulls it down?', 'Une pomme tombe de l’arbre jusqu’au sol. Quelle force la tire vers le bas?'), a: G_, o: o(G_), h: L('Gravity pulls everything down toward the Earth.', 'La gravité attire tout vers la Terre.') },
    { e: '🤸‍♀️', t: L(`${F} jumps on the trampoline. Which force brings her back down?`, `${F} saute sur le trampoline. Quelle force la ramène en bas?`), a: G_, o: o(G_), h: L('Gravity pulls everything down toward the Earth.', 'La gravité attire tout vers la Terre.') },
    { e: '🚲', t: L(`${F} squeezes her bike brakes and the bike slows down. Which force is that?`, `${F} serre les freins de son vélo et elle ralentit. Quelle force est-ce?`), a: FR, o: o(FR), h: L('Friction happens when two surfaces rub together. It slows things down.', 'Le frottement se produit quand deux surfaces frottent ensemble. Il ralentit les objets.') },
    { e: '🧦', t: L(`${M} slides across the kitchen floor in socks, then stops. What stopped her?`, `${M} glisse sur le plancher en bas, puis s’arrête. Qu’est-ce qui l’a arrêtée?`), a: FR, o: o(FR), h: L('Friction happens when two surfaces rub together. It slows things down.', 'Le frottement se produit quand deux surfaces frottent ensemble. Il ralentit les objets.') },
    { e: '🧲', t: L('A fridge magnet picks up a paper clip without touching it. Which force is that?', 'Un aimant attire un trombone sans le toucher. Quelle force est-ce?'), a: MAG, o: o(MAG), h: L('Magnets pull on things made of iron or steel.', 'Les aimants attirent les objets en fer ou en acier.') },
    { e: '🎈', t: L(`${LO} rubs a balloon on her hair and it sticks to the wall. Which force is that?`, `${LO} frotte un ballon sur ses cheveux et il colle au mur. Quelle force est-ce?`), a: ST, o: o(ST), h: L('Rubbing a balloon builds up static electricity.', 'Frotter un ballon crée de l’électricité statique.') },
    { e: '🛷', t: L(`${M} sleds down the big hill at the park. Which force pulls the sled down?`, `${M} glisse en traîneau dans la grosse côte du parc. Quelle force tire le traîneau vers le bas?`), a: G_, o: o(G_), h: hG },
    { e: '🌧️', t: L('Raindrops fall from the clouds to the ground. Which force pulls them down?', 'Les gouttes de pluie tombent des nuages jusqu’au sol. Quelle force les tire vers le bas?'), a: G_, o: o(G_), h: hG },
    { e: '🧤', t: L('You rub your hands together on a cold day and they get warm. Which force is that?', 'Tu frottes tes mains ensemble par une journée froide et elles se réchauffent. Quelle force est-ce?'), a: FR, o: o(FR), h: L('Friction happens when surfaces rub together. It can make heat, too!', 'Le frottement se produit quand des surfaces frottent ensemble. Il peut aussi faire de la chaleur!') },
    { e: '👟', t: L('Running shoes have bumpy soles so you don’t slip. Which force helps them grip?', 'Les espadrilles ont des semelles bosselées pour ne pas glisser. Quelle force les aide à adhérer?'), a: FR, o: o(FR), h: hF },
    { e: '⚡', t: L('You shuffle on the carpet, touch a doorknob and feel a tiny zap! Which force is that?', 'Tu traînes les pieds sur le tapis, touches une poignée de porte et sens un petit choc! Quelle force est-ce?'), a: ST, o: o(ST), h: L('Rubbing your feet on carpet builds up static electricity. The zap is it jumping away.', 'Frotter tes pieds sur le tapis crée de l’électricité statique. Le petit choc, c’est elle qui s’échappe.') },
    { e: '🧺', t: L('Socks come out of the dryer stuck together. Which force is that?', 'Des bas sortent de la sécheuse collés ensemble. Quelle force est-ce?'), a: ST, o: o(ST), h: L('Clothes rubbing in the dryer build up static electricity, so they cling.', 'Les vêtements qui frottent dans la sécheuse créent de l’électricité statique : ils collent ensemble.') },
    { e: '🧭', t: L('A compass needle always points north. Which force moves it?', 'L’aiguille d’une boussole pointe toujours vers le nord. Quelle force la fait bouger?'), a: MAG, o: o(MAG), h: L('A compass needle is a tiny magnet. The Earth acts like a giant magnet.', 'L’aiguille d’une boussole est un petit aimant. La Terre agit comme un aimant géant.') },
  ];
};

function whichForce() {
  return factQ(pick(FORCES()), { badge: pick(BADGES()), prefix: 'wf' });
}

// Mild only sees the first few "which force" questions.
function mildForce() {
  return factQ(pick(FORCES().slice(0, 4)), { badge: pick(BADGES()), prefix: 'wf' });
}

const BASICS = () => [
  { e: '💪', t: L('What is a force?', 'Qu’est-ce qu’une force?'), a: L('A push or a pull', 'Une poussée ou une traction'), o: [L('A kind of food', 'Une sorte de nourriture'), L('A colour', 'Une couleur')], h: L('Every time something starts moving, stops or turns, a push or a pull made it happen.', 'Chaque fois qu’un objet démarre, s’arrête ou tourne, une poussée ou une traction l’a fait bouger.') },
  { e: '⬇️', t: L('Which way does gravity pull things on Earth?', 'Dans quelle direction la gravité tire-t-elle les objets sur la Terre?'), a: L('Down, toward the ground', 'Vers le bas, vers le sol'), o: [L('Up to the sky', 'Vers le ciel'), L('Sideways', 'Sur le côté')], h: L('That’s why a dropped mitten falls to the ground instead of floating away.', 'C’est pour ça qu’une mitaine échappée tombe au sol au lieu de flotter.') },
  { e: '⚽', t: L('A soccer ball sits still on the grass. What does it need to start moving?', 'Un ballon est immobile sur le gazon. De quoi a-t-il besoin pour bouger?'), a: L('A force, like a kick', 'Une force, comme un coup de pied'), o: [L('Nothing, it moves by itself', 'Rien, il bouge tout seul'), L('A nap', 'Une sieste')], h: L('Objects stay still until a push or a pull makes them move.', 'Un objet reste immobile jusqu’à ce qu’une poussée ou une traction le fasse bouger.') },
  { e: '🧲', t: L('When a magnet pulls something toward it, we say it…', 'Quand un aimant tire un objet vers lui, on dit qu’il…'), a: L('Attracts it', 'L’attire'), o: [L('Repels it', 'Le repousse'), L('Freezes it', 'Le gèle')], h: L('Attract = pull together. Repel = push apart.', 'Attirer = rapprocher. Repousser = éloigner.') },
  { e: '🧊', t: L('Which surface has the LEAST friction?', 'Quelle surface a le MOINS de frottement?'), a: L('Smooth ice', 'De la glace lisse'), o: [L('Sandpaper', 'Du papier sablé'), L('A gravel driveway', 'Une entrée en gravier')], h: L('Smooth surfaces are slippery because they have little friction.', 'Les surfaces lisses sont glissantes parce qu’elles ont peu de frottement.') },
  { e: '🤝', t: L('Kicking a ball is a contact force. What does “contact” mean?', 'Botter un ballon est une force de contact. Que veut dire « contact »?'), a: L('The objects touch', 'Que les objets se touchent'), o: [L('The objects are far apart', 'Que les objets sont loin'), L('It is very loud', 'Que c’est très bruyant')], h: L('Contact forces need touching, like a kick. Gravity and magnets work without touching.', 'Une force de contact a besoin de toucher, comme un coup de pied. La gravité et les aimants agissent sans toucher.') },
  { e: '🚴‍♀️', t: L('What can a force do to a moving bike?', 'Que peut faire une force à un vélo qui roule?'), a: L('Speed it up, slow it down or turn it', 'L’accélérer, le ralentir ou le faire tourner'), o: [L('Change its colour', 'Changer sa couleur'), L('Make it disappear', 'Le faire disparaître')], h: L('Forces change how fast something goes and which way it goes.', 'Les forces changent la vitesse et la direction d’un objet.') },
  { e: '💨', t: L('What force do you feel on a windy day?', 'Quelle force sens-tu quand il vente?'), a: L('The wind pushing on you', 'Le vent qui te pousse'), o: [L('The sun shining', 'Le soleil qui brille'), L('A rainbow', 'Un arc-en-ciel')], h: L('Moving air pushes on things. That’s how wind moves sailboats and kites.', 'L’air qui bouge pousse sur les objets. C’est ainsi que le vent fait avancer les voiliers et les cerfs-volants.') },
];

function basics() {
  return factQ(pick(BASICS()), { badge: pick(BADGES()), prefix: 'fb' });
}

const SPICY = () => [
  { e: '🚲', t: L('Where would a bike be HARDEST to pedal fast?', 'Où serait-il le plus DIFFICILE de pédaler vite?'), a: L('On thick grass', 'Sur du gazon épais'), o: [L('On a smooth path', 'Sur un sentier lisse'), L('On a flat road', 'Sur une route plate')], h: L('Rough surfaces make more friction, and friction slows you down.', 'Les surfaces rugueuses font plus de frottement, et le frottement ralentit.') },
  { e: '🛝', t: L('Which slide would be the FASTEST?', 'Quelle glissade serait la plus RAPIDE?'), a: L('A smooth, steep slide', 'Une glissade lisse et à pic'), o: [L('A bumpy, flat slide', 'Une glissade bosselée et plate'), L('A slide covered in sand', 'Une glissade couverte de sable')], h: L('Smooth means less friction. Steep means gravity pulls harder down the slide.', 'Lisse veut dire moins de frottement. À pic, la gravité tire plus fort.') },
  { e: '🧲', t: L('Which one will a magnet pick up?', 'Lequel un aimant va-t-il attirer?'), a: L('A steel paper clip', 'Un trombone en acier'), o: [L('A wooden block', 'Un bloc de bois'), L('A plastic spoon', 'Une cuillère en plastique')], h: L('Magnets attract iron and steel. Not wood, plastic or glass.', 'Les aimants attirent le fer et l’acier, pas le bois, le plastique ou le verre.') },
  { e: '🏒', t: L('A hockey puck slides a long way on ice but stops quickly on carpet. Why?', 'Une rondelle glisse loin sur la glace mais s’arrête vite sur un tapis. Pourquoi?'), a: L('Carpet has more friction', 'Le tapis a plus de frottement'), o: [L('Ice has more gravity', 'La glace a plus de gravité'), L('The carpet is magnetic', 'Le tapis est magnétique')], h: L('Ice is smooth (little friction). Carpet is rough (lots of friction).', 'La glace est lisse (peu de frottement). Le tapis est rugueux (beaucoup de frottement).') },
  { e: '⚽', t: L('A rolling soccer ball hits a wall and bounces back. What did the force change?', 'Un ballon roule, frappe un mur et rebondit. Qu’est-ce que la force a changé?'), a: L('Its direction', 'Sa direction'), o: [L('Its colour', 'Sa couleur'), L('Its size forever', 'Sa taille pour toujours')], h: L('Forces can make things start, stop, speed up, slow down or change direction.', 'Une force peut faire démarrer, arrêter, accélérer, ralentir ou changer de direction.') },
  { e: '🟣', t: L(`${M} squeezes a ball of play dough. What does the force change?`, `${M} écrase une boule de pâte à modeler. Qu’est-ce que la force change?`), a: L('Its shape', 'Sa forme'), o: [L('Its colour', 'Sa couleur'), L('Its smell', 'Son odeur')], h: L('A push or a squeeze can change an object’s shape.', 'Une poussée ou un écrasement peut changer la forme d’un objet.') },
  { e: '🧲', t: L('Two magnets push each other away. What do we call that?', 'Deux aimants se repoussent. Comment appelle-t-on ça?'), a: L('They repel', 'Ils se repoussent'), o: [L('They attract', 'Ils s’attirent'), L('They melt', 'Ils fondent')], h: L('Same poles (N–N or S–S) repel. Opposite poles (N–S) attract.', 'Les mêmes pôles (N–N ou S–S) se repoussent. Les pôles opposés (N–S) s’attirent.') },
  { e: '🪂', t: L('Which force is a NON-contact force (it works without touching)?', 'Quelle force agit SANS contact (sans toucher)?'), a: L('Gravity', 'La gravité'), o: [L('Kicking a ball', 'Botter un ballon'), L('Friction from brakes', 'Le frottement des freins')], h: L('Gravity, magnetism and static electricity can act from a distance.', 'La gravité, le magnétisme et l’électricité statique agissent à distance.') },
  { e: '🪢', t: L('In tug-of-war, both teams pull equally hard. What happens to the rope?', 'Au tir à la corde, les deux équipes tirent aussi fort. Que fait la corde?'), a: L('It stays still', 'Elle ne bouge pas'), o: [L('It zooms to one side', 'Elle file d’un côté'), L('It floats up in the air', 'Elle monte dans les airs')], h: L('Equal forces pulling in opposite directions are balanced, so nothing moves.', 'Des forces égales en sens opposés sont équilibrées : rien ne bouge.') },
  { e: '🏆', t: L('If one tug-of-war team pulls harder, what happens?', 'Si une équipe tire plus fort au tir à la corde, que se passe-t-il?'), a: L('The rope moves toward the stronger team', 'La corde se déplace vers l’équipe la plus forte'), o: [L('The rope stays still', 'La corde reste immobile'), L('Both teams win', 'Les deux équipes gagnent')], h: L('Unbalanced forces make things move in the direction of the bigger force.', 'Des forces déséquilibrées font bouger l’objet dans le sens de la plus grande force.') },
  { e: '📚', t: L('A book sits still on a table. Gravity pulls it down. What pushes it up?', 'Un livre est immobile sur une table. La gravité le tire vers le bas. Qu’est-ce qui le pousse vers le haut?'), a: L('The table', 'La table'), o: [L('The wind', 'Le vent'), L('Nothing at all', 'Rien du tout')], h: L('The table pushes up as hard as gravity pulls down. Balanced forces keep the book still.', 'La table pousse vers le haut aussi fort que la gravité tire vers le bas. Les forces équilibrées gardent le livre immobile.') },
  { e: '🥅', t: L('Which kick sends a soccer ball the FARTHEST?', 'Quel coup de pied envoie le ballon le PLUS LOIN?'), a: L('A hard kick', 'Un coup de pied fort'), o: [L('A tiny tap', 'Une petite touche'), L('Just looking at the ball', 'Juste regarder le ballon')], h: L('A bigger force makes an object speed up more and go farther.', 'Une plus grande force fait accélérer l’objet davantage et l’envoie plus loin.') },
  { e: '🛒', t: L('Which is EASIER to push: an empty grocery cart or a full one?', 'Lequel est le plus FACILE à pousser : un panier d’épicerie vide ou plein?'), a: L('The empty cart', 'Le panier vide'), o: [L('The full cart', 'Le panier plein'), L('They are exactly the same', 'C’est exactement pareil')], h: L('Heavier objects need a bigger force to start moving.', 'Les objets plus lourds ont besoin d’une plus grande force pour commencer à bouger.') },
  { e: '🧪', t: L(`${F} tests which surface lets a toy car roll farthest. What must stay the SAME?`, `${F} teste sur quelle surface une petite auto roule le plus loin. Qu’est-ce qui doit rester PAREIL?`), a: L('The car and the height of the ramp', 'L’auto et la hauteur de la rampe'), o: [L('The surface on the ramp', 'La surface sur la rampe'), L('Nothing, change everything', 'Rien, on change tout')], h: L('In a fair test, only the thing you are testing changes. Here, that is the surface.', 'Dans un test équitable, seule la chose testée change. Ici, c’est la surface.') },
  { e: '🧂', t: L('Why do people put sand on icy sidewalks in winter?', 'Pourquoi met-on du sable sur les trottoirs glacés en hiver?'), a: L('To add friction so we don’t slip', 'Pour ajouter du frottement et ne pas glisser'), o: [L('To make the ice smoother', 'Pour rendre la glace plus lisse'), L('To decorate the sidewalk', 'Pour décorer le trottoir')], h: L('Rough sand rubs against boots and makes more friction, so feet grip better.', 'Le sable rugueux frotte contre les bottes et crée plus de frottement : on adhère mieux.') },
  { e: '🏒', t: L('A player taps a sliding puck from the side. What happens to the puck?', 'Une joueuse touche de côté une rondelle qui glisse. Que fait la rondelle?'), a: L('It changes direction', 'Elle change de direction'), o: [L('It turns into ice', 'Elle se transforme en glace'), L('It gets bigger', 'Elle grossit')], h: L('A push from the side changes which way an object moves.', 'Une poussée sur le côté change la direction d’un objet.') },
  { e: '📎', t: L('How can you find out which magnet is the STRONGEST?', 'Comment trouver quel aimant est le PLUS FORT?'), a: L('Count how many paper clips each one picks up', 'Compter combien de trombones chacun soulève'), o: [L('Pick the biggest magnet', 'Choisir le plus gros aimant'), L('Pick the prettiest magnet', 'Choisir le plus bel aimant')], h: L('Testing each magnet the same way gives a fair answer. Bigger is not always stronger!', 'Tester chaque aimant de la même façon donne une réponse juste. Plus gros ne veut pas dire plus fort!') },
  { e: '🏔️', t: L('Why does a sled go faster on a steep hill than on a gentle one?', 'Pourquoi un traîneau va-t-il plus vite dans une côte raide que dans une petite pente?'), a: L('Gravity speeds it up more on a steep hill', 'La gravité l’accélère plus dans une côte raide'), o: [L('The snow is warmer', 'La neige est plus chaude'), L('Friction pushes it faster', 'Le frottement le pousse plus vite')], h: L('The steeper the hill, the more gravity speeds the sled up.', 'Plus la pente est raide, plus la gravité fait accélérer le traîneau.') },
  { e: '🥫', t: L('Which one shows a force changing an object’s SHAPE?', 'Lequel montre une force qui change la FORME d’un objet?'), a: L('Stepping on an empty pop can', 'Écraser une canette vide avec le pied'), o: [L('Rolling a marble', 'Faire rouler une bille'), L('Turning on a light', 'Allumer une lumière')], h: L('A squeeze, stretch or squish can change an object’s shape, not just how it moves.', 'Écraser, étirer ou tordre peut changer la forme d’un objet, pas seulement son mouvement.') },
  { e: '🌧️', t: L('Why is it harder to stop a bike on a wet, rainy road?', 'Pourquoi est-ce plus difficile de freiner à vélo sur une route mouillée?'), a: L('Water makes less friction', 'L’eau diminue le frottement'), o: [L('Rain adds more gravity', 'La pluie ajoute de la gravité'), L('The bike gets lighter', 'Le vélo devient plus léger')], h: L('Water makes surfaces slippery, so tires and brakes grip less.', 'L’eau rend les surfaces glissantes : les pneus et les freins adhèrent moins.') },
  { e: '🛷', t: L('Is it easier to pull a sled over snow or over a grassy field?', 'Est-ce plus facile de tirer un traîneau sur la neige ou sur le gazon?'), a: L('Over snow', 'Sur la neige'), o: [L('Over grass', 'Sur le gazon'), L('It is the same', 'C’est pareil')], h: L('Snow is smooth and slippery, so there is less friction than on grass.', 'La neige est lisse et glissante : il y a moins de frottement que sur le gazon.') },
];

function spicyQ() {
  return factQ(pick(SPICY()), { badge: pick(BADGES()), prefix: 'sf' });
}

export default {
  id: 'forces',
  emoji: '🚲',
  theme: 'bike',
  color: '#1565c0',
  get title() { return L('Bike Park & Sports Day', 'Le parc à vélo et la journée sportive'); },
  get skill() { return L('Forces & movement', 'Les forces et le mouvement'); },
  get blurb() { return L('Pushes, pulls, gravity and friction on bikes, slides and trampolines!', 'Poussées, tractions, gravité et frottement à vélo et au trampoline!'); },
  get intro() {
    return L(`${F} is spending the day biking and playing sports with her cousins. Everything that moves needs a force!`,
      `${F} passe la journée à faire du vélo et du sport avec ses cousins. Tout ce qui bouge a besoin d’une force!`);
  },
  get levels() {
    return {
      mild: { kid: L('Push or pull?', 'Poussée ou traction?'), parent: 'Identifying pushes and pulls in everyday actions; what a force is; gravity pulls down; attract; friction on smooth surfaces; contact forces; forces change speed and direction.' },
      medium: { kid: L('Gravity, friction and magnets', 'Gravité, frottement et aimants'), parent: 'Naming forces: gravity, friction, magnetism (incl. compasses), static electricity.' },
      spicy: { kid: L('Forces in action', 'Les forces en action'), parent: 'Friction on different surfaces, magnetic materials, attract/repel, how forces change speed, direction and shape; contact vs non-contact; balanced and unbalanced forces; bigger force and heavier load; fair tests.' },
    };
  },
  get praise() { return L(['Full speed! 🚲', 'Goal! ⚽', 'Stuck the landing! 🤸‍♀️'], ['À toute vitesse! 🚲', 'Buuut! ⚽', 'Atterrissage parfait! 🤸‍♀️']); },
  get doneTitles() { return L(['Gold medal day! 🥇', 'Force master! 💪'], ['Journée médaille d’or! 🥇', 'Championne des forces! 💪']); },
  makeQuestion(level) {
    if (level === 'mild') return pick([pushPull, pushPull, basics, basics, mildForce])();
    if (level === 'medium') return pick([whichForce, whichForce, pushPull, spicyQ])();
    return pick([spicyQ, spicyQ, spicyQ, whichForce])();
  },
};
