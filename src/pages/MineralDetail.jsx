import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, ChevronRight } from 'lucide-react';
import {
  mineralsCatalog,
  productsCatalog,
  buyerFaqs,
  companyDetails,
} from '../data/companyData';
import Seo from '../components/common/Seo';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function MineralDetail() {
  const { mineralId } = useParams();
  const { openQuoteModal } = useQuoteModal();

  const mineral = mineralsCatalog.find((m) => m.id === mineralId);

  if (!mineral) {
    return (
      <div className="py-24 bg-[#FACC15] text-center px-4">
        <GlassCard className="max-w-xl mx-auto p-10">
          <h1 className="text-2xl font-extrabold text-black uppercase mb-3">
            Mineral Application Not Found
          </h1>
          <Link to="/services">
            <Button variant="primary" icon={ArrowLeft} iconPosition="left">
              View All Services
            </Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const mineralSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sraindustries.in/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://sraindustries.in/services' },
      { '@type': 'ListItem', position: 3, name: `${mineral.mineral} Grinding`, item: `https://sraindustries.in/minerals/${mineral.id}` },
    ],
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FACC15]">
      <Seo
        title={mineral.seoTitle}
        description={mineral.seoDescription}
        path={`/minerals/${mineral.id}`}
        jsonLd={mineralSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-black mb-8">
          <Link to="/" className="hover:underline">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/services" className="hover:underline">Services</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="bg-white px-3 py-1 rounded-full shadow-sm">{mineral.mineral} Grinding</span>
        </nav>

        <div className="max-w-4xl mb-12 space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider shadow-sm">
            Mineral Processing Solution • Salem, India
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black uppercase leading-tight">
            {mineral.h1}
          </h1>
          <p className="text-base sm:text-lg text-black/90 leading-relaxed font-medium">
            {mineral.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-7">
            <GlassCard className="p-8 h-full space-y-4">
              <h2 className="text-xl font-extrabold text-black uppercase">
                Recommended Machinery for {mineral.mineral}
              </h2>
              <p className="text-sm text-black/85 font-medium leading-relaxed">
                <strong>Recommended Configuration:</strong> {mineral.recommendedModels}
              </p>
              <p className="text-xs text-black/75 leading-relaxed font-medium">
                Final machine selection and hourly output depend on mineral hardness, feed lump size, moisture content, required mesh fineness, and classifier settings.
              </p>
              <div className="pt-2">
                <Link
                  to="/bm-series-comparison"
                  className="text-xs font-bold underline text-black"
                >
                  View Full BM Series Model Comparison Table →
                </Link>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="p-8 h-full flex flex-col justify-between space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-black uppercase mb-2">
                  Get a Plant Quote
                </h2>
                <p className="text-sm text-black/80 font-medium">
                  Share your target tons/hour and required mesh for {mineral.mineral.toLowerCase()} powder.
                </p>
              </div>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  icon={ArrowRight}
                  onClick={() => openQuoteModal('BM4')}
                >
                  Request {mineral.mineral} Mill Quote
                </Button>
                <a
                  href={`https://wa.me/917904993403?text=${encodeURIComponent(`Hello SRA Industries, I need a quote for a ${mineral.mineral} grinding mill.`)}`}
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
            Explore Machinery
          </h2>
          <div className="flex flex-wrap gap-3">
            {productsCatalog.slice(0, 6).map((rp) => (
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
