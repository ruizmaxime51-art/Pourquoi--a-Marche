'use client';

import { useMemo, useState } from 'react';
import { brinePresets, calculateBrine } from '@/lib/brine';

const fmt = (v, d = 1) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });

export default function BrineCalculator() {
  const [presetId, setPresetId] = useState('chou');
  const preset = brinePresets.find((p) => p.id === presetId);
  const [mode, setMode] = useState(preset.mode);
  const [percent, setPercent] = useState(preset.percent);
  const [vegetables, setVegetables] = useState(1000);
  const [water, setWater] = useState(500);

  function choose(id) {
    const p = brinePresets.find((x) => x.id === id);
    setPresetId(id);
    setMode(p.mode);
    setPercent(p.percent);
  }

  const r = useMemo(() => calculateBrine({ mode, vegetables, water, percent }), [mode, vegetables, water, percent]);
  const baseLabel = mode === 'sec' ? 'du poids des légumes' : 'du poids de l’eau';

  return (
    <div className="tool-card">
      <div className="tool-section">
        <label htmlFor="brine-preset"><strong>Que fermentez-vous ?</strong></label>
        <select id="brine-preset" value={presetId} onChange={(e) => choose(e.target.value)}>
          {brinePresets.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
        {presetId === 'libre' && (
          <fieldset className="filter-buttons" style={{ marginTop: 12 }}>
            <legend className="sr-only">Méthode</legend>
            <button type="button" aria-pressed={mode === 'sec'} onClick={() => setMode('sec')}>Salage à sec</button>
            <button type="button" aria-pressed={mode === 'saumure'} onClick={() => setMode('saumure')}>Saumure</button>
          </fieldset>
        )}
      </div>

      <div className="tool-grid">
        <label>
          Poids des légumes préparés <strong>{vegetables} g</strong>
          <input type="number" min="0" step="10" inputMode="decimal" value={vegetables} onChange={(e) => setVegetables(e.target.value)} />
        </label>
        {mode === 'saumure' && (
          <label>
            Eau de la saumure <strong>{water} g</strong>
            <input type="number" min="0" step="10" inputMode="decimal" value={water} onChange={(e) => setWater(e.target.value)} />
          </label>
        )}
        <label>
          Sel <strong>{fmt(Number(percent), 2)} % {baseLabel}</strong>
          <input type="range" min="1" max="8" step="0.05" value={percent} onChange={(e) => setPercent(e.target.value)} />
        </label>
      </div>

      <dl className="tool-figures">
        <div><dt>Sel à peser</dt><dd>{fmt(r.salt)} g</dd></div>
        <div><dt>Base du calcul</dt><dd>{fmt(r.base, 0)} g {mode === 'sec' ? 'de légumes' : 'd’eau'}</dd></div>
        {mode === 'saumure' && <div><dt>Salinité finale estimée dans le bocal</dt><dd>≈ {fmt(r.equilibrium)} %</dd></div>}
      </dl>

      {preset.min !== null && (
        <p className="tool-disclaimer">
          Repère des sources pour ce cas : {preset.min === preset.max ? `${fmt(preset.min, 2)} %` : `${fmt(preset.min, 2)} à ${fmt(preset.max, 2)} %`} {baseLabel}.
        </p>
      )}
      {r.warnings.length > 0 && (
        <ul className="tool-alert-list">{r.warnings.map((w) => <li key={w}>{w}</li>)}</ul>
      )}
      <p className="tool-disclaimer">
        Pesez le sel : une cuillère de gros sel et une cuillère de sel fin n’ont pas la même masse. Utilisez un sel sans iode ni
        antiagglomérant. La salinité finale suppose que les légumes se comportent comme de l’eau ; c’est un ordre de grandeur.
      </p>
    </div>
  );
}
