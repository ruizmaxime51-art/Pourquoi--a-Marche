// Calcul du sel pour la lacto-fermentation.
// Deux bases de calcul, toujours affichées :
//  - salage à sec : % du poids des légumes (Clemson : 2,25 à 2,5 % pour la choucroute) ;
//  - saumure : % du poids de l'eau (Illinois : ≈ 5 % pour des légumes en morceaux,
//    3 % pour des légumes émincés).
export const brinePresets = [
  { id: 'chou', label: 'Chou émincé (choucroute, chou rouge)', mode: 'sec', percent: 2.3, min: 2.25, max: 2.5, source: 'clemson-sauerkraut' },
  { id: 'emince', label: 'Légumes émincés en saumure', mode: 'saumure', percent: 3, min: 3, max: 3, source: 'illinois-fermenting' },
  { id: 'morceaux', label: 'Légumes en morceaux ou bâtonnets (carottes, radis, chou-fleur)', mode: 'saumure', percent: 5, min: 4.75, max: 5, source: 'illinois-fermenting' },
  { id: 'libre', label: 'Autre : je choisis le pourcentage', mode: 'saumure', percent: 3, min: null, max: null, source: null },
];

const n = (v) => {
  const x = Number(String(v).replace(',', '.'));
  return Number.isFinite(x) && x > 0 ? x : 0;
};

export function calculateBrine({ mode, vegetables, water, percent }) {
  const veg = n(vegetables);
  const wat = mode === 'saumure' ? n(water) : 0;
  const pct = Math.min(15, n(percent));
  const base = mode === 'sec' ? veg : wat;
  const salt = (base * pct) / 100;
  // Après équilibre, le sel se répartit dans toute l'eau du bocal (eau ajoutée et eau des légumes).
  // Approximation : les légumes sont assimilés à de l'eau (ils en contiennent souvent 85 à 95 %).
  const total = veg + wat + salt;
  const equilibrium = total > 0 ? (salt / total) * 100 : 0;
  const warnings = [];
  if (pct > 0 && pct < 2) warnings.push('Moins de 2 % : en dessous des repères des sources citées. Le risque de légumes mous ou d’altération augmente.');
  if (pct > 6) warnings.push('Au-dessus de 6 % : la fermentation risque d’être très lente et le résultat très salé.');
  if (mode === 'saumure' && wat === 0) warnings.push('Indiquez la quantité d’eau de la saumure.');
  if (mode === 'sec' && veg === 0) warnings.push('Indiquez le poids des légumes.');
  return { base, salt, equilibrium, pct, warnings };
}
