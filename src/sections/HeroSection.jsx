import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Cog, Phone, ShieldCheck, ChevronRight } from 'lucide-react';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';
import { companyDetails } from '../data/companyData';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function HeroSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative bg-black pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-[#1F1F1F] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#101218] border border-[#1F1F1F] text-[#4175FC] text-[13px] font-bold uppercase tracking-wider"
            >
              <Cog className="w-4 h-4 text-[#4175FC]" />
              <span>BM SERIES • MINERAL GRINDING MACHINERY</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[33px] sm:text-[54px] lg:text-[70px] font-bold text-white uppercase leading-[1.2] tracking-normal"
            >
              RAYMOND ROLLER <br />
              <span className="text-[#4175FC]">MILL MACHINES</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-[14px] sm:text-[15px] text-[#F6F7F8]/85 leading-[1.86] max-w-2xl font-normal"
            >
              {companyDetails.description} Standard models engineered in multiple configurations (BM3, BM4, BM6, BM8) spanning capacities from 100 kg/hr to 12 tons/hr.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <Link to="/services" className="w-full sm:w-auto">
                <Button size="md" variant="primary" icon={ArrowRight} className="w-full sm:w-auto">
                  View BM Series Models
                </Button>
              </Link>
              <Button
                size="md"
                variant="secondary"
                icon={ChevronRight}
                onClick={() => openQuoteModal('BM4')}
                className="w-full sm:w-auto"
              >
                Request Quotation / RFQ
              </Button>
            </motion.div>

            {/* Quick trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center gap-4 text-[13px] font-bold text-white"
            >
              <span className="flex items-center gap-2 bg-[#101218] px-3.5 py-2 border border-[#1F1F1F]">
                <ShieldCheck className="w-4 h-4 text-[#4175FC] shrink-0" />
                GSTIN: {companyDetails.gstin}
              </span>
              <a
                href={`tel:${companyDetails.mobile}`}
                className="flex items-center gap-2 bg-[#101218] text-white px-3.5 py-2 border border-[#1F1F1F] hover:border-[#4175FC] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4175FC] shrink-0" />
                Direct: {companyDetails.phoneDisplay}
              </a>
            </motion.div>
          </div>

          {/* Machine Photo Card (Sharp 0px corners, dark overlay) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 w-full"
          >
            <GlassCard className="p-0 border-[#1F1F1F] bg-[#101218]">
              <div className="relative overflow-hidden">
                <img
                  src="/catalogue/image4.jpg"
                  alt="SRA Industries Raymond Roller Mill Mineral Grinding Plant"
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-[#000080] text-white font-bold inline-block mb-2">
                    Original Plant Installation
                  </span>
                  <h3 className="text-[16px] font-bold text-white">Raymond-Type Mineral Grinding Mill Plant</h3>
                  <p className="text-[13px] text-[#F6F7F8]/80">BM Series complete turnkey grinding assembly</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
