import { SITE_URL } from '@/lib/site';
import { INDEXNOW_KEY, recentUrlsFromSitemap } from '@/lib/indexnow';

export const dynamic = 'force-dynamic';

// Appelé chaque jour par le cron Vercel (vercel.json). Lit le sitemap en ligne,
// garde les pages modifiées récemment et les envoie à IndexNow.
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get('authorization') || '';
  const ua = request.headers.get('user-agent') || '';
  const allowed = secret ? auth === `Bearer ${secret}` : ua.includes('vercel-cron');
  if (!allowed) return Response.json({ ok: false, error: 'forbidden' }, { status: 403 });
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
    return Response.json({ ok: true, skipped: 'not production' });
  }

  const sitemap = await fetch(`${SITE_URL}/sitemap.xml`, { cache: 'no-store' });
  if (!sitemap.ok) return Response.json({ ok: false, error: `sitemap ${sitemap.status}` }, { status: 502 });
  const urlList = recentUrlsFromSitemap(await sitemap.text());
  if (urlList.length === 0) return Response.json({ ok: true, submitted: 0 });

  const host = new URL(SITE_URL).host;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  return Response.json({ ok: res.ok, status: res.status, submitted: urlList.length, urlList });
}
