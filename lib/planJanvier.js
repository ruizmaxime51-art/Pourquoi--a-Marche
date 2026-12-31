// Calendrier des épingles de janvier 2027 : 3 par jour (9 h, 14 h, 21 h, heure de Paris) du 1er au 15.
// Partagé par le flux RSS (publication automatique, au fil des dates) et par le générateur du CSV.
import { importJanvier, repinsV2 } from './pins.js';

export const nouvellesJanvier = [
  'couronne-des-rois-levain', 'buee-condensation-fenetres-hiver', 'degivrant-pare-brise-maison',
  'bicarbonate-vinaigre-ca-nettoie', 'absorbeur-humidite-hygrometre', 'notion-pectine-gelification',
  'yaourtiere-ou-pas', 'notion-calcaire-durete-eau', 'cocotte-pain-levain', 'notion-emulsions-cosmetiques',
  'materiel-kombucha', 'notion-sel-osmose-conservation', 'crepes-au-levain', 'quel-thermometre-cuisine',
  'notion-enzymes-oxygene-actif-linge', 'sterilisateur-bocaux', 'notion-oxydation-huiles-rancissement',
];

export function planJanvier() {
  if (nouvellesJanvier.length !== importJanvier.length || nouvellesJanvier.some((s) => !importJanvier.includes(s))) {
    throw new Error('nouvellesJanvier ≠ importJanvier');
  }
  const heures = ['08:00:00', '13:00:00', '20:00:00'];
  const slots = [];
  let n = 0;
  let r = 0;
  for (let jour = 1; jour <= 15; jour += 1) {
    const date = `2027-01-${String(jour).padStart(2, '0')}`;
    const plan = jour <= 2 ? ['n', 'r', 'n'] : ['n', 'r', 'r'];
    plan.forEach((k, i) =>
      slots.push({ k, date: `${date}T${heures[i]}`, slug: k === 'n' ? nouvellesJanvier[n++] : repinsV2[r++] }),
    );
  }
  if (n !== nouvellesJanvier.length || r !== repinsV2.length) throw new Error(`répartition ${n}/${r}`);
  return slots;
}
