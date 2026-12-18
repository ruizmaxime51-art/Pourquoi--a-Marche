import assert from 'node:assert/strict';
import {
  calculateSaponification,
  defaultSoapRecipe,
  oilPresets,
} from '../lib/saponification.js';
import { decideCleaner } from '../lib/cleaningDecision.js';

function closeTo(actual, expected, tolerance = 0.02) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`,
  );
}

const defaultNaoh = calculateSaponification({
  oils: defaultSoapRecipe,
  alkali: 'naoh',
  superfat: 8,
  purity: 100,
});

assert.equal(defaultNaoh.totalOils, 500);
assert.equal(defaultNaoh.breakdown.length, 3);
closeTo(defaultNaoh.pureAtZero, 75.02);
closeTo(defaultNaoh.weighedAlkali, 69.02);
assert.ok(defaultNaoh.weighedRangeMin < defaultNaoh.weighedAlkali);
assert.ok(defaultNaoh.weighedRangeMax > defaultNaoh.weighedAlkali);

const expectedOilIds = [
  'olive',
  'coconut',
  'palm-kernel',
  'babassu',
  'almond',
  'sunflower',
  'sunflower-high-oleic',
  'rapeseed-low-erucic',
  'grapeseed',
  'avocado',
  'palm',
  'sesame',
  'soybean',
  'castor',
  'hemp',
  'jojoba',
  'cocoa-butter',
  'shea',
  'mango-butter',
  'lard',
  'beef-tallow',
  'custom',
];

assert.deepEqual(
  oilPresets.map((oil) => oil.id),
  expectedOilIds,
  'Le catalogue du calculateur doit contenir tous les corps gras documentés',
);

const defaultKoh = calculateSaponification({
  oils: defaultSoapRecipe,
  alkali: 'koh',
  superfat: 8,
  purity: 100,
});
closeTo(defaultKoh.weighedAlkali, 96.81);

const adjustedPurity = calculateSaponification({
  oils: defaultSoapRecipe,
  alkali: 'naoh',
  superfat: 8,
  purity: 99,
});
closeTo(adjustedPurity.weighedAlkali, defaultNaoh.weighedAlkali / 0.99);

const customOil = calculateSaponification({
  oils: [{ id: 'custom-1', oilId: 'custom', mass: 100, customSap: 200 }],
  alkali: 'koh',
  superfat: 10,
  purity: 100,
});
closeTo(customOil.weighedAlkali, 18);
closeTo(customOil.weighedRangeMin, 18);
closeTo(customOil.weighedRangeMax, 18);

const empty = calculateSaponification({
  oils: [{ id: 'empty', oilId: 'custom', mass: 100, customSap: '' }],
});
assert.equal(empty.breakdown.length, 0);
assert.ok(empty.warnings.length > 0);

assert.equal(
  decideCleaner({
    soil: 'limescale',
    surface: 'glass-ceramic',
    previousProduct: 'none',
  }).family,
  'acid',
);
assert.equal(
  decideCleaner({
    soil: 'grease',
    surface: 'stainless',
    previousProduct: 'none',
  }).family,
  'alkaline',
);
assert.equal(
  decideCleaner({
    soil: 'limescale',
    surface: 'natural-stone',
    previousProduct: 'none',
  }).family,
  'neutral',
);
assert.equal(
  decideCleaner({
    soil: 'grease',
    surface: 'aluminium',
    previousProduct: 'none',
  }).family,
  'neutral',
);
assert.equal(
  decideCleaner({
    soil: 'protein',
    surface: 'textile',
    previousProduct: 'none',
  }).family,
  'special',
);
assert.equal(
  decideCleaner({
    soil: 'limescale',
    surface: 'glass-ceramic',
    previousProduct: 'bleach',
  }).family,
  'stop',
);

console.log('PASS — calculateur de surgraissage et assistant acide/base vérifiés.');

// Saumure et dilution
const { calculateBrine } = await import('../lib/brine.js');
const kraut = calculateBrine({ mode: 'sec', vegetables: 1000, percent: 2.3 });
closeTo(kraut.salt, 23);
const brine = calculateBrine({ mode: 'saumure', vegetables: 500, water: 500, percent: 5 });
closeTo(brine.salt, 25);
closeTo(brine.equilibrium, 2.44, 0.01);
assert.ok(calculateBrine({ mode: 'sec', vegetables: 1000, percent: 1 }).warnings.length > 0);

const { calculateDilution } = await import('../lib/dilution.js');
const d = calculateDilution({ productMass: 100, usage: 'courant', oil: 'aucune', profile: 'adulte' });
closeTo(d.grams, 2);
assert.equal(d.drops, 44);
const clove = calculateDilution({ productMass: 100, usage: 'courant', oil: 'girofle', profile: 'adulte' });
closeTo(clove.percent, 0.5);
assert.equal(calculateDilution({ productMass: 100, usage: 'courant', oil: 'aucune', profile: 'enfant' }).blocked, true);
console.log('PASS — saumure et dilution vérifiées.');

// IndexNow : sélection des pages récentes dans le sitemap.
{
  const { recentUrlsFromSitemap } = await import('../lib/indexnow.js');
  const xml = `<urlset>
<url><loc>https://www.chimiemaison.fr/a</loc><lastmod>2026-12-18T00:00:00.000Z</lastmod></url>
<url><loc>https://www.chimiemaison.fr/b</loc><lastmod>2026-12-16T00:00:00.000Z</lastmod></url>
<url><loc>https://www.chimiemaison.fr/c</loc><lastmod>2026-12-15T00:00:00.000Z</lastmod></url>
<url><loc>https://www.chimiemaison.fr/d</loc></url>
</urlset>`;
  const got = recentUrlsFromSitemap(xml, new Date('2026-12-18T07:17:00Z'), 3);
  const expected = ['https://www.chimiemaison.fr/a', 'https://www.chimiemaison.fr/b'];
  if (JSON.stringify(got) !== JSON.stringify(expected)) {
    throw new Error(`IndexNow : ${JSON.stringify(got)}`);
  }
  console.log('PASS — sélection IndexNow vérifiée.');
}
