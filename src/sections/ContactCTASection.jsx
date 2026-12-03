import React from 'react';
import { Phone, Mail, ShieldCheck } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { companyDetails } from '../data/companyData';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function ContactCTASection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="py-14 sm:py-20 bg-[#101218]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <GlassCard className="p-8 sm:p-12 bg-black border border-[#1F1F1F]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#101218] text-[#4175FC] text-[13px] font-bold uppercase tracking-wider border border-[#1F1F1F]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4175FC]" />
                Contact SRA Industries Directly
              </div>

              <h2 className="text-[28px] sm:text-[36px] font-bold text-white uppercase leading-[1.2]">
                Inquire For Raymond Roller Mill Requirements
              </h2>

              <p className="text-[#F6F7F8]/80 text-[15px] leading-[1.86] max-w-2xl font-normal">
                Reach out to SRA Industries with your mineral type, required output mesh (fineness), feed size, and hourly target capacity to get the best-fit BM Series model recommendation.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-[14px] text-white/80 font-bold">
                <a href={`tel:${companyDetails.mobile}`} className="flex items-center gap-1.5 hover:text-[#4175FC] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#4175FC]" />
                  <span>{companyDetails.phoneDisplay}</span>
                </a>
                <span>•</span>
                <a href={`mailto:${companyDetails.email}`} className="flex items-center gap-1.5 hover:text-[#4175FC] transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#4175FC]" />
                  <span>{companyDetails.email}</span>
                </a>
                <span>•</span>
                <span>GSTIN: {companyDetails.gstin}</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => openQuoteModal('BM4')}
              >
                Request Price Quotation
              </Button>
              <a href={`tel:${companyDetails.mobile}`}>
                <Button variant="secondary" size="lg" className="w-full">
                  Call Factory Directly
                </Button>
              </a>
            </div>

          </div>
        </GlassCard>
      </div>
    </section>
  );
}
