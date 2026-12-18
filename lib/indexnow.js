// IndexNow : prévient Bing (et Yandex, Seznam…) qu'une page a été publiée ou modifiée.
// La clé est publique par conception : elle est servie dans /public/<clé>.txt.
export const INDEXNOW_KEY = '950cf1273bddb2f419bd8aa525ee4b17';

// Fenêtre de jours : une page dont la date de modification (lastmod du sitemap)
// tombe dans les N derniers jours est soumise. Le cron passe une fois par jour.
export const INDEXNOW_WINDOW_DAYS = 3;

export function recentUrlsFromSitemap(xml, now = new Date(), days = INDEXNOW_WINDOW_DAYS) {
  const limit = new Date(now);
  limit.setUTCHours(0, 0, 0, 0);
  limit.setUTCDate(limit.getUTCDate() - (days - 1));
  const urls = [];
  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) || []) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(block)?.[1]?.trim();
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(block)?.[1]?.trim();
    if (!loc || !lastmod) continue;
    const d = new Date(lastmod);
    if (!Number.isNaN(d.getTime()) && d >= limit) urls.push(loc);
  }
  return urls;
}
