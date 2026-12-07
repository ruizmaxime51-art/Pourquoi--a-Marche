import { getAllArticlesMeta } from '@/lib/articles';
import { categoryList } from '@/lib/categories';
import { SITE_URL } from '@/lib/site';

export default function sitemap() {
  const siteUpdate = new Date('2026-07-27');
  const updatedPaths = new Set(['', '/recettes', '/bien-sequiper', '/cosmetique', '/conservation', '/politique-confidentialite']);

  const staticPaths = [
    '',
    '/recettes',
    '/a-propos',
    '/outils',
    '/outils/lessive-eau-dure',
    '/outils/calculateur-surgraissage',
    '/outils/choisir-acide-ou-base',
    '/outils/calculateur-saumure',
    '/outils/dilution-huiles-essentielles',
  ];
  const categoryPaths = categoryList.map((c) => `/${c.slug}`);

  const staticEntries = [...staticPaths, ...categoryPaths].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: updatedPaths.has(path) ? new Date('2026-09-10') : siteUpdate,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.6,
  }));

  const articleEntries = getAllArticlesMeta().map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.updated || article.date || siteUpdate),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticEntries, ...articleEntries];
}
