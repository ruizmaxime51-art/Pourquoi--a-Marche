// Génère docs/pinterest-janvier.csv : 45 épingles, 3 par jour du 1er au 15 janvier 2027.
// Pages nouvelles au format jaune (/pins/<slug>.png), recettes déjà épinglées au format plein cadre (/pins/v2/).
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { pins, tableaux, tableauDe, importJanvier, repinsV2 } from '../lib/pins.js';

const SITE = 'https://www.chimiemaison.fr';
const meta = (slug) => matter(fs.readFileSync(path.join('content', `${slug}.md`), 'utf8')).data;

// Ordre des nouvelles pages : saison d'abord (couronne des rois avant l'Épiphanie), crêpes vers la mi-janvier.
const nouvelles = [
  'couronne-des-rois-levain', 'buee-condensation-fenetres-hiver', 'degivrant-pare-brise-maison',
  'bicarbonate-vinaigre-ca-nettoie', 'absorbeur-humidite-hygrometre', 'notion-pectine-gelification',
  'yaourtiere-ou-pas', 'notion-calcaire-durete-eau', 'cocotte-pain-levain', 'notion-emulsions-cosmetiques',
  'materiel-kombucha', 'notion-sel-osmose-conservation', 'crepes-au-levain', 'quel-thermometre-cuisine',
  'notion-enzymes-oxygene-actif-linge', 'sterilisateur-bocaux', 'notion-oxydation-huiles-rancissement',
];
if (nouvelles.length !== importJanvier.length || nouvelles.some((s) => !importJanvier.includes(s))) throw new Error('liste nouvelles ≠ importJanvier');

const heures = ['08:00:00', '13:00:00', '20:00:00'];
const slots = [];
let n = 0, r = 0;
for (let jour = 1; jour <= 15; jour += 1) {
  const date = `2027-01-${String(jour).padStart(2, '0')}`;
  // 17 nouvelles + 28 reprises : deux nouvelles les jours 1 et 2, une ensuite.
  const plan = jour <= 2 ? ['n', 'r', 'n'] : ['n', 'r', 'r'];
  plan.forEach((k, i) => slots.push({ k, date: `${date}T${heures[i]}`, slug: k === 'n' ? nouvelles[n++] : repinsV2[r++] }));
}
if (n !== 17 || r !== 28) throw new Error(`répartition ${n}/${r}`);

const motDoc = { recette: 'Dans la recette', guide: 'Dans le guide', notion: "Dans l'article", comparatif: 'Dans le comparatif', repere: "Dans l'article" };
const csv = (v) => (/[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const lignes = [['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']];
for (const { k, date, slug } of slots) {
  const p = pins[slug]; const m = meta(slug);
  if (!p) throw new Error(`pas d'épingle pour ${slug}`);
  const cle = tableauDe(slug, m.category); const board = tableaux[cle]?.nom;
  if (!board) throw new Error(`pas de tableau pour ${slug}`);
  const titre = `${p.accroche} – ${p.promesse}`.slice(0, 100);
  let desc = `${m.excerpt} ${motDoc[m.type] || 'Sur la page'} : ${(m.takeaways || []).join(' · ')}. Explications scientifiques sourcées sur chimiemaison.fr.`;
  if (desc.length > 500) desc = `${m.excerpt} Explications scientifiques sourcées sur chimiemaison.fr.`.slice(0, 500);
  // Photo sous licence Creative Commons : le crédit accompagne l'épingle.
  const c = m.imageCredit;
  if (c && /IA/.test(c.label || '')) desc = `${desc} Image générée par IA.`;
  if (c && /CC/.test(c.license || '')) desc = `${desc} Photo : ${c.author}, ${c.source}, ${c.license.replace(/^licence /, '')}.`;
  const media = k === 'n' ? `${SITE}/pins/${slug}.png` : `${SITE}/pins/v2/${slug}.png`;
  const lien = `${SITE}/articles/${slug}?utm_source=pinterest&utm_medium=social&utm_campaign=${k === 'n' ? 'janvier27' : 'janvier27-v2'}`;
  const sujet = (m.seoTitle || m.title).split(/[:?]/)[0].trim().toLowerCase();
  lignes.push([titre, media, board, '', desc, lien, date, `${sujet}, ${board.toLowerCase()}, fait maison, DIY`]);
}
fs.writeFileSync('docs/pinterest-janvier.csv', lignes.map((l) => l.map(csv).join(',')).join('\n') + '\n');
console.log(`PASS — ${lignes.length - 1} épingles écrites dans docs/pinterest-janvier.csv`);
