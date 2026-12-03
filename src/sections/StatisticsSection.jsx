import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';

export default function StatisticsSection() {
  const verifiedCatalogueStats = [
    {
      metric: 'BM3 – BM8',
      label: 'Standard Model Range',
      detail: 'Offered in 4 distinct roller and bull ring configurations',
    },
    {
      metric: '3 & 4 Rollers',
      label: 'Roller Configurations',
      detail: '12-inch and 20-inch precision roll sizes',
    },
    {
      metric: '880 – 1700 mm',
      label: 'Bull Ring Diameters',
      detail: 'Heavy-duty wear-resistant bull ring sizes',
    },
    {
      metric: '100 kg – 12 T/hr',
      label: 'Production Capacities',
      detail: 'From pilot grinding to large-scale mineral processing',
    },
  ];

  return (
    <section className="py-14 sm:py-20 bg-black border-b border-[#1F1F1F]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#101218] text-[#4175FC] text-[13px] font-bold uppercase tracking-wider mb-3 border border-[#1F1F1F]">
            <Activity className="w-3.5 h-3.5 text-[#4175FC]" />
            BM Series Technical Scope
          </div>
          <h2 className="text-[28px] sm:text-[34px] font-bold text-white uppercase leading-[1.2]">
            Verified Catalogue Engineering Parameters
          </h2>
          <p className="text-[15px] text-[#F6F7F8]/70 mt-3 font-normal">
            Exact machine parameters as manufactured and supplied by SRA Industries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {verifiedCatalogueStats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <GlassCard className="text-center h-full flex flex-col justify-between py-8 px-6">
                <div>
                  <span className="block text-[26px] sm:text-[30px] font-bold text-white mb-2">
                    {item.metric}
                  </span>
                  <span className="block text-[13px] font-bold text-[#4175FC] uppercase tracking-wider mb-2">
                    {item.label}
                  </span>
                </div>
                <p className="text-[14px] text-[#F6F7F8]/70 leading-[1.6] pt-3 border-t border-[#1F1F1F]">
                  {item.detail}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
