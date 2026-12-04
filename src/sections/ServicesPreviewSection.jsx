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
    <section className="py-16 sm:py-20 bg-[#FACC15]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Raymond Roller Grinding Machines"
          title="BM Series – Model Comparison"
          subtitle="Our Raymond Roller Grinding Machines are offered in 4 standardized BM Series configurations for precise mineral grinding from pilot batches to large industrial output."
          align="center"
        />

        {/* Responsive Grid */}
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
                    <span className="text-2xl font-extrabold text-black">
                      {item.model}
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FACC15] text-black shadow-sm">
                      {item.rollerConfiguration}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between items-center border-b border-black/10 pb-1.5">
                      <span className="text-black/70 font-medium">Roll Size:</span>
                      <span className="font-bold text-black">{item.rollSize}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-black/10 pb-1.5">
                      <span className="text-black/70 font-medium">Bull Ring Size:</span>
                      <span className="font-bold text-black">{item.bullRingSize}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-black/10 pb-1.5">
                      <span className="text-black/70 font-medium">Application:</span>
                      <span className="font-bold text-black">{item.application}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FACC15] shadow-sm mb-4">
                    <span className="text-[11px] text-black/80 uppercase tracking-wider block mb-1 font-bold">
                      Production Capacity
                    </span>
                    <span className="text-sm font-extrabold text-black block">
                      {item.capacity}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-2">
                  <p className="text-xs text-black/75 mb-4 min-h-[2rem] flex items-center font-medium">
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
        <div className="p-5 rounded-2xl bg-white shadow-md text-sm text-black/85 leading-relaxed text-center max-w-4xl mx-auto mb-10 font-medium">
          <span className="font-bold text-black">Note: </span>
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
