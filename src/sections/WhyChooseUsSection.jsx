import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import { typicalApplications } from '../data/companyData';

export default function WhyChooseUsSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#101218] border-b border-[#1F1F1F]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Industrial Use Cases"
          title="Typical Applications"
          subtitle="Engineered to meet particle size reduction demands for diverse mineral processing operations."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {typicalApplications.map((app, index) => (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <GlassCard interactive className="h-full flex flex-col justify-between p-8 bg-black">
                <div>
                  <div className="w-12 h-12 bg-[#000080] text-white flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-[20px] font-bold text-white mb-3">
                    {app.title}
                  </h3>
                  <p className="text-[15px] text-[#F6F7F8]/75 leading-[1.86] font-normal">
                    {app.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1F1F1F]">
                  <span className="text-[12px] font-bold text-[#4175FC] uppercase tracking-wider">
                    BM Series Application
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
