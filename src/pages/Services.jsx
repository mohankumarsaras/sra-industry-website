import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { servicesCatalog } from '../data/companyData';
import Seo from '../components/common/Seo';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function Services() {
  const { openQuoteModal } = useQuoteModal();

  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sraindustries.in/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://sraindustries.in/services' },
    ],
  };

  return (
    <div className="py-16 sm:py-24 bg-[#FACC15]">
      <Seo
        title="Mineral Grinding Machinery & Services | SRA Industries"
        description="Explore BM Series Raymond roller mills, jaw crushers, ball mills, vibrators, screeners, conveyors, and plant commissioning by SRA Industries."
        path="/services"
        jsonLd={servicesSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Our Services"
          title="Engineering Services & Machinery"
          subtitle="Select a service below to open its dedicated detail page for full machine specifications and capacities."
          align="center"
        />

        {/* Service Cards with Short Overview + Link to Detailed Page */}
        <div className="space-y-8 mb-16">
          {servicesCatalog.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="scroll-mt-24"
            >
              <GlassCard interactive className="p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15] text-black text-xs font-bold uppercase tracking-wider shadow-sm">
                      {service.number}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-black uppercase">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-black/80 leading-relaxed font-medium">
                      {service.shortOverview}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.keyFeatures.slice(0, 3).map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-black bg-[#FACC15]/60 px-3 py-1 rounded-full"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                    <Link to={`/services/${service.id}`} className="w-full">
                      <Button variant="primary" size="md" className="w-full" icon={ArrowRight}>
                        View Full Details
                      </Button>
                    </Link>
                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full"
                      onClick={() => openQuoteModal(service.hasBmSeries ? 'BM4' : 'consultation')}
                    >
                      Get Quote / RFQ
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="primary" size="lg" icon={FileText} onClick={() => openQuoteModal('BM4')}>
            Send Technical Enquiry For Mill Sizing
          </Button>
        </div>

      </div>
    </div>
  );
}
