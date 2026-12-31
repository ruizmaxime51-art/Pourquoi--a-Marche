// Génère docs/pinterest-janvier.csv : 45 épingles, 3 par jour du 1er au 15 janvier 2027.
// Pages nouvelles au format jaune (/pins/<slug>.png), recettes déjà épinglées au format plein cadre (/pins/v2/).
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { pins, tableaux, tableauDe } from '../lib/pins.js';
import { planJanvier } from '../lib/planJanvier.js';

const SITE = 'https://www.chimiemaison.fr';
const meta = (slug) => matter(fs.readFileSync(path.join('content', `${slug}.md`), 'utf8')).data;

const slots = planJanvier();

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
