import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import { typicalApplications } from '../data/companyData';

export default function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#EAB308]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
              <GlassCard interactive className="h-full flex flex-col justify-between p-8">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-black flex items-center justify-center mb-6 shadow-md">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-black mb-3">
                    {app.title}
                  </h3>
                  <p className="text-sm text-black/80 leading-relaxed font-medium">
                    {app.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10">
                  <span className="text-xs font-bold text-black uppercase tracking-wider">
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
