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
    <section className="py-14 sm:py-20 bg-[#101218] border-b border-[#1F1F1F]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Real Catalogue Visual Panel */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 w-full"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-[#1F1F1F] bg-black">
                <img
                  src="/catalogue/image5.jpg"
                  alt="Gear assembly close-up view SRA Industries"
                  className="w-full h-44 sm:h-48 object-cover"
                />
                <div className="p-3 bg-black text-[13px] font-bold text-white text-center border-t border-[#1F1F1F]">
                  Gear Assembly – Close-Up
                </div>
              </div>
              <div className="border border-[#1F1F1F] bg-black">
                <img
                  src="/catalogue/image6.jpg"
                  alt="Gear assembly overall view SRA Industries"
                  className="w-full h-44 sm:h-48 object-cover"
                />
                <div className="p-3 bg-black text-[13px] font-bold text-white text-center border-t border-[#1F1F1F]">
                  Gear Assembly – Overall View
                </div>
              </div>
              <div className="col-span-1 sm:col-span-2 border border-[#1F1F1F] bg-black">
                <img
                  src="/catalogue/image7.jpg"
                  alt="Machined mill housing component SRA Industries"
                  className="w-full h-48 sm:h-52 object-cover"
                />
                <div className="p-3 bg-black text-[13px] font-bold text-white text-center border-t border-[#1F1F1F]">
                  Machined Mill Housing / Component
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-[#1F1F1F] text-[#4175FC] text-[13px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-[#4175FC]" />
              About SRA Industries
            </div>

            <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-bold text-white uppercase leading-[1.2]">
              Industrial Mineral Grinding Solutions
            </h2>

            <p className="text-[#F6F7F8]/85 text-[15px] leading-[1.86] font-normal">
              {companyDetails.description}
            </p>

            <div className="space-y-3 pt-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#4175FC] shrink-0 mt-0.5" />
                  <span className="text-[15px] text-[#F6F7F8]/90 font-normal">{item}</span>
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
      </div>
    </section>
  );
}
