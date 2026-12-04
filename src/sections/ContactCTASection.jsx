import React from 'react';
import { Phone, Mail, ShieldCheck } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { companyDetails } from '../data/companyData';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function ContactCTASection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="pt-12 pb-8 sm:pt-16 sm:pb-10 bg-[#EAB308]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlassCard className="p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FACC15] text-black text-xs font-bold uppercase tracking-wider shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-black" />
                Contact SRA Industries Directly
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-black uppercase leading-tight">
                Inquire For Raymond Roller Mill Requirements
              </h2>

              <p className="text-black/80 text-base leading-relaxed max-w-2xl font-medium">
                Reach out to SRA Industries with your mineral type, required output mesh (fineness), feed size, and hourly target capacity to get the best-fit BM Series model recommendation.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-black font-bold">
                <a href={`tel:${companyDetails.mobile}`} className="flex items-center gap-1.5 hover:underline">
                  <Phone className="w-3.5 h-3.5 text-black" />
                  <span>{companyDetails.phoneDisplay}</span>
                </a>
                <span>•</span>
                <a href={`mailto:${companyDetails.email}`} className="flex items-center gap-1.5 hover:underline">
                  <Mail className="w-3.5 h-3.5 text-black" />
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
