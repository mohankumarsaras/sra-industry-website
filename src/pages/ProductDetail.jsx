import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, ChevronRight } from 'lucide-react';
import {
  productsCatalog,
  mineralsCatalog,
  buyerFaqs,
  companyDetails,
} from '../data/companyData';
import Seo from '../components/common/Seo';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function ProductDetail() {
  const { productId } = useParams();
  const { openQuoteModal } = useQuoteModal();

  const product = productsCatalog.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="py-24 bg-[#FACC15] text-center px-4">
        <GlassCard className="max-w-xl mx-auto p-10">
          <h1 className="text-2xl font-extrabold text-black uppercase mb-3">
            Product Not Found
          </h1>
          <p className="text-sm text-black/80 mb-6">
            The requested machine page could not be located.
          </p>
          <Link to="/services">
            <Button variant="primary" icon={ArrowLeft} iconPosition="left">
              View All Machinery
            </Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const relatedMinerals = mineralsCatalog.filter((m) =>
    product.relatedMinerals?.includes(m.id)
  );
  const relatedProducts = productsCatalog
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const productSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sraindustries.in/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://sraindustries.in/services' },
          { '@type': 'ListItem', position: 3, name: product.name, item: `https://sraindustries.in/products/${product.id}` },
        ],
      },
      {
        '@type': 'Product',
        name: product.name,
        description: product.seoDescription,
        brand: { '@type': 'Brand', name: 'SRA Industries' },
        manufacturer: { '@id': 'https://sraindustries.in/#organization' },
        additionalProperty: product.specs.map((s) => ({
          '@type': 'PropertyValue',
          name: s.label,
          value: s.value,
        })),
      },
    ],
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FACC15]">
      <Seo
        title={product.seoTitle}
        description={product.seoDescription}
        path={`/products/${product.id}`}
        jsonLd={productSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-black mb-8">
          <Link to="/" className="hover:underline">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/services" className="hover:underline">Services</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="bg-white px-3 py-1 rounded-full shadow-sm">{product.name}</span>
        </nav>

        {/* Hero / H1 */}
        <div className="max-w-4xl mb-12 space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider shadow-sm">
            SRA Industries • Salem, Tamil Nadu
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black uppercase leading-tight">
            {product.h1}
          </h1>
          <p className="text-base sm:text-lg text-black/90 leading-relaxed font-medium">
            {product.intro}
          </p>
        </div>

        {/* Specs & Selection Guidance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-7">
            <GlassCard className="p-8 h-full">
              <h2 className="text-xl font-extrabold text-black uppercase mb-5">
                Technical Specifications
              </h2>
              <div className="space-y-3 text-sm">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center py-2 border-b border-black/10">
                    <span className="text-black/75 font-medium">{spec.label}</span>
                    <span className="font-bold text-black">{spec.value}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="p-8 h-full flex flex-col justify-between space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-black uppercase mb-3">
                  Which Model Should I Choose?
                </h2>
                <p className="text-sm text-black/85 leading-relaxed font-medium mb-4">
                  {product.guidance}
                </p>
                <Link
                  to="/bm-series-comparison"
                  className="text-xs font-bold underline text-black hover:text-black/70"
                >
                  Compare All BM Series Models (BM3, BM4, BM6, BM8) →
                </Link>
              </div>

              <div className="space-y-3">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  icon={ArrowRight}
                  onClick={() => openQuoteModal('BM4')}
                >
                  Request Price Quotation / RFQ
                </Button>
                <a
                  href={`https://wa.me/917904993403?text=${encodeURIComponent(`Hello SRA Industries, I need a quote for ${product.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-black text-sm font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: {companyDetails.phoneDisplay}</span>
                </a>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Related Minerals */}
        {relatedMinerals.length > 0 && (
          <div className="mb-14">
            <h2 className="text-2xl font-extrabold text-black uppercase mb-5">
              Suitable Mineral Applications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedMinerals.map((m) => (
                <Link key={m.id} to={`/minerals/${m.id}`}>
                  <GlassCard interactive className="p-5 h-full">
                    <h3 className="text-base font-extrabold text-black mb-1">{m.mineral} Grinding</h3>
                    <p className="text-xs text-black/75 font-medium">{m.recommendedModels}</p>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Buyer FAQ */}
        <div className="mb-14">
          <h2 className="text-2xl font-extrabold text-black uppercase mb-5">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {buyerFaqs.slice(0, 4).map((faq) => (
              <GlassCard key={faq.question} className="p-6">
                <h3 className="text-sm font-extrabold text-black mb-2">{faq.question}</h3>
                <p className="text-xs text-black/80 leading-relaxed font-medium">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-extrabold text-black uppercase mb-5">
            Related Machinery
          </h2>
          <div className="flex flex-wrap gap-3">
            {relatedProducts.map((rp) => (
              <Link
                key={rp.id}
                to={`/products/${rp.id}`}
                className="px-4 py-2 rounded-full bg-white text-black text-xs font-bold shadow-md hover:bg-black hover:text-white transition-colors"
              >
                {rp.name} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
