import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesCatalog, bmSeriesComparison, buyerFaqs, productsCatalog, mineralsCatalog } from '../src/data/companyData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const siteUrl = 'https://sraindustries.in';
const defaultImage = `${siteUrl}/sra-factory-board.jpg`;

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const truncate = (str, max) => (str.length > max ? str.slice(0, max - 3) + '...' : str);

const routes = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'Raymond Roller Mill Manufacturer in Salem | SRA Industries',
    description:
      'SRA Industries in Salem, Tamil Nadu manufactures BM Series Raymond roller mills (BM3-BM8), jaw crushers, ball mills, screeners, and conveyors.',
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: buyerFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  },
  {
    path: '/services',
    outFile: path.join('services', 'index.html'),
    title: 'Mineral Grinding Machinery & Services | SRA Industries',
    description:
      'Explore BM Series Raymond roller mills, jaw crushers, ball mills, vibrators, screeners, conveyors, and plant commissioning by SRA Industries.',
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      ],
    },
  },
  {
    path: '/about',
    outFile: path.join('about', 'index.html'),
    title: 'About SRA Industries | Grinding Machinery Salem',
    description:
      'Learn about SRA Industries in Salem, Tamil Nadu—our 20+ engineers, mineral processing know-how, and commitment to reliable grinding machinery.',
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'AboutPage', name: 'About SRA Industries', url: `${siteUrl}/about` },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'About Us', item: `${siteUrl}/about` },
          ],
        },
      ],
    },
  },
  {
    path: '/contact',
    outFile: path.join('contact', 'index.html'),
    title: 'Contact SRA Industries | Salem Factory & RFQ',
    description:
      'Contact SRA Industries in Salem, Tamil Nadu for Raymond roller mill quotations, jaw crushers, and mineral processing plant enquiries.',
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'ContactPage', name: 'Contact SRA Industries', url: `${siteUrl}/contact` },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${siteUrl}/contact` },
          ],
        },
      ],
    },
  },
  {
    path: '/404',
    outFile: '404.html',
    title: 'Page Not Found (404) | SRA Industries',
    description:
      'The requested page on SRA Industries could not be found. Browse our BM Series Raymond roller mills and mineral grinding machinery.',
    robots: 'noindex, follow',
    jsonLd: null,
  },
  ...servicesCatalog.map((service) => ({
    path: `/services/${service.id}`,
    outFile: path.join('services', service.id, 'index.html'),
    title: `${service.title} | SRA Industries`,
    description: service.shortOverview,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
            { '@type': 'ListItem', position: 3, name: service.title, item: `${siteUrl}/services/${service.id}` },
          ],
        },
        {
          '@type': 'Service',
          name: service.title,
          description: service.shortOverview,
          provider: { '@id': `${siteUrl}/#organization` },
          areaServed: 'IN',
        },
        ...(service.hasBmSeries
          ? bmSeriesComparison.map((m) => ({
              '@type': 'Product',
              name: `${m.model} Raymond Roller Mill`,
              description: `${m.model} Raymond-type roller mill (${m.rollerConfiguration}, ${m.rollSize} roll, ${m.bullRingSize} bull ring, ${m.capacity}) manufactured by SRA Industries, Salem.`,
              brand: { '@type': 'Brand', name: 'SRA Industries' },
              manufacturer: { '@id': `${siteUrl}/#organization` },
              additionalProperty: [
                { '@type': 'PropertyValue', name: 'Roller Configuration', value: m.rollerConfiguration },
                { '@type': 'PropertyValue', name: 'Roll Size', value: m.rollSize },
                { '@type': 'PropertyValue', name: 'Bull Ring Size', value: m.bullRingSize },
                { '@type': 'PropertyValue', name: 'Production Capacity', value: m.capacity },
              ],
            }))
          : []),
      ],
    },
  })),
  {
    path: '/bm-series-comparison',
    outFile: path.join('bm-series-comparison', 'index.html'),
    title: 'BM Series Raymond Mill Comparison | BM3-BM8 | SRA Industries',
    description:
      'Compare BM3, BM4, BM6, and BM8 Raymond roller mills by roller count, roll size, bull ring diameter, and hourly capacity (100 kg to 12 T/hr).',
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'BM Series Raymond Roller Mill Models',
      itemListElement: bmSeriesComparison.map((m, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${m.model} Raymond Roller Mill`,
        url: `${siteUrl}/products/${m.model.toLowerCase()}-raymond-mill`,
      })),
    },
  },
  ...productsCatalog.map((product) => ({
    path: `/products/${product.id}`,
    outFile: path.join('products', product.id, 'index.html'),
    title: product.seoTitle,
    description: product.seoDescription,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.seoDescription,
      brand: { '@type': 'Brand', name: 'SRA Industries' },
      manufacturer: { '@id': `${siteUrl}/#organization` },
    },
  })),
  ...mineralsCatalog.map((mineral) => ({
    path: `/minerals/${mineral.id}`,
    outFile: path.join('minerals', mineral.id, 'index.html'),
    title: mineral.seoTitle,
    description: mineral.seoDescription,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
        { '@type': 'ListItem', position: 3, name: `${mineral.mineral} Grinding`, item: `${siteUrl}/minerals/${mineral.id}` },
      ],
    },
  })),
];

for (const route of routes) {
  const title = truncate(route.title, 60);
  const description = truncate(route.description, 155);
  const canonical = `${siteUrl}${route.path}`;

  let html = templateHtml
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta name="robots" content=".*?"\s*\/>/, `<meta name="robots" content="${route.robots}" />`)
    .replace(/<link rel="canonical" href=".*?"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content=".*?"\s*\/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content=".*?"\s*\/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content=".*?"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:image" content=".*?"\s*\/>/, `<meta property="og:image" content="${defaultImage}" />`)
    .replace(/<meta name="twitter:title" content=".*?"\s*\/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content=".*?"\s*\/>/, `<meta name="twitter:description" content="${description}" />`);

  if (route.jsonLd) {
    const ldScript = `    <script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>\n  </head>`;
    html = html.replace('  </head>', ldScript);
  }

  const outPath = path.join(distDir, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf-8');
}

console.log(`Prerendered ${routes.length} routes into dist/`);
