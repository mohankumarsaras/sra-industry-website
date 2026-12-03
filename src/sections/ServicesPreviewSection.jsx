import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { bmSeriesComparison, capacityDisclaimer } from '../data/companyData';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function ServicesPreviewSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="py-14 sm:py-20 bg-black border-b border-[#1F1F1F]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Product Lineup"
          title="BM Series – Raymond Roller Mill Models"
          subtitle="Explore the 4 standardized machine configurations engineered for precise mineral grinding from pilot batches to large industrial output."
          align="center"
        />

        {/* Responsive Grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {bmSeriesComparison.map((item, index) => (
            <motion.div
              key={item.model}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex"
            >
              <GlassCard interactive className="w-full flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[23px] font-bold text-white">
                      {item.model}
                    </span>
                    <span className="text-[12px] font-bold px-2.5 py-0.5 bg-[#000080] text-white">
                      {item.rollerConfiguration}
                    </span>
                  </div>

                  <div className="space-y-3 text-[14px] mb-6">
                    <div className="flex justify-between items-center border-b border-[#1F1F1F] pb-1.5">
                      <span className="text-[#F6F7F8]/60">Roll Size:</span>
                      <span className="font-bold text-white">{item.rollSize}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-[#1F1F1F] pb-1.5">
                      <span className="text-[#F6F7F8]/60">Bull Ring Size:</span>
                      <span className="font-bold text-white">{item.bullRingSize}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-[#1F1F1F] pb-1.5">
                      <span className="text-[#F6F7F8]/60">Application:</span>
                      <span className="font-bold text-white">{item.application}</span>
                    </div>
                  </div>

                  <div className="p-3.5 bg-black border border-[#1F1F1F] mb-4">
                    <span className="text-[11px] text-[#4175FC] uppercase tracking-wider block mb-1 font-bold">
                      Production Capacity
                    </span>
                    <span className="text-[15px] font-bold text-white block">
                      {item.capacity}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-2">
                  <p className="text-[13px] text-[#F6F7F8]/65 mb-4 min-h-[2rem] flex items-center">
                    {item.popularFor}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    icon={ArrowRight}
                    onClick={() => openQuoteModal(item.model)}
                  >
                    Get Quote For {item.model}
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Capacity Disclaimer Note */}
        <div className="p-4 sm:p-5 bg-[#101218] border border-[#1F1F1F] text-[14px] text-[#F6F7F8]/75 leading-[1.86] text-center max-w-4xl mx-auto mb-10">
          <span className="font-bold text-white">Note: </span>
          {capacityDisclaimer}
        </div>

        <div className="text-center">
          <Link to="/services">
            <Button variant="secondary" size="lg" icon={ArrowRight}>
              Compare Complete BM Series Specifications
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
