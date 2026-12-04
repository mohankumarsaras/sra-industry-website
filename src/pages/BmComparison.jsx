import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { bmSeriesComparison, capacityDisclaimer } from '../data/companyData';
import Seo from '../components/common/Seo';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function BmComparison() {
  const { openQuoteModal } = useQuoteModal();

  const comparisonSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sraindustries.in/' },
          { '@type': 'ListItem', position: 2, name: 'BM Series Comparison', item: 'https://sraindustries.in/bm-series-comparison' },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'BM Series Raymond Roller Mill Models',
        itemListElement: bmSeriesComparison.map((m, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${m.model} Raymond Roller Mill`,
          url: `https://sraindustries.in/products/${m.model.toLowerCase()}-raymond-mill`,
        })),
      },
    ],
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FACC15]">
      <Seo
        title="BM Series Raymond Mill Comparison | BM3-BM8 | SRA Industries"
        description="Compare BM3, BM4, BM6, and BM8 Raymond roller mills by roller count, roll size, bull ring diameter, and hourly capacity (100 kg to 12 T/hr)."
        path="/bm-series-comparison"
        jsonLd={comparisonSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold text-black mb-8">
          <Link to="/" className="hover:underline">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="bg-white px-3 py-1 rounded-full shadow-sm">BM Series Comparison</span>
        </nav>

        <SectionHeading
          badge="Model Selector"
          title="BM Series Raymond Mill Comparison"
          subtitle="Side-by-side technical specifications for BM3, BM4, BM6, and BM8 Raymond-type roller mills manufactured by SRA Industries, Salem."
          align="center"
        />

        <GlassCard className="p-4 sm:p-8 overflow-x-auto mb-10">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b-2 border-black/15 text-xs uppercase text-black/70">
                <th className="py-3 px-4 font-bold">Model</th>
                <th className="py-3 px-4 font-bold">Rollers</th>
                <th className="py-3 px-4 font-bold">Roll Size</th>
                <th className="py-3 px-4 font-bold">Bull Ring Size</th>
                <th className="py-3 px-4 font-bold">Capacity</th>
                <th className="py-3 px-4 font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {bmSeriesComparison.map((m) => (
                <tr key={m.model} className="border-b border-black/10 hover:bg-[#FACC15]/25">
                  <td className="py-4 px-4 font-extrabold text-black">
                    <Link to={`/products/${m.model.toLowerCase()}-raymond-mill`} className="underline">
                      {m.model}
                    </Link>
                  </td>
                  <td className="py-4 px-4 font-semibold text-black">{m.rollerConfiguration}</td>
                  <td className="py-4 px-4 font-semibold text-black">{m.rollSize}</td>
                  <td className="py-4 px-4 font-semibold text-black">{m.bullRingSize}</td>
                  <td className="py-4 px-4 font-extrabold text-black">{m.capacity}</td>
                  <td className="py-4 px-4">
                    <Button
                      variant="primary"
                      size="sm"
                      icon={ArrowRight}
                      onClick={() => openQuoteModal(m.model)}
                    >
                      Quote {m.model}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>

        <div className="p-5 rounded-2xl bg-white shadow-md text-sm text-black/85 leading-relaxed text-center max-w-4xl mx-auto font-medium">
          <span className="font-bold text-black">Note: </span>
          {capacityDisclaimer}
        </div>
      </div>
    </div>
  );
}
