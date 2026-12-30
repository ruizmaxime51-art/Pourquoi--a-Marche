import { ImageResponse } from 'next/og';
import { getAllArticlesMeta } from '@/lib/articles';
import { pins, testStyle, repinsV2 } from '@/lib/pins';

const styleV2 = [...testStyle, ...repinsV2];
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Variante de test : photo plein cadre, gros titre centré, peu de texte.
// /pins/v2/<slug>.png — 1000 × 1500.
export const dynamic = 'force-static';
export const dynamicParams = false;

const W = 1000;
const H = 1500;

export function generateStaticParams() {
  const slugs = new Set(getAllArticlesMeta().map((a) => a.slug));
  return styleV2.filter((s) => slugs.has(s) && pins[s]).map((s) => ({ file: `${s}.png` }));
}

async function loadGoogleFont(family, weight, text) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function fetchWithRetry(url, tries = 4) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { Accept: 'image/jpeg,image/*', 'User-Agent': 'chimiemaison-pins/1.0 (https://www.chimiemaison.fr)' } });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      lastErr = new Error(`HTTP ${res.status}`);
    } catch (e) {
      lastErr = e;
    }
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  throw lastErr;
}

async function photoSrc(image) {
  let buf;
  const m = /^(https:\/\/images\.unsplash\.com\/photo-[\w-]+)/.exec(image || '');
  if (m) buf = await fetchWithRetry(`${m[1]}?fm=jpg&fit=crop&w=${W}&h=${H}&q=80`);
  else if (/^https:\/\/upload\.wikimedia\.org\//.test(image || '')) buf = await fetchWithRetry(image);
  else if (image && image.startsWith('/')) buf = await fs.readFile(path.join(process.cwd(), 'public', image));
  else throw new Error(`Image non prise en charge : ${image}`);
  const jpg = await sharp(buf).rotate().resize(W, H, { fit: 'cover', position: sharp.strategy.attention }).toColorspace('srgb').jpeg({ quality: 82 }).toBuffer();
  return `data:image/jpeg;base64,${jpg.toString('base64')}`;
}

export async function GET(_req, { params }) {
  const { file } = await params;
  const slug = file.replace(/\.png$/, '');
  const pin = pins[slug];
  const meta = getAllArticlesMeta().find((a) => a.slug === slug);
  if (!pin || !meta || !styleV2.includes(slug)) return new Response('Not found', { status: 404 });

  const photo = await photoSrc(meta.image);
  const allText = `${pin.accroche}${pin.promesse}chimiemaison.fr`;
  const [display, textBold] = await Promise.all([
    loadGoogleFont('Archivo Black', 400, allText),
    loadGoogleFont('Source Sans 3', 700, allText),
  ]);
  const fonts = [];
  if (display) fonts.push({ name: 'Display', data: display, weight: 400, style: 'normal' });
  if (textBold) fonts.push({ name: 'Text', data: textBold, weight: 700, style: 'normal' });

  const len = pin.accroche.length;
  const titleSize = len > 30 ? 104 : len > 22 ? 116 : 128;
  const shadow = '0 4px 24px rgba(0,0,0,0.55)';

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: 'flex', position: 'relative', fontFamily: 'Text', background: '#3a2f28' }}>
        <img src={photo} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: W, height: H, display: 'flex',
            backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.55) 65%, rgba(0,0,0,0.25) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: W, height: H, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', padding: '0 70px', textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', fontFamily: 'Display', fontSize: titleSize, lineHeight: 1.02, color: '#ffffff', textAlign: 'center', justifyContent: 'center', letterSpacing: -1, textShadow: shadow }}>
            {pin.accroche}
          </div>
          <div style={{ display: 'flex', width: 120, height: 8, background: '#f7e36b', borderRadius: 4, margin: '44px 0 40px' }} />
          <div style={{ display: 'flex', fontSize: 54, lineHeight: 1.18, color: '#ffffff', textAlign: 'center', justifyContent: 'center', textShadow: shadow }}>
            {pin.promesse}
          </div>
        </div>
        <div style={{ position: 'absolute', left: 0, bottom: 64, width: W, display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', fontFamily: 'Display', fontSize: 40, color: '#ffffff', textShadow: shadow }}>chimiemaison.fr</div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: fonts.length ? fonts : undefined,
      headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
    },
  );
}
