import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Cog, Phone, ShieldCheck, ChevronRight } from 'lucide-react';
import Button from '../components/common/Button';
import { companyDetails } from '../data/companyData';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function HeroSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative bg-[#FACC15] pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider shadow-md"
          >
            <Cog className="w-4 h-4 text-black animate-spin" style={{ animationDuration: '6s' }} />
            <span>SRA INDUSTRIES • CUSTOMIZED INDUSTRIAL SOLUTIONS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-black uppercase leading-tight tracking-tight"
          >
            MINERAL GRINDING <br />
            <span className="inline-block bg-white px-4 py-1 rounded-2xl shadow-md mt-2">
              MACHINERY
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-base sm:text-lg text-black/90 leading-relaxed max-w-3xl mx-auto font-medium"
          >
            {companyDetails.description} From BM Series Raymond Roller Mills (BM3, BM4, BM6, BM8) to Jaw Crushers, Ball Mills, Vibrators, Screeners, and Conveyors, we deliver machinery tailored to your exact production requirements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4"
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
            className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-black"
          >
            <span className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full shadow-md">
              <ShieldCheck className="w-4 h-4 text-black shrink-0" />
              GSTIN: {companyDetails.gstin}
            </span>
            <a
              href={`tel:${companyDetails.mobile}`}
              className="flex items-center gap-2 bg-white text-black px-4 py-2.5 rounded-full shadow-md hover:shadow-lg transition-shadow"
            >
              <Phone className="w-4 h-4 text-black shrink-0" />
              Direct: {companyDetails.phoneDisplay}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
