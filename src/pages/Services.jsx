import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sliders, FileText } from 'lucide-react';
import { bmSeriesComparison, capacityDisclaimer, catalogueGallery } from '../data/companyData';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function Services() {
  const [selectedModel, setSelectedModel] = useState('all');
  const { openQuoteModal } = useQuoteModal();

  const filteredModels = selectedModel === 'all'
    ? bmSeriesComparison
    : bmSeriesComparison.filter(m => m.model === selectedModel);

  return (
    <div className="py-16 sm:py-24 bg-black">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Product Catalogue"
          title="BM SERIES – MODEL COMPARISON & MACHINE SPECIFICATIONS"
          subtitle="Explore the complete Raymond Roller Mill machine line manufactured by SRA Industries for industrial mineral grinding applications."
          align="center"
        />

        {/* Model Tabs Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedModel('all')}
            className={`px-6 py-2.5 rounded-full text-[14px] font-bold transition-colors cursor-pointer ${
              selectedModel === 'all'
                ? 'bg-[#000080] text-white'
                : 'bg-[#101218] text-white/70 border border-[#1F1F1F] hover:text-white hover:border-[#4175FC]'
            }`}
          >
            All Models (BM3, BM4, BM6, BM8)
          </button>
          {bmSeriesComparison.map((m) => (
            <button
              key={m.model}
              onClick={() => setSelectedModel(m.model)}
              className={`px-6 py-2.5 rounded-full text-[14px] font-bold transition-colors cursor-pointer ${
                selectedModel === m.model
                  ? 'bg-[#000080] text-white'
                  : 'bg-[#101218] text-white/70 border border-[#1F1F1F] hover:text-white hover:border-[#4175FC]'
              }`}
            >
              Model {m.model}
            </button>
          ))}
        </div>

        {/* Machine Specifications Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredModels.map((item, index) => (
            <motion.div
              key={item.model}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#1F1F1F] mb-6">
                    <div>
                      <h3 className="text-[28px] font-bold text-white uppercase">
                        {item.model}
                      </h3>
                      <span className="text-[13px] text-[#F6F7F8]/60">
                        Raymond-Type Roller Mill
                      </span>
                    </div>
                    <span className="px-3.5 py-1.5 bg-[#000080] text-white text-[13px] font-bold">
                      {item.rollerConfiguration}
                    </span>
                  </div>

                  {/* Specification Table */}
                  <div className="space-y-3.5 text-[15px] mb-6">
                    <div className="flex justify-between items-center py-1.5 border-b border-[#1F1F1F]">
                      <span className="text-[#F6F7F8]/65">Roller Configuration</span>
                      <span className="font-bold text-white">{item.rollerConfiguration}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#1F1F1F]">
                      <span className="text-[#F6F7F8]/65">Roll Size</span>
                      <span className="font-bold text-white">{item.rollSize}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#1F1F1F]">
                      <span className="text-[#F6F7F8]/65">Bull Ring Size</span>
                      <span className="font-bold text-white">{item.bullRingSize}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#1F1F1F]">
                      <span className="text-[#F6F7F8]/65">Production Capacity</span>
                      <span className="font-bold text-[#4175FC]">{item.capacity}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#1F1F1F]">
                      <span className="text-[#F6F7F8]/65">Application</span>
                      <span className="font-bold text-white">{item.application}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1F1F1F]">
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

        {/* Capacity Notes */}
        <div className="p-6 bg-[#101218] border border-[#1F1F1F] max-w-4xl mx-auto mb-20 text-[#F6F7F8]/80 text-[14px] leading-[1.86]">
          <h4 className="font-bold text-white mb-1 flex items-center gap-2 uppercase">
            <Sliders className="w-4 h-4 text-[#4175FC]" />
            Operating Capacity Guidance
          </h4>
          <p>{capacityDisclaimer}</p>
        </div>

        {/* Complete Component Gallery from Catalogue */}
        <div className="mb-16">
          <SectionHeading
            badge="Original Images"
            title="MACHINE & COMPONENT PHOTOGRAPHS"
            subtitle="Original catalogue photographs of Raymond-type mill installations and precision internal components."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalogueGallery.map((img) => (
              <GlassCard key={img.id} interactive className="p-0">
                <div className="border-b border-[#1F1F1F] h-64 bg-black">
                  <img
                    src={img.image}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-white text-[15px] mb-1">{img.title}</h4>
                  <p className="text-[13px] text-[#F6F7F8]/70">{img.caption}</p>
                </div>
              </GlassCard>
            ))}
          </div>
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
