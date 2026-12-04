import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesCatalog, productsCatalog, mineralsCatalog } from '../src/data/companyData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const siteUrl = 'https://sraindustries.in';
const today = new Date().toISOString().split('T')[0];

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  { path: '/bm-series-comparison', changefreq: 'weekly', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
];

const serviceRoutes = servicesCatalog.map((service) => ({
  path: `/services/${service.id}`,
  changefreq: 'weekly',
  priority: service.hasBmSeries ? '0.9' : '0.8',
}));

const productRoutes = productsCatalog.map((product) => ({
  path: `/products/${product.id}`,
  changefreq: 'weekly',
  priority: '0.9',
}));

const mineralRoutes = mineralsCatalog.map((mineral) => ({
  path: `/minerals/${mineral.id}`,
  changefreq: 'weekly',
  priority: '0.8',
}));

const allRoutes = [...staticRoutes, ...serviceRoutes, ...productRoutes, ...mineralRoutes];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${siteUrl}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), xml, 'utf-8');
console.log(`Generated public/sitemap.xml with ${allRoutes.length} URLs (lastmod: ${today})`);
