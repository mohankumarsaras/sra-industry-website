import React from 'react';

const SITE_URL = 'https://sraindustries.in';
const SITE_NAME = 'SRA Industries';
const DEFAULT_IMAGE = `${SITE_URL}/sra-factory-board.jpg`;

/**
 * Reusable SEO component leveraging React 19 native <head> hoisting.
 * Outputs title, description, canonical, robots, Open Graph, Twitter Card, and JSON-LD.
 */
export default function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots = 'index, follow',
  jsonLd = null,
}) {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const fullTitle = title.length > 60 ? title.slice(0, 57) + '...' : title;
  const metaDesc = description.length > 155 ? description.slice(0, 152) + '...' : description;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={image} />

      {/* Per-page JSON-LD Structured Data */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
