import type { DB, Product, Availability, PriceStatus, Verification, Publication, Collection, Flavor, GiftBox } from '../lib/types';

const IG = 'https://www.instagram.com/p/';
const REEL = 'https://www.instagram.com/reel/';
export const CATALOGUE_URL = 'https://drive.google.com/file/d/18Jo_pZR5mu15wWqXvhAdx0RkAPNuTNVe/view';

type P = {
  n: string; d: string; c: string[]; k?: string[]; o?: string[]; p?: number | null; ps?: PriceStatus; u?: string; w?: string; f?: string;
  pc?: number; fl?: string; v?: [string, number | null][]; i: string[]; a: Availability; x?: boolean; vf?: Verification; pub?: Publication;
  star?: boolean; src: string; dt: string; note?: string;
};
export const slugify = (s: string) => s.replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const img = (n: string) => (n.includes('.') ? n : n + '.webp');

// Prix : « releve » = lu sur une étiquette visible dans leur catalogue (date inconnue) ; « fictif » = valeur de démonstration.
const list: P[] = [
  // ── Fin d'année
  { n: "Calendrier de l'Avent", d: "Vingt-quatre cases dessinées avec le studio Bakoo, vingt-quatre chocolats différents : bonbons, mendiants, orangettes, éclats. Un livre de kraft et de bordeaux, fermé d'un ruban de coton.", c: ['coffrets'], k: ['fin-annee'], o: ['noel', 'cadeau'], p: 120, f: 'Boîte livre, ruban coton', pc: 24, i: ['avent-boite', 'avent-ouvert', 'avent-cases'], a: 'commande', star: true, src: IG + 'DgiTIr6DRSn/', dt: '2026-12-04', note: 'Annoncé « toujours disponible » le 4 décembre 2026.' },
  { n: 'Coffret de fin d’année', d: "Le coffret blanc de la maison, glissé dans un étui bordeaux aux motifs de sapin et de boules géométriques. Pour les entreprises, les couleurs et l'étui s'adaptent à votre identité.", c: ['coffrets'], k: ['fin-annee'], o: ['noel', 'entreprise', 'cadeau'], p: 62, f: 'Étui illustré', pc: 16, i: ['coffret-noel', 'noel-partage', 'bonbons-noel-coupes'], a: 'commande', x: true, star: true, src: IG + 'DfaIVTsjUJr/', dt: '2026-11-06', note: 'Nombre de pièces à confirmer.' },
  { n: "Bonbons de fin d'année", d: "Six bonbons aux coques mouchetées de vert sapin, de rouge et d'ivoire. Chacun sa couleur, chacun son cœur.", c: ['bonbons'], k: ['fin-annee'], o: ['noel'], p: 22, f: 'Assortiment', pc: 6, fl: 'Six saveurs', v: [['Chocolat noir, amande', null], ['Chocolat noir, pistache', null], ['Chocolat blanc, citron vert', null], ['Chocolat au lait, noisette', null], ['Chocolat au lait, spéculoos', null], ['Chocolat noir, caramel au beurre salé', null]], i: ['bonbons-noel', 'bonbons-noel-coupes'], a: 'saison', star: true, src: IG + 'Dg-aFeEjUro/', dt: '2026-12-15' },
  { n: 'Tablette sapin', d: "Une tablette de chocolat noir dont les bulles en relief dessinent un sapin. Elle se casse au dessert, ou se suspend à une promesse.", c: ['tablettes'], k: ['fin-annee'], o: ['noel'], p: 22, fl: 'Chocolat noir', i: ['tablette-sapin', 'table-noel'], a: 'passee', vf: 'a_verifier', src: IG + 'DSdOyqbjaGK/', dt: '2025-12-19', note: 'Nom descriptif provisoire. Vue en décembre 2025, retour 2026 à confirmer.' },
  // ── Tablettes
  { n: 'Tablette praliné noisette et grué', d: "Coque de chocolat noir, praliné noisette fait maison, éclats de grué de cacao pour le croquant. La tablette signature, en cinq barres à partager net.", c: ['tablettes'], k: ['signature'], o: ['cadeau'], p: 20, ps: 'releve', fl: 'Noir, praliné noisette', i: ['tablette-praline'], a: 'commande', star: true, src: IG + 'Dc4BnXtiHHW/', dt: '2026-09-04' },
  { n: 'Tablette pistache et kunafa', d: "Sous une coque de chocolat épaisse, un praliné pistache où craquent des cheveux d'ange dorés. À casser avec les mains, sans élégance inutile.", c: ['tablettes'], k: ['signature'], o: ['cadeau'], p: 28, fl: 'Noir, pistache, kunafa', i: ['dubai-tablette', 'dubai-barres'], a: 'commande', star: true, src: IG + 'Dc_w1aDjXDn/', dt: '2026-09-07' },
  { n: 'Barres Dubaï', d: "Le chocolat Dubaï de la maison, en barres individuelles zébrées de vert pistache.", c: ['tablettes'], k: ['signature'], p: 9, u: 'la barre', fl: 'Lait, pistache', i: ['dubai-barres'], a: 'boutique', src: IG + 'DPGmR4JjTIb/', dt: '2025-09-27' },
  { n: 'Tablette cœurs', d: "Une vingtaine de cœurs serrés les uns contre les autres, en chocolat noir. Née pour la Saint-Valentin avec un cœur caramel, reprise en commande d'entreprise pour Octobre rose.", c: ['tablettes'], k: ['saint-valentin'], o: ['saint-valentin', 'entreprise'], p: 24, fl: 'Noir, caramel', i: ['tablette-coeurs-fleurs', 'tablette-coeurs'], a: 'commande', x: true, src: IG + 'DdWLd1RDXxT/', dt: '2026-09-16' },
  { n: 'Tablette blanche, pistache et fruits rouges', d: "Bords festonnés, chocolat blanc, pistaches entières et fruits rouges posés un à un. Créée pour la fête des Mères.", c: ['tablettes'], k: ['printemps'], o: ['fete-des-meres', 'cadeau'], p: 24, fl: 'Blanc, pistache, fruits rouges', i: ['tablette-blanche'], a: 'passee', vf: 'a_verifier', src: IG + 'DY5NGwoDZmZ/', dt: '2026-05-28', note: 'Nom descriptif provisoire.' },
  { n: 'Chocolate Letters', d: "Un chocolat au lait parsemé de framboise et de perles, dans un étui qui s'envoie comme une lettre.", c: ['tablettes'], k: ['saint-valentin'], o: ['saint-valentin', 'cadeau'], p: 22, w: '100 g', fl: 'Chocolat au lait', i: ['chocolate-letters'], a: 'passee', src: IG + 'DUjFO7KDVIx/', dt: '2026-02-09' },
  { n: 'Mini tablettes aux fruits rouges', d: "Des carrés fins de chocolat noir, une touche de fruits rouges acidulés et un craquant net.", c: ['tablettes'], k: ['saint-valentin'], o: ['saint-valentin'], p: 14, fl: 'Noir, fruits rouges', i: ['mini-tablettes'], a: 'passee', src: IG + 'DUandLsDU9V/', dt: '2026-02-06' },
  { n: 'Sweet, par The Inkman', d: "Le mot « Sweet » calligraphié par The Inkman, imprimé en relief sur une tablette numérotée. Présentée dans un livre de toile bleu nuit noué de satin, et exposée chez Archivart.", c: ['tablettes'], k: ['inkman'], o: ['cadeau'], p: null, f: 'Coffret livre, édition numérotée', i: ['inkman-tablette', 'inkman-livre'], a: 'passee', star: true, src: REEL + 'DaAW54BNKkw/', dt: '2026-06-25' },
  // ── Coffrets essentiels
  { n: 'Coffret 4 pièces', d: "Quatre bonbons signature dans un écrin carré. La petite attention qui ne passe pas inaperçue.", c: ['coffrets'], k: ['signature'], o: ['cadeau', 'entreprise', 'mariage'], p: 15, ps: 'releve', pc: 4, i: ['coffret-4', 'entreprise-bureau'], a: 'boutique', x: true, src: CATALOGUE_URL, dt: '' },
  { n: 'Coffret 6 pièces', d: "Une réglette de six bonbons, à offrir en fin de dîner ou à garder pour soi.", c: ['coffrets'], k: ['signature'], o: ['cadeau', 'entreprise'], p: 22, ps: 'releve', pc: 6, i: ['coffret-6'], a: 'boutique', x: true, src: CATALOGUE_URL, dt: '' },
  { n: 'Coffret 12 pièces', d: "Le format emblématique : une pièce de chaque saveur signature, sur deux rangs.", c: ['coffrets'], k: ['signature'], o: ['cadeau', 'entreprise'], p: 42, ps: 'releve', pc: 12, i: ['coffret-12', 'coupes'], a: 'boutique', x: true, star: true, src: CATALOGUE_URL, dt: '' },
  { n: 'Coffret 16 pièces', d: "Un carré généreux de quatre sur quatre, pensé pour la table du salon.", c: ['coffrets'], k: ['signature'], o: ['cadeau', 'entreprise'], p: 56, ps: 'releve', pc: 16, i: ['coffret-16'], a: 'boutique', x: true, src: CATALOGUE_URL, dt: '' },
  { n: 'Coffret 24 pièces', d: "Le grand coffret de la maison : deux fois le tour des douze saveurs.", c: ['coffrets'], k: ['signature'], o: ['cadeau', 'entreprise'], p: 82, ps: 'releve', pc: 24, i: ['coffret-24'], a: 'boutique', x: true, src: CATALOGUE_URL, dt: '' },
  { n: 'Coffret Tulipe', d: "Un bouquet qui ne fane pas : dix tulipes de chocolat posées sur leurs tiges imprimées, dans un coffret blanc.", c: ['coffrets'], k: ['signature', 'saint-valentin'], o: ['saint-valentin', 'fete-des-meres', 'cadeau'], p: 68, pc: 10, i: ['coffret-tulipe', 'coffret-tulipe-ouvert'], a: 'commande', star: true, src: IG + 'DUocqmCjeaR/', dt: '2026-02-11', note: 'Cité à nouveau dans la publication du 6 novembre 2026.' },
  { n: 'Coffret Printemps', d: "Un étui semé de fleurs des champs, douze bonbons marbrés à l'intérieur : éclats de fruits, pointes de praliné.", c: ['coffrets'], k: ['printemps'], o: ['fete-des-meres', 'cadeau'], p: 48, pc: 12, i: ['coffret-printemps', 'etui-printemps'], a: 'passee', src: IG + 'DXWc3SQDdid/', dt: '2026-04-20' },
  { n: 'Cycle Lunaire', d: "Une boîte noire ajourée aux phases de la lune. Dessous, des chocolats sculptés pour chacune d'elles. Imaginée pour Ramadan avec le studio Bakoo.", c: ['coffrets'], k: ['ramadan'], o: ['ramadan', 'cadeau'], p: 105, ps: 'releve', f: 'Boîte noire ajourée', i: ['cycle-lunaire'], a: 'passee', star: true, src: REEL + 'DVtFkZCjRVn/', dt: '2026-03-10', note: "Prix : étiquette lue sous un coffret noir de la photo de boutique, correspondance à confirmer. Date approximative." },
  { n: 'Coffret Automne', d: "Glands, champignons, marrons et bûches : sept formes cueillies en forêt, dans un étui aux couleurs de feuilles.", c: ['coffrets'], k: ['automne'], o: ['cadeau'], p: 45, i: ['coffret-automne', 'automne-champignons'], a: 'passee', src: IG + 'DP1tgNGDaRd/', dt: '2025-10-15' },
  { n: 'Coffret dix-huit cœurs', d: "Dix-huit cœurs, lisses ou taillés à facettes, du rouge vif au brun profond.", c: ['coffrets'], k: ['saint-valentin'], o: ['saint-valentin'], p: 65, pc: 18, i: ['coffret-18-coeurs', 'coeur-main'], a: 'passee', src: IG + 'DUeFf7tDco2/', dt: '2026-02-07' },
  { n: 'Coffret quatre cœurs', d: "Quatre cœurs et un ruban rouge frappé du logo.", c: ['coffrets'], k: ['saint-valentin'], o: ['saint-valentin'], p: 18, pc: 4, i: ['coffret-4-coeurs'], a: 'passee', src: IG + 'DULWYkajSjs/', dt: '2026-01-31' },
  { n: 'Coffret Enveloppe', d: "Un coffret plié comme une lettre d'amour, bordé de rouge. À l'intérieur, des bonbons en forme de cœur.", c: ['coffrets'], k: ['saint-valentin'], o: ['saint-valentin'], p: 46, i: ['coffret-enveloppe', 'coeur-main'], a: 'passee', src: REEL + 'DT57YiJjXqm/', dt: '2026-01-25', note: 'Date approximative.' },
  { n: 'Coffret Bakoo, papeterie et chocolat', d: "Un carnet, une tablette de chocolat au lait, un étui graphique : le cadeau d'entreprise imaginé avec le studio de papeterie Bakoo.", c: ['coffrets'], k: ['bakoo'], o: ['entreprise'], p: null, i: ['bakoo-coffret', 'bakoo-agendas'], a: 'commande', x: true, src: REEL + 'DRmXNWKjiYn/', dt: '2025-11-28', note: 'Date approximative.' },
  // ── Bonbons d'été
  { n: 'Granite', d: "Fruits rouges acidulés et citron, sous une coque de chocolat au lait.", c: ['bonbons'], k: ['ete'], p: 4, u: 'la pièce', fl: 'Lait, fruits rouges, citron', i: ['granite', 'ete'], a: 'boutique', star: true, src: IG + 'DcVv6ZvDX8h/', dt: '2026-08-22' },
  { n: 'Exotique', d: "Le fruit de la passion réveille la rondeur de la mangue, dans une coque fine et brillante.", c: ['bonbons'], k: ['ete'], p: 4, u: 'la pièce', fl: 'Mangue, fruit de la passion', i: ['exotique', 'ete'], a: 'boutique', src: IG + 'DclkBrNDY6L/', dt: '2026-08-28' },
  { n: 'Piña Colada', d: "Ganache à la noix de coco, confit d'ananas, chocolat blanc. Une coque bleue et jaune, comme une bille.", c: ['bonbons'], k: ['ete'], p: 4, u: 'la pièce', fl: 'Blanc, coco, ananas', i: ['pina-colada', 'ete'], a: 'boutique', src: IG + 'DceUMx3DZS3/', dt: '2026-08-25' },
  { n: 'Mojito', d: "Citron vert, menthe fraîche, coque jaune éclaboussée de noir.", c: ['bonbons'], k: ['ete'], p: 4, u: 'la pièce', fl: 'Citron vert, menthe', i: ['mojito', 'ete'], a: 'boutique', src: IG + 'Dct08EsjZkV/', dt: '2026-08-31' },
  { n: 'Baiser Tropical', d: "Le bonbon au kiwi de la collection d'été.", c: ['bonbons'], k: ['ete'], p: 4, u: 'la pièce', fl: 'Kiwi', i: ['kiwi'], a: 'saison', vf: 'a_verifier', pub: 'brouillon', src: REEL + 'DavgIKwjX4V/', dt: '2026-07-13', note: "Association nom et photo déduite par élimination : à valider avant publication. Date approximative." },
  { n: 'Bonbons de printemps', d: "Cinq bonbons pastel, dont certains portent une vraie petite fleur pressée sur la coque.", c: ['bonbons'], k: ['printemps'], o: ['fete-des-meres'], p: 20, pc: 5, i: ['bonbons-printemps'], a: 'passee', src: IG + 'DY-K1fgtkZr/', dt: '2026-05-30' },
  // ── Ramadan
  { n: 'La Zriga', d: "Ganache au chocolat blanc parfumée à l'eau de géranium, éclats de noisette, coque de chocolat noir : le dessert des soirées tunisiennes, en une bouchée.", c: ['bonbons'], k: ['ramadan'], o: ['ramadan'], p: 4, u: 'la pièce', fl: 'Noir, géranium, noisette', i: ['zriga'], a: 'passee', star: true, src: IG + 'DVUAmoKjXBB/', dt: '2026-02-28' },
  { n: 'Le Café turc', d: "Café arabica et fleur d'oranger dans une ganache enrobée de chocolat noir.", c: ['bonbons'], k: ['ramadan'], o: ['ramadan'], p: 4, u: 'la pièce', fl: "Noir, café, fleur d'oranger", i: ['cafe-turc'], a: 'passee', src: IG + 'DVRFFwijd9z/', dt: '2026-02-27' },
  { n: 'La Chamia', d: "Un cœur fondant de tahina et de chocolat blanc, relevé d'éclats de fruits secs, sous une coque noire constellée.", c: ['bonbons'], k: ['ramadan'], o: ['ramadan'], p: 4, u: 'la pièce', fl: 'Noir, tahina', i: ['chamia'], a: 'passee', src: IG + 'DVRileHjZgR/', dt: '2026-02-27' },
  { n: "Dattes farcies à l'amande", d: "Pâte de datte tendre, amande entière, fine coque de chocolat noir.", c: ['gourmandises'], k: ['ramadan'], o: ['ramadan'], p: 4, u: 'la pièce', fl: 'Noir, datte, amande', i: ['dattes-amande'], a: 'passee', src: IG + 'DVZQtG6DdnD/', dt: '2026-03-02' },
  { n: 'Dattes Rocher', d: "Une datte ouverte sur une pâte de noisette, une noisette entière, puis un glaçage rocher.", c: ['gourmandises'], k: ['ramadan'], o: ['ramadan', 'cadeau'], p: 38, f: 'Boîte nouée', i: ['dattes-rocher'], a: 'passee', src: IG + 'DVbY7Z_jZru/', dt: '2026-03-03' },
  { n: 'Samsa chocolatée', d: "La samsa croustillante aux fruits secs, trempée dans le chocolat. Pistache et chocolat blanc, ou noisette et chocolat au lait.", c: ['gourmandises'], k: ['ramadan'], o: ['ramadan'], p: 5, u: 'la pièce', v: [['Pistache, chocolat blanc', null], ['Noisette, chocolat au lait', null]], i: ['samsa'], a: 'passee', star: true, src: IG + 'DVWt3UGDVP3/', dt: '2026-03-01' },
  // ── Gourmandises
  { n: 'Mendiants signature', d: "De fins disques de chocolat noir, garnis à la main de noix, pistaches, amandes et noisettes torréfiées.", c: ['gourmandises'], k: ['signature'], o: ['cadeau'], p: 26, f: 'Boîte métal', i: ['mendiants', 'mendiants-trio'], a: 'boutique', star: true, src: IG + 'Ddi7n01De-x/', dt: '2026-09-21' },
  { n: 'Dragées amande et chocolat noir', d: "Des amandes entières, roulées dans le chocolat noir.", c: ['gourmandises'], k: ['signature'], p: 18, w: '100 g', f: 'Bocal', i: ['dragees'], a: 'boutique', src: IG + 'DZ7sW8TjZJP/', dt: '2026-06-23' },
  { n: 'Grignotines', d: "Amandes grillées et crêpe dentelle prises dans le chocolat, au lait ou noir. À picorer sans compter.", c: ['gourmandises'], k: ['signature'], p: 17.5, ps: 'releve', f: 'Sachet fenêtre', v: [['Chocolat au lait', 17.5], ['Chocolat noir', 17.5]], i: ['sachets', 'grignotines'], a: 'boutique', src: IG + 'DLr-BOootvH/', dt: '2025-07-04', note: "Prix : étiquette lue devant un sachet sur la photo de boutique, correspondance à confirmer." },
  { n: 'Truffes et rochers', d: "Un assortiment de truffes poudrées et de rochers pralinés aux éclats croustillants, au lait, noirs et blancs.", c: ['gourmandises'], k: ['signature'], o: ['cadeau'], p: 32, i: ['truffes'], a: 'boutique', star: true, src: IG + 'DOlbhM2jRT9/', dt: '2025-09-14' },
  { n: 'Granola au chocolat noir', d: "Flocons d'avoine, fruits secs et chocolat noir, toastés au four. Pour un yaourt, des fruits frais, ou la main dans le sachet.", c: ['petit-dejeuner'], k: ['signature'], p: 24, f: 'Sachet kraft', i: ['granola', 'granola-bol'], a: 'boutique', star: true, src: IG + 'DdMoFZgDUue/', dt: '2026-09-12' },
  { n: 'Pâte à tartiner noisette', d: "Une pâte brune et onctueuse, qui file de la cuillère. Faite pour le pain grillé du matin.", c: ['petit-dejeuner'], k: ['signature'], p: 26, w: '250 g', f: 'Pot en verre', i: ['tartiner', 'tartiner-coule', 'tartine'], a: 'boutique', star: true, src: IG + 'DZVjsYijVAj/', dt: '2026-06-08' },
  { n: 'Mousse Limoncello', d: "Citron frais et chocolat blanc, en mousse légère. À garder au frais jusqu'à la dernière minute.", c: ['mousses'], k: ['ete'], p: 14, w: '150 g', f: 'Pot en verre', i: ['mousse-limoncello'], a: 'boutique', star: true, src: IG + 'Dan69l5jZO9/', dt: '2026-07-10' },
  { n: 'Mousse café', d: "L'amertume du café, la douceur du chocolat, une texture qui prend son temps.", c: ['mousses'], k: ['ete'], p: 14, w: '150 g', f: 'Pot en verre', i: ['mousse-cafe'], a: 'boutique', src: IG + 'DaDMuVAjfMa/', dt: '2026-06-26' },
  { n: 'Sardines au chocolat', d: "Elles sont rangées dans leur boîte, mais elles sont au lait, fourrées à la noisette et au grué de cacao.", c: ['gourmandises'], k: ['ete'], o: ['cadeau'], p: 29, f: 'Boîte de conserve', fl: 'Lait, noisette, grué', v: [['Chocolat au lait', 29], ['Peintes à la main', 34]], i: ['sardines-lait', 'sardines-bleues'], a: 'saison', star: true, src: IG + 'DbqHab5jX9T/', dt: '2026-08-05' },
  { n: 'Cookies', d: "Bords croustillants, cœur moelleux, chocolat fondu et fruits secs torréfiés. Ils sortent du four de l'atelier.", c: ['biscuits'], k: ['signature'], p: 6, u: 'la pièce', v: [['Tout chocolat, noisette', 6], ['Pistache et fruits rouges', 6], ['Chocolat et amande', 6]], i: ['cookies', 'cookies-plaque', 'cookies-four'], a: 'boutique', star: true, src: IG + 'DdbjXMIjSVv/', dt: '2026-09-18' },
  { n: 'Cookie géant', d: "Le même cookie, format famille : chocolat fondu, praliné et noisettes, à couper en parts.", c: ['biscuits'], k: ['signature'], p: 45, f: 'À partager', i: ['cookie-xxl'], a: 'boutique', src: IG + 'DOtKjOBDcAV/', dt: '2025-09-17' },
  // ── Pâques, automne
  { n: 'Ménagerie de Pâques', d: "Chiens, chats et canards moulés à la main, en chocolat au lait ou noir.", c: ['figurines'], k: ['paques'], o: ['paques'], p: 28, v: [['Chien', 28], ['Chat', 28], ['Canard garni', 32]], i: ['paques-animaux', 'paques-canard'], a: 'passee', src: IG + 'DWwy3sTjcl9/', dt: '2026-04-05' },
  { n: 'Cloches de Pâques', d: "Des cloches patinées d'or, nouées d'un ruban, posées sur quelques petits œufs.", c: ['figurines'], k: ['paques'], o: ['paques'], p: 30, i: ['paques-cloches'], a: 'passee', src: IG + 'DWtfh1gDWhC/', dt: '2026-04-04' },
  { n: "Friture d'Halloween", d: "Citrouilles, fantômes et chauves-souris, en chocolat noir, au lait et blanc.", c: ['figurines'], k: ['automne'], o: ['halloween'], p: 22, i: ['halloween'], a: 'passee', src: IG + 'DQPQr2vjYJv/', dt: '2025-10-25' },
];

const FL: [string, string, Flavor['chocolate'], string, string][] = [
  ['ganache', 'Ganache nature', 'noir', '#d9cfc0', 'Une ganache sans détour, pour qui aime le cacao.'],
  ['orange', 'Orange', 'noir', '#e9a06a', "L'orange et le chocolat noir, sous une coque cuivrée."],
  ['coco', 'Noix de coco', 'noir', '#e6dfd0', 'Un cœur blanc de coco dans une coque éclaboussée.'],
  ['amande', 'Amandes', 'noir', '#dcbc95', 'Praliné amande et paillettes croustillantes.'],
  ['noisette', 'Noisettes', 'lait', '#e8d3a6', 'Une noisette entière au milieu du praliné : la préférée des clients, selon la maison.'],
  ['speculoos', 'Spéculoos', 'lait', '#e3ad78', 'Le biscuit épicé, en miettes sur une ganache au lait.'],
  ['caramel', 'Caramel beurre salé', 'lait', '#a9d3cb', 'Un caramel coulant sous une vague turquoise.'],
  ['cafe', 'Café', 'lait', '#cdb295', 'Ganache au café, coque marbrée de crème.'],
  ['fruits-rouges', 'Fruits rouges', 'blanc', '#eaa29c', 'Fruits rouges et ganache rosée, coque piquée de rouge.'],
  ['citron', 'Citron', 'blanc', '#f5cf5f', 'Du citron, et rien pour l’adoucir que le chocolat blanc.'],
  ['pistache', 'Pistache', 'blanc', '#b8cf97', 'Praliné pistache et pistache entière.'],
  ['fraise-vanille', 'Fraise vanille', 'blanc', '#f0b3a6', 'Une ganache vanille qui cache un cœur de fraise.'],
];
const flavors: Flavor[] = FL.map(([id, name, chocolate, color, note], i) => ({ id, name, chocolate, color, note, image: `b-${id}`, available: true, position: i }));

FL.forEach(([id, name, choc, , note]) => list.push({
  n: `Bonbon ${name.toLowerCase()}`, d: `${note} Chocolat ${choc === 'lait' ? 'au lait' : choc}. L'un des douze bonbons signature.`, c: ['bonbons'], k: ['signature'],
  p: 3.75, u: 'la pièce', fl: `${choc === 'lait' ? 'Au lait' : choc[0].toUpperCase() + choc.slice(1)}, ${name.toLowerCase()}`,
  i: [`b-${id}-paire`, ...(id === 'noisette' ? ['noisette-coupe'] : id === 'pistache' ? ['pistache-coupe'] : id === 'amande' ? ['amande-coupe'] : id === 'ganache' ? ['ganache-noire'] : [])],
  a: 'boutique', src: CATALOGUE_URL, dt: '', note: 'Prix fictif, déduit du coffret 4 pièces.',
}));

const products: Product[] = list.map((p, i) => ({
  id: slugify(p.n), slug: slugify(p.n), name: p.n, description: p.d, category_ids: p.c, collection_ids: p.k ?? [], occasions: p.o ?? [],
  price_millimes: p.p == null ? null : Math.round(p.p * 1000), price_status: p.ps ?? 'fictif', unit: p.u ?? '', weight: p.w ?? '', format: p.f ?? '',
  pieces: p.pc ?? null, flavor: p.fl ?? '', variants: (p.v ?? []).map(([name, x]) => ({ name, price_millimes: x == null ? null : x * 1000 })),
  images: p.i.map(img), availability: p.a, customizable: !!p.x, verification: p.vf ?? 'confirmee', publication: p.pub ?? 'publie', featured: !!p.star,
  position: i, source_url: p.src, source_date: p.dt, internal_note: p.note ?? '', updated_at: '2026-12-17',
}));

const col = (id: string, name: string, kind: Collection['kind'], season: string, image: string, gallery: string[], intro: string, body: string, src: string, position: number): Collection =>
  ({ id, slug: id, name, kind, season, image: img(image), gallery: gallery.map(img), intro, body, source_url: src, starts_at: '', ends_at: '', visible: true, position });

const collections: Collection[] = [
  col('fin-annee', "Fin d'année", 'saisonniere', 'Décembre 2026', 'noel-partage', ['avent-ouvert', 'bonbons-noel', 'table-noel'], 'Vert sapin, rouge, ivoire : les coques changent de robe pour les fêtes.', "Le calendrier de l'Avent revient pour sa deuxième année. Autour de lui, un coffret sous étui bordeaux et six bonbons mouchetés, du citron vert au caramel au beurre salé.", IG + 'Dg-aFeEjUro/', 0),
  col('signature', 'Les essentiels', 'permanente', "Toute l'année", 'coffret-16', ['coupes', 'mendiants', 'truffes'], "Ce que l'on retrouve d'une saison à l'autre.", 'Douze bonbons, cinq formats de coffret, et les gourmandises qui ne quittent pas les étagères.', CATALOGUE_URL, 1),
  col('ete', 'Été', 'saisonniere', 'Été 2026', 'ete', ['pina-colada', 'exotique', 'sardines-lait'], 'Mangue, passion, coco, citron vert : des bonbons en pleine lumière.', "Cinq bonbons fruités, des mousses à manger glacées et une boîte de sardines qui n'en contient pas.", REEL + 'DavgIKwjX4V/', 2),
  col('inkman', 'The Inkman et Archivart', 'collaboration', 'Juin 2026', 'inkman-livre', ['inkman-tablette'], "Un mot calligraphié, imprimé dans le chocolat.", "Le calligraphe The Inkman écrit « Sweet ». La maison le moule en relief. La galerie Archivart l'expose. De cette rencontre reste une tablette numérotée, rangée dans un livre de toile bleu nuit.", REEL + 'DaAW54BNKkw/', 3),
  col('ramadan', 'Ramadan', 'saisonniere', 'Février et mars 2026', 'cycle-lunaire', ['samsa', 'chamia', 'zriga'], 'Les desserts des veillées tunisiennes, racontés en chocolat.', "Zriga, chamia, café turc, samsa : la collection part des saveurs de la table familiale. Le coffret Cycle Lunaire, lui, regarde le ciel.", REEL + 'DV9RM9Fjf2y/', 4),
  col('printemps', 'Printemps', 'saisonniere', 'Avril et mai 2026', 'etui-printemps', ['coffret-printemps', 'bonbons-printemps', 'tablette-blanche'], 'Des fleurs sur les étuis, et jusque sur les coques.', "Un coffret comme un herbier, des bonbons pastel, une tablette blanche pour la fête des Mères.", IG + 'DXWc3SQDdid/', 5),
  col('paques', 'Pâques', 'saisonniere', 'Avril 2026', 'paques-animaux', ['paques-cloches', 'paques-canard'], 'Une ménagerie entière, à croquer par les oreilles.', 'Des moulages faits main, en chocolat pur beurre de cacao, garnis de petits œufs.', IG + 'DWwy3sTjcl9/', 6),
  col('saint-valentin', 'Saint-Valentin', 'saisonniere', 'Février 2026', 'coffret-4-coeurs', ['coeur-main', 'coffret-enveloppe', 'tablette-coeurs'], 'Des cœurs à facettes, et des lettres à croquer.', "Des coffrets pliés comme des enveloppes, des cœurs taillés comme des pierres, une tablette qui cache un caramel.", REEL + 'DUBbcn9DRn7/', 7),
  col('bakoo', 'Bakoo', 'collaboration', 'Depuis 2025', 'bakoo-coffret', ['bakoo-agendas', 'avent-cases'], 'La papeterie et le chocolat, dans le même coffret.', "Le studio Bakoo dessine, la maison garnit : coffrets d'entreprise, calendrier de l'Avent et Cycle Lunaire sont nés de ce duo.", REEL + 'DRmXNWKjiYn/', 8),
  col('automne', 'Automne et Halloween', 'saisonniere', 'Octobre 2025', 'automne-champignons', ['coffret-automne', 'halloween'], 'Champignons, glands et petits fantômes.', 'Une promenade en forêt qui finit en friandises.', IG + 'DP1tgNGDaRd/', 9),
];

const box = (n: number, price: number, cols: number, tagline: string, i: number): GiftBox => ({ id: `coffret-${n}`, name: `${n} pièces`, tagline, capacity: n, cols, image: `coffret-${n}.webp`, price_millimes: price * 1000, price_status: 'releve', available: true, min_quantity: 1, position: i });

const posts: [string, string, string, string | null, string | null][] = [
  ['Dg-aFeEjUro', 'bonbons-noel', 'Le sapin de Noël, en bonbons', 'bonbons-de-fin-d-annee', 'fin-annee'], ['Dg4gd_MDcCn', 'noel-partage', 'Un coffret qui passe de main en main', 'coffret-de-fin-d-annee', 'fin-annee'],
  ['Ddi7n01De-x', 'mendiants', 'Les mendiants signature', 'mendiants-signature', 'signature'], ['DcVv6ZvDX8h', 'granite', 'Granite, fruits rouges et citron', 'granite', 'ete'],
  ['DbqHab5jX9T', 'sardines-lait', 'Une boîte de sardines en chocolat', 'sardines-au-chocolat', 'ete'], ['DVy8U4djd9o', 'granola', 'Le granola du matin', 'granola-au-chocolat-noir', 'signature'],
  ['DUocqmCjeaR', 'coffret-tulipe', 'Le coffret Tulipe', 'coffret-tulipe', 'saint-valentin'], ['DWtfh1gDWhC', 'paques-cloches', 'Les cloches de Pâques', 'cloches-de-paques', 'paques'],
];

const sec = (id: string, label: string, title: string, text: string, image: string, cta_label: string, cta_href: string, position: number) => ({ id, label, title, text, image: image && img(image), cta_label, cta_href, visible: true, position });

const media = [...new Set([...products.flatMap(p => p.images), ...collections.flatMap(c => [c.image, ...c.gallery]), ...['hero', 'boutique', 'buffet', 'buffet-jardin', 'entreprise-don', 'entreprise-bureau', 'atelier-pochage', 'atelier-aerographe', 'atelier-demoulage', 'coupes'].map(img)])].map((src, i) => {
  const p = products.find(x => x.images.includes(src)); const c = collections.find(x => x.image === src || x.gallery.includes(src));
  const cat = /^(hero|boutique|buffet|entreprise|atelier|coffret-\d+\.|b-)/.test(src) && src !== 'hero.webp' && src !== 'buffet.webp' && !/pochage|aerographe/.test(src);
  return { id: src, src, alt: p ? p.name : c ? `Collection ${c.name}` : ({ hero: "Calendrier de l'Avent en kraft et bordeaux, près d'une couronne de feuilles", boutique: 'Étagères de la boutique, coffrets et tablettes', buffet: 'Buffet de chocolats sur présentoirs', 'buffet-jardin': 'Buffet chocolaté dressé dans un jardin', 'entreprise-don': 'Un coffret offert de la main à la main', 'atelier-pochage': 'Chocolat poché dans un moule', 'atelier-aerographe': "Coloration d'un moule à l'aérographe", 'atelier-demoulage': 'Bonbons démoulés' } as Record<string, string>)[src.replace('.webp', '')] ?? src,
    kind: /atelier/.test(src) ? 'Fabrication' : /buffet/.test(src) ? 'Événements' : /entreprise|bakoo/.test(src) ? 'Cadeaux professionnels' : /boutique/.test(src) ? 'Boutique' : /coffret|avent|cycle/.test(src) ? 'Coffrets' : /tablette|dubai|letters/.test(src) ? 'Tablettes' : /inkman/.test(src) ? 'Collaborations' : 'Chocolats',
    source_url: cat ? CATALOGUE_URL : src === 'hero.webp' ? IG + 'DgiTIr6DRSn/' : /pochage/.test(src) ? IG + 'DWPRRxiDW5j/' : /aerographe/.test(src) ? IG + 'DTgJK0LjVd_/' : src === 'buffet.webp' ? REEL + 'DTVcdP-DZVx/' : p?.source_url ?? c?.source_url ?? '', published_at: p?.source_date ?? '', rights: 'a_obtenir' as const, position: i };
});

export const seed: DB = {
  products, collections, flavors, media,
  categories: ([
    ['bonbons', 'Bonbons', 'Coques peintes à la main, pralinés, ganaches et fruits.', 'coupes'],
    ['coffrets', 'Coffrets', "De quatre à vingt-quatre pièces, et ceux que l'on ne voit qu'une saison.", 'coffret-12'],
    ['tablettes', 'Tablettes', 'Classiques ou garnies, à casser en morceaux.', 'tablette-praline'],
    ['gourmandises', 'Gourmandises', 'Mendiants, truffes, dragées, grignotines et autres surprises.', 'truffes'],
    ['biscuits', 'Cookies', "Cuits à l'atelier, à manger tièdes.", 'cookies'],
    ['petit-dejeuner', 'Petit-déjeuner', 'Le granola et la pâte à tartiner.', 'tartine'],
    ['mousses', 'Mousses', 'En pot, à sortir du frais.', 'mousse-limoncello'],
    ['figurines', 'Figurines', 'Moulages de Pâques et fritures de saison.', 'paques-animaux'],
  ] as const).map(([id, name, description, image], position) => ({ id, slug: id, name, description, image: img(image), parent_id: null, position, visible: true })),
  gift_boxes: [box(4, 15, 2, 'La petite attention', 0), box(6, 22, 3, 'La dégustation', 1), box(12, 42, 6, "L'emblématique", 2), box(16, 56, 4, 'À partager', 3), box(24, 82, 6, 'Le grand voyage', 4)],
  customization_options: [
    { id: 'r-ivoire', kind: 'ruban', name: 'Ivoire', color: '#f4eee2', supplement_millimes: 0, available: true, position: 0 },
    { id: 'r-rouge', kind: 'ruban', name: 'Rouge', color: '#c3202b', supplement_millimes: 0, available: true, position: 1 },
    { id: 'r-bordeaux', kind: 'ruban', name: 'Bordeaux', color: '#5b1a26', supplement_millimes: 0, available: true, position: 2 },
    { id: 'r-nuit', kind: 'ruban', name: 'Bleu nuit', color: '#1e2a44', supplement_millimes: 0, available: true, position: 3 },
    { id: 'e-carte', kind: 'extra', name: 'Carte écrite à la main', color: '', supplement_millimes: 3000, available: true, position: 4 },
    { id: 'e-etui', kind: 'extra', name: 'Étui de saison', color: '', supplement_millimes: 5000, available: true, position: 5 },
    { id: 'e-logo', kind: 'extra', name: "Logo d'entreprise (sur devis)", color: '', supplement_millimes: 0, available: true, position: 6 },
  ],
  instagram_posts: posts.map(([code, image, caption, product_id, collection_id], position) => ({ id: code, url: IG + code + '/', caption, date: '', image: img(image), product_id, collection_id, on_home: true, validated: true, position })),
  homepage_sections: [
    sec('hero', 'Bannière', 'Le chocolat, dans sa plus belle expression.', "Vingt-quatre cases, vingt-quatre chocolats : le calendrier de l'Avent est encore disponible sur commande.", 'hero', 'Découvrir nos créations', '/creations', 0),
    sec('familles', 'Familles de produits', 'Par où commencer ?', '', '', '', '', 1),
    sec('selection', 'Sélection', 'En ce moment', '', '', 'Voir toutes les créations', '/creations', 2),
    sec('signature', 'Douze bonbons signature', 'Douze saveurs, douze coques', "Coupez-en un : c'est là que tout se joue.", '', 'Composer mon coffret', '/coffret', 3),
    sec('univers', "L'univers Alexandre", "Approuvé d'abord à la table familiale", "Alexandre, c'est le prénom d'un enfant. Sa mère a changé de métier pour apprendre le chocolat, et rien n'entre en boutique sans qu'il ait goûté. Les ingrédients sont naturels, sans conservateurs ni arômes artificiels.", 'boutique', 'Entrer dans la maison', '/univers', 4),
    sec('offrir', "L'art d'offrir", 'Un écrin, cinq formats', "Le même écrin blanc, de quatre à vingt-quatre pièces. Choisissez la taille, nous soignons le ruban.", '', 'Découvrir nos coffrets', '/creations?categorie=coffrets', 5),
    sec('matiere', 'La matière', 'Le chocolat se regarde aussi', "Une sardine, un sapin de bulles, un cœur à facettes. Avant d'être mangées, ces pièces sont dessinées, moulées, peintes.", '', 'Voir les collections', '/collections', 6),
    sec('savoir_faire', 'Le savoir-faire', "À l'atelier, tout passe par la main", '', '', 'Voir le savoir-faire', '/univers', 7),
    sec('sur_mesure', 'Sur mesure et événements', 'Un buffet que vos invités finiront', "Mariages, naissances, vernissages : la maison compose la table, l'habille de fleurs fraîches et assure le service le jour J.", 'buffet-jardin', 'Préparer un événement', '/sur-mesure', 8),
    sec('entreprises', 'Entreprises', 'Votre nom sur la boîte, notre soin à l’intérieur', "Coffrets à vos couleurs, saveurs créées pour vous, quantités selon vos équipes. Mercedes-Benz Tunisie compte parmi les références de la maison.", 'entreprise-don', 'Demander un devis', '/entreprises', 9),
    sec('collaborations', 'Collaborations', 'Quand un calligraphe signe une tablette', "The Inkman a écrit un mot. Il se mange.", 'inkman-tablette', 'Découvrir la collaboration', '/collections/inkman', 10),
    sec('instagram', 'Instagram', 'La vie de la maison, en images', '', '', "Suivre l'univers Alexandre", 'https://www.instagram.com/alexandrelechocolatier/', 11),
    sec('boutique', 'Notre boutique', 'Aux Berges du Lac', "Poussez la porte, les cookies sortent peut-être du four.", '', 'Nous contacter', '/contact', 12),
  ],
  requests: ([
    ['entreprise', 'nouveau', 'Exemple A (fictif)', 'Société Exemple', '120 coffrets de fin d’année', 'Coffrets 12 pièces avec logo, pour les équipes.', { Quantité: '120', Budget: 'À définir' }, '2026-12-16T09:20:00'],
    ['evenement', 'en_cours', 'Exemple B (fictif)', '', 'Buffet de mariage, 180 invités', 'Réception en extérieur, dominante blanc et rose poudré.', { Invités: '180', Occasion: 'Mariage' }, '2026-12-14T15:05:00'],
    ['coffret', 'devis_envoye', 'Exemple C (fictif)', '', 'Coffret 16 pièces, ruban bordeaux', 'Moitié pistache, moitié noisette.', { Format: '16 pièces', Ruban: 'Bordeaux' }, '2026-12-12T11:40:00'],
    ['contact', 'traite', 'Exemple D (fictif)', '', "Question sur les horaires", 'Êtes-vous ouverts dimanche ?', {}, '2026-12-10T18:02:00'],
  ] as const).map(([kind, status, name, company, subject, message, details, created_at], i) => ({ id: `demo-${i}`, kind, status, name, company, email: 'exemple@exemple.tn', phone: '00 000 000', subject, message, details: { ...details } as Record<string, string>, notes: '', fictitious: true, created_at })),
  audit_logs: [],
  site_settings: [{
    id: 'site', brand: 'Alexandre Le Chocolatier', baseline: 'Chocolat artisanal, Tunis', address: 'Rue du Lac Constance, Les Berges du Lac, Tunis', address_verified: false,
    phones: ['+216 29 715 582', '+216 53 988 972', '+216 29 794 608'], whatsapp: '+216 29 906 314', email: 'alexandrelechocolatier@gmail.com',
    instagram: 'https://www.instagram.com/alexandrelechocolatier/', facebook: '', tiktok: 'https://www.tiktok.com/@alexandrelechocolatier', linkedin: 'https://www.linkedin.com/company/alexandre-le-chocolatier/',
    hours: '', seo_title: 'Alexandre Le Chocolatier, chocolat artisanal à Tunis', seo_description: 'Bonbons, tablettes et coffrets de chocolat artisanal aux Berges du Lac, à Tunis. Cadeaux, buffets et coffrets d’entreprise sur mesure.',
    legal: "Mentions légales à compléter par la maison : raison sociale, matricule fiscal, registre national des entreprises, responsable de publication, hébergeur.",
    privacy: "Politique de confidentialité à compléter et à faire valider : finalités, durée de conservation des demandes, droits des personnes, contact. Les traitements de données personnelles en Tunisie relèvent de l'INPDP.",
    logo: 'logo.png', favicon: 'cabosse.png', enable_configurator: true, enable_events: true, enable_b2b: true, show_prices: true,
  }],
};
