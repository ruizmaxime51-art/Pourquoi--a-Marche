'use client';

import { useMemo, useState } from 'react';
import { calculateDilution, oilLimits, usages } from '@/lib/dilution';

const fmt = (v, d = 2) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });

export default function DilutionCalculator() {
  const [productMass, setProductMass] = useState(100);
  const [usage, setUsage] = useState('courant');
  const [oil, setOil] = useState('aucune');
  const [profile, setProfile] = useState('adulte');

  const r = useMemo(() => calculateDilution({ productMass, usage, oil, profile }), [productMass, usage, oil, profile]);

  return (
    <div className="tool-card">
      <div className="tool-grid">
        <label>
          Pour qui ?
          <select value={profile} onChange={(e) => setProfile(e.target.value)}>
            <option value="adulte">Un adulte</option>
            <option value="enceinte">Une femme enceinte ou qui allaite</option>
            <option value="enfant">Un enfant</option>
          </select>
        </label>
        <label>
          Masse du produit fini <strong>{productMass} g</strong>
          <input type="number" min="0" step="5" inputMode="decimal" value={productMass} onChange={(e) => setProductMass(e.target.value)} />
        </label>
        <label>
          Usage
          <select value={usage} onChange={(e) => setUsage(e.target.value)}>
            {usages.map((u) => <option key={u.id} value={u.id}>{u.label} ({u.percent} %)</option>)}
          </select>
        </label>
        <label>
          Huile essentielle
          <select value={oil} onChange={(e) => setOil(e.target.value)}>
            {oilLimits.map((o) => <option key={o.id} value={o.id}>{o.label}{o.max !== null ? ` (max ${o.max} %)` : ''}</option>)}
          </select>
        </label>
      </div>

      {r.blocked ? (
        <div className="tool-result high" role="status">
          <div className="tool-result-label">Déconseillé sans avis d’un professionnel de santé</div>
          <p>
            L’Anses déconseille les huiles essentielles aux enfants et aux femmes enceintes, car certaines contiennent des
            substances neurotoxiques ou toxiques pour le fœtus. Ce calculateur ne propose donc pas de dose pour ce profil.
          </p>
        </div>
      ) : (
        <>
          <dl className="tool-figures">
            <div><dt>Dilution retenue</dt><dd>{fmt(r.percent, 1)} %</dd></div>
            <div><dt>Huile essentielle à peser</dt><dd>{fmt(r.grams)} g</dd></div>
            <div><dt>Soit environ</dt><dd>{fmt(r.ml)} mL · ≈ {r.drops} gouttes</dd></div>
            <div><dt>Reste du produit</dt><dd>{fmt(r.carrier, 1)} g</dd></div>
          </dl>
          {r.limitedBy && (
            <div className="tool-result medium" role="status">
              <div className="tool-result-label">Limité à {fmt(r.limitedBy.max, 1)} %</div>
              <p>L’huile de {r.limitedBy.label.toLowerCase()} est limitée à {fmt(r.limitedBy.max, 1)} % ({r.limitedBy.reason}).</p>
            </div>
          )}
        </>
      )}
      <p className="tool-disclaimer">
        Les gouttes sont approximatives : leur taille dépend de l’huile et du compte-gouttes. Pour les petites quantités,
        pesez avec une balance au 0,01 g. Ne jamais appliquer une huile essentielle pure sur la peau ou les muqueuses.
      </p>
    </div>
  );
}
