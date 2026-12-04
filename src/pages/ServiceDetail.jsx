import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Sliders } from 'lucide-react';
import {
  servicesCatalog,
  bmSeriesComparison,
  capacityDisclaimer,
} from '../data/companyData';
import Seo from '../components/common/Seo';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const { openQuoteModal } = useQuoteModal();
  const [selectedModel, setSelectedModel] = useState('all');

  const service = servicesCatalog.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="py-24 bg-[#FACC15] text-center px-4">
        <GlassCard className="max-w-xl mx-auto p-10">
          <h2 className="text-2xl font-extrabold text-black uppercase mb-3">
            Service Not Found
          </h2>
          <p className="text-sm text-black/80 mb-6">
            The requested engineering service could not be located.
          </p>
          <Link to="/services">
            <Button variant="primary" icon={ArrowLeft} iconPosition="left">
              Back to All Services
            </Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const filteredModels =
    selectedModel === 'all'
      ? bmSeriesComparison
      : bmSeriesComparison.filter((m) => m.model === selectedModel);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sraindustries.in/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://sraindustries.in/services' },
          { '@type': 'ListItem', position: 3, name: service.title, item: `https://sraindustries.in/services/${service.id}` },
        ],
      },
      {
        '@type': 'Service',
        name: service.title,
        description: service.shortOverview,
        provider: {
          '@id': 'https://sraindustries.in/#organization',
        },
        areaServed: 'IN',
      },
      ...(service.hasBmSeries
        ? bmSeriesComparison.map((m) => ({
            '@type': 'Product',
            name: `${m.model} Raymond Roller Mill`,
            description: `${m.model} Raymond-type roller mill (${m.rollerConfiguration}, ${m.rollSize} roll, ${m.bullRingSize} bull ring, ${m.capacity}) manufactured by SRA Industries, Salem.`,
            brand: { '@type': 'Brand', name: 'SRA Industries' },
            manufacturer: { '@id': 'https://sraindustries.in/#organization' },
            additionalProperty: [
              { '@type': 'PropertyValue', name: 'Roller Configuration', value: m.rollerConfiguration },
              { '@type': 'PropertyValue', name: 'Roll Size', value: m.rollSize },
              { '@type': 'PropertyValue', name: 'Bull Ring Size', value: m.bullRingSize },
              { '@type': 'PropertyValue', name: 'Production Capacity', value: m.capacity },
            ],
          }))
        : []),
    ],
  };

  return (
    <div className="py-16 sm:py-24 bg-[#FACC15]">
      <Seo
        title={`${service.title} | SRA Industries`}
        description={service.shortOverview}
        path={`/services/${service.id}`}
        jsonLd={serviceSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold shadow-md hover:bg-neutral-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </div>

        {/* Service Header */}
        <SectionHeading
          badge={service.number}
          title={service.title}
          subtitle={service.shortOverview}
          align="center"
        />

        {/* Detailed Overview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7">
            <GlassCard className="p-8 h-full space-y-5">
              <h3 className="text-xl font-extrabold text-black uppercase">
                Service Overview &amp; Engineering Scope
              </h3>
              <p className="text-sm sm:text-base text-black/85 leading-relaxed font-medium">
                {service.fullDescription}
              </p>

              <div className="pt-2">
                <h4 className="text-xs font-bold text-black/70 uppercase tracking-wider mb-3">
                  Key Capabilities &amp; Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.keyFeatures.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FACC15] shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                      <span className="text-xs font-bold text-black">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="p-8 h-full flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-black uppercase mb-4">
                  Typical Applications
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.applications.map((app) => (
                    <span
                      key={app}
                      className="px-3.5 py-1.5 rounded-full bg-[#FACC15] text-xs font-bold text-black shadow-sm"
                    >
                      {app}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-black/75 leading-relaxed font-medium">
                  Our engineering team configures each system based on your mineral hardness, feed size, moisture, and target production capacity.
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                className="w-full"
                icon={ArrowRight}
                onClick={() => openQuoteModal(service.hasBmSeries ? 'BM4' : 'consultation')}
              >
                Request Quote For {service.title}
              </Button>
            </GlassCard>
          </div>
        </div>

        {/* If Raymond Roller Grinding Machines, show full BM Series Model Comparison */}
        {service.hasBmSeries && (
          <div className="pt-4">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-black uppercase tracking-tight">
                BM SERIES – MODEL COMPARISON &amp; MACHINE SPECIFICATIONS
              </h3>
            </div>

            {/* Model Tabs Filter */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              <button
                onClick={() => setSelectedModel('all')}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-md ${
                  selectedModel === 'all'
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-neutral-100'
                }`}
              >
                All Models (BM3, BM4, BM6, BM8)
              </button>
              {bmSeriesComparison.map((m) => (
                <button
                  key={m.model}
                  onClick={() => setSelectedModel(m.model)}
                  className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-md ${
                    selectedModel === m.model
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-neutral-100'
                  }`}
                >
                  Model {m.model}
                </button>
              ))}
            </div>

            {/* Machine Specifications Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {filteredModels.map((item, index) => (
                <motion.div
                  key={item.model}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                >
                  <GlassCard className="p-8 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-6">
                        <div>
                          <h4 className="text-3xl font-extrabold text-black uppercase">
                            {item.model}
                          </h4>
                          <span className="text-xs text-black/70 font-semibold">
                            Raymond-Type Roller Mill
                          </span>
                        </div>
                        <span className="px-3.5 py-1.5 rounded-full bg-[#FACC15] text-black text-xs font-bold shadow-sm">
                          {item.rollerConfiguration}
                        </span>
                      </div>

                      <div className="space-y-3.5 text-sm mb-6">
                        <div className="flex justify-between items-center py-1.5 border-b border-black/10">
                          <span className="text-black/70 font-medium">Roller Configuration</span>
                          <span className="font-bold text-black">{item.rollerConfiguration}</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5 border-b border-black/10">
                          <span className="text-black/70 font-medium">Roll Size</span>
                          <span className="font-bold text-black">{item.rollSize}</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5 border-b border-black/10">
                          <span className="text-black/70 font-medium">Bull Ring Size</span>
                          <span className="font-bold text-black">{item.bullRingSize}</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5 border-b border-black/10">
                          <span className="text-black/70 font-medium">Production Capacity</span>
                          <span className="font-extrabold text-black">{item.capacity}</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5 border-b border-black/10">
                          <span className="text-black/70 font-medium">Application</span>
                          <span className="font-bold text-black">{item.application}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-black/10">
                      <Button
                        variant="primary"
                        size="md"
                        className="w-full"
                        icon={ArrowRight}
                        onClick={() => openQuoteModal(item.model)}
                      >
                        Inquire Model {item.model}
                      </Button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-white shadow-md max-w-4xl mx-auto text-black/85 text-sm leading-relaxed font-medium">
              <h4 className="font-bold text-black mb-1 flex items-center gap-2 uppercase">
                <Sliders className="w-4 h-4 text-black" />
                Operating Capacity Guidance
              </h4>
              <p>{capacityDisclaimer}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
