// Dilution des huiles essentielles dans un produit cosmétique.
// Repères adultes (Tisserand & Young, Essential Oil Safety, repris par Aromatics International) :
// 1 % usage prolongé ou peau sensible, 2 % usage courant, 3 % usage ponctuel et court.
// 1 % ≈ 5 à 6 gouttes pour 30 mL : une goutte vaut donc environ 0,05 mL.
export const usages = [
  { id: 'sensible', label: 'Usage prolongé ou peau sensible', percent: 1 },
  { id: 'courant', label: 'Usage courant (corps, baume, savon)', percent: 2 },
  { id: 'ponctuel', label: 'Usage ponctuel et court', percent: 3 },
];

// Limites propres à certaines huiles (Tisserand Institute).
export const oilLimits = [
  { id: 'aucune', label: 'Une autre huile essentielle', max: null, reason: null },
  { id: 'girofle', label: 'Clou de girofle', max: 0.5, reason: 'risque d’allergie cutanée' },
  { id: 'citron', label: 'Citron', max: 2, reason: 'risque de phototoxicité' },
  { id: 'pamplemousse', label: 'Pamplemousse', max: 4, reason: 'risque de phototoxicité' },
];

export const DROP_ML = 0.05;
export const EO_DENSITY = 0.9; // g/mL, ordre de grandeur pour la plupart des huiles essentielles

export function calculateDilution({ productMass, usage, oil, profile }) {
  const mass = Math.max(0, Number(String(productMass).replace(',', '.')) || 0);
  const u = usages.find((x) => x.id === usage) || usages[1];
  const o = oilLimits.find((x) => x.id === oil) || oilLimits[0];
  if (profile === 'enfant' || profile === 'enceinte') {
    return { blocked: true, percent: 0, grams: 0, ml: 0, drops: 0, limitedBy: null };
  }
  let percent = u.percent;
  let limitedBy = null;
  if (o.max !== null && o.max < percent) {
    percent = o.max;
    limitedBy = o;
  }
  const grams = (mass * percent) / 100;
  const ml = grams / EO_DENSITY;
  const drops = Math.round(ml / DROP_ML);
  return { blocked: false, percent, grams, ml, drops, limitedBy, carrier: mass - grams };
}
