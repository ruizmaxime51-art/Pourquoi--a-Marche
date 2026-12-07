'use client';

import { useMemo, useState } from 'react';

// 1 °f = 10 mg/L de CaCO₃ = 0,1 mmol/L d'ions Ca²⁺ + Mg²⁺.
// Chaque ion Ca²⁺ ou Mg²⁺ immobilise deux anions de savon : Ca²⁺ + 2 RCOO⁻ → (RCOO)₂Ca↓.
// Masse molaire moyenne d'un savon de sodium courant (oléate, stéarate) ≈ 300 g/mol.
// Savon immobilisé ≈ 0,1 mmol × 2 × 300 mg/mmol = 60 mg par litre et par °f.
export const SOAP_LOST_G_PER_L_PER_F = 0.06;

function classify(th) {
  if (th < 8) return { key: 'tres-douce', label: 'Eau très douce' };
  if (th < 15) return { key: 'douce', label: 'Eau douce' };
  if (th < 30) return { key: 'moyenne', label: 'Eau moyennement dure à dure' };
  return { key: 'dure', label: 'Eau dure à très dure' };
}

const fmt = (n, d = 1) => n.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });

export default function HardWaterLaundryTool() {
  const [hardness, setHardness] = useState(30);
  const [water, setWater] = useState(15);
  const [soapDose, setSoapDose] = useState(30);
  const [temperature, setTemperature] = useState(40);

  const r = useMemo(() => {
    const th = Number(hardness);
    const litres = Number(water);
    const dose = Number(soapDose);
    const lost = SOAP_LOST_G_PER_L_PER_F * th * litres;
    const share = dose > 0 ? Math.min(100, (lost / dose) * 100) : 0;
    const left = Math.max(0, dose - lost);
    const cls = classify(th);

    let level = 'low';
    let label = 'Risque faible de dépôt';
    let message = "L'eau ne neutralise qu'une petite part du savon. Bien rincer suffit en général.";
    if (share >= 25 && share < 60) {
      level = 'medium';
      label = 'Risque modéré de dépôt';
      message = "Une part importante du savon devient du savon calcaire, insoluble. C'est lui qui grise le linge et encrasse la machine. Un adoucissant de lavage ou une eau moins dure deviennent utiles.";
    }
    if (share >= 60) {
      level = 'high';
      label = 'Risque élevé de dépôt';
      message = "La majorité du savon est neutralisée par le calcaire avant de laver. Ajouter du savon ne règle pas le problème : il forme encore plus de dépôt. Une lessive au savon n'est pas adaptée à cette eau sans adoucissant.";
    }
    const notes = [];
    if (Number(temperature) < 30) notes.push("À froid, le savon se dissout mal : le risque de résidus augmente encore.");
    if (left <= 0) notes.push("Le savon de votre dose ne suffit même pas à neutraliser le calcaire de l'eau du lavage.");
    return { th, cls, lost, share, left, level, label, message, notes };
  }, [hardness, water, soapDose, temperature]);

  return (
    <div className="tool-card">
      <div className="tool-grid">
        <label>
          Dureté de l'eau <strong>{hardness} °f</strong>
          <input type="range" min="0" max="50" value={hardness} onChange={(e) => setHardness(e.target.value)} />
        </label>
        <label>
          Eau du lavage <strong>{water} L</strong>
          <input type="range" min="5" max="60" step="1" value={water} onChange={(e) => setWater(e.target.value)} />
        </label>
        <label>
          Savon par lavage <strong>{soapDose} g</strong>
          <input type="range" min="5" max="80" step="5" value={soapDose} onChange={(e) => setSoapDose(e.target.value)} />
        </label>
        <label>
          Température <strong>{temperature} °C</strong>
          <input type="range" min="20" max="90" step="10" value={temperature} onChange={(e) => setTemperature(e.target.value)} />
        </label>
      </div>

      <dl className="tool-figures">
        <div><dt>Votre eau</dt><dd>{r.cls.label}</dd></div>
        <div><dt>Savon neutralisé par le calcaire</dt><dd>≈ {fmt(r.lost)} g</dd></div>
        <div><dt>Part de votre dose perdue</dt><dd>≈ {fmt(r.share, 0)} %</dd></div>
        <div><dt>Savon restant pour laver</dt><dd>≈ {fmt(r.left)} g</dd></div>
      </dl>

      <div className={`tool-result ${r.level}`} role="status">
        <div className="tool-result-label">{r.label}</div>
        <p>{r.message}</p>
        {r.notes.map((n) => <p key={n}>{n}</p>)}
      </div>
      <p className="tool-disclaimer">
        Calcul théorique : 60 mg de savon neutralisés par litre et par degré français. Le textile, la machine,
        les autres ingrédients de la lessive et le rinçage changent le résultat réel.
      </p>
    </div>
  );
}
