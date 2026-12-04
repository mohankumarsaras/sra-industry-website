import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import { companyDetails } from '../data/companyData';

export default function CompanyIntroSection() {
  const highlights = [
    'BM Series Raymond-type roller mills engineered in 3-Roller & 4-Roller setups',
    'Capacities spanning from 100 kg/hr (pilot/small) up to 12 tons/hr (large commercial)',
    'Precision-machined internal gear assemblies and heavy cast mill housing components',
    'Customized roller mill selection matching specific mineral hardness and target mesh fineness',
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#EAB308]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="space-y-6 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider shadow-md">
            <span className="w-2 h-2 rounded-full bg-black" />
            About SRA Industries
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-black uppercase leading-tight">
            Industrial Mineral Grinding Solutions
          </h2>

          <p className="text-black/90 text-base leading-relaxed font-medium max-w-3xl mx-auto">
            {companyDetails.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-left">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white p-4 rounded-2xl shadow-md">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span className="text-sm text-black font-semibold">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link to="/about">
              <Button variant="primary" icon={ArrowRight}>
                Company Profile & Works
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
