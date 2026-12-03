import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ArrowRight, CheckCircle2, ShieldCheck, UserCheck } from 'lucide-react';
import { companyDetails, catalogueGallery } from '../data/companyData';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

const engineeringExperience = [
  'Raymond Roller Grinding Machines',
  'Jaw Crushers',
  'Vibrators',
  'Ball Mills',
  'Screeners',
  'Conveyors',
  'Erection, Commissioning & Machine Running',
];

const mineralsProcessed = [
  'Calcite',
  'Barite',
  'Limestone',
  'Magnesite',
  'Dolomite',
  'Bentonite',
  'Iron Ore',
];

export default function About() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div className="py-16 sm:py-24 bg-black">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="About Us"
          title="Big dreams. Practical innovation. Reliable machinery."
          subtitle="ENGINEERING RELIABILITY • PRACTICAL INNOVATION • QUALITY MACHINERY"
          align="center"
        />

        {/* Narrative & Factory Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#101218] border border-[#1F1F1F] text-[#4175FC] text-[13px] font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              Established in 2026 • 20+ Experienced Engineers
            </div>

            <h2 className="text-[28px] sm:text-[34px] font-bold text-white uppercase leading-[1.2]">
              About SRA Industries
            </h2>

            <p className="text-[#F6F7F8]/90 text-[15px] leading-[1.86] font-normal">
              At SRA Industries, our ambition is to build reliable, high-quality machinery for the grinding and mineral-processing industry. Established in 2026, we are a startup company backed by a team of 20+ experienced engineers.
            </p>

            <p className="text-[#F6F7F8]/80 text-[15px] leading-[1.86]">
              Our team brings hands-on experience in machine design, manufacturing, installation, erection, commissioning and machine operation. We combine engineering knowledge with a practical understanding of industrial needs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#101218] border border-[#1F1F1F]">
                <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Registered Office</span>
                <span className="text-[14px] font-bold text-white block mt-1">
                  {companyDetails.office}
                </span>
              </div>
              <div className="p-4 bg-[#101218] border border-[#1F1F1F]">
                <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Works / Factory</span>
                <span className="text-[14px] font-bold text-white block mt-1">
                  {companyDetails.factory}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-[13px] font-bold text-white">
              <span className="px-3.5 py-2 bg-[#101218] border border-[#1F1F1F]">
                GSTIN: {companyDetails.gstin}
              </span>
              <span className="px-3.5 py-2 bg-[#101218] border border-[#1F1F1F]">
                Direct: {companyDetails.phoneDisplay}
              </span>
            </div>
          </motion.div>

          {/* Official Factory Board Banner */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <GlassCard className="p-0 border-[#1F1F1F]">
              <img
                src="/sra-factory-board.jpg"
                alt="SRA Industries Factory Signboard - Engineering Excellence"
                className="w-full h-auto object-cover"
              />
              <div className="p-3 bg-[#101218] text-[13px] font-bold text-white text-center border-t border-[#1F1F1F]">
                SRA Industries Factory & Works Board
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Our Engineering Experience */}
        <div className="mb-20">
          <GlassCard className="p-8 sm:p-10">
            <h3 className="text-[23px] font-bold text-white uppercase mb-6">
              Our Engineering Experience
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {engineeringExperience.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-4 bg-black border border-[#1F1F1F]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#4175FC] shrink-0" />
                  <span className="text-[14px] font-bold text-white">{item}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Project Experience & Mineral Processing Know-How */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-8">
            <GlassCard className="p-8 sm:p-10 h-full space-y-5">
              <h3 className="text-[23px] font-bold text-white uppercase">
                Project Experience & Mineral Processing Know-How
              </h3>
              <p className="text-[15px] text-[#F6F7F8]/85 leading-[1.86]">
                Across our team, we have contributed to more than 100 projects in different parts of India. This project exposure has helped us understand varied plant requirements, site conditions and production expectations. From equipment selection and installation to erection, commissioning and machine operation, our team brings practical, hands-on experience to each assignment.
              </p>
              <p className="text-[15px] text-[#F6F7F8]/85 leading-[1.86]">
                We also have hands-on experience with grinding a wide range of industrial minerals, including calcite, barite, limestone, magnesite, dolomite, bentonite and iron ore, among others. Our understanding of different mineral characteristics and grinding requirements helps us work towards suitable machine configurations and dependable plant performance. Final machine selection and output depend on the mineral properties, feed size, required fineness and plant capacity.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {mineralsProcessed.map((mineral) => (
                  <span
                    key={mineral}
                    className="px-3 py-1.5 bg-black border border-[#1F1F1F] text-[13px] font-bold text-[#4175FC]"
                  >
                    {mineral}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Our Commitment & Proprietor */}
          <div className="lg:col-span-4 space-y-6">
            <GlassCard className="p-8 bg-[#000080] border-[#000080]">
              <div className="flex items-center gap-2 text-white/80 text-[12px] font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-4 h-4 text-white" />
                Our Commitment
              </div>
              <p className="text-[15px] text-white leading-[1.86] font-normal">
                We are committed to supplying dependable, good-quality machinery to customers across India, backed by engineering experience and a focus on customer requirements.
              </p>
            </GlassCard>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="group flex flex-col sm:flex-row items-center sm:items-center gap-6 py-6"
            >
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0">
                <img
                  src="/syed.png"
                  alt="SYEDISMAIL S - Proprietor, SRA Industries"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110 contrast-[1.04]"
                />
              </div>
              <div className="text-center sm:text-left">
                <h4 className="text-[22px] font-bold text-white uppercase tracking-wide">SYEDISMAIL S</h4>
                <p className="text-[15px] text-[#4175FC] font-bold mt-1">Proprietor | SRA Industries</p>
                <p className="text-[14px] text-[#F6F7F8]/75 mt-1.5">
                  Salem, Tamil Nadu, India
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Machine & Component Photographs Showcase */}
        <div className="mb-20">
          <SectionHeading
            badge="Actual Industrial Components"
            title="MACHINE & COMPONENT PHOTOGRAPHS"
            subtitle="The following photographs show Raymond-type mill plant examples and actual industrial components supplied or used in the BM Series range."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {catalogueGallery.slice(0, 4).map((item) => (
              <GlassCard key={item.id} interactive className="p-0 flex flex-col justify-between">
                <div className="relative border-b border-[#1F1F1F] h-52 bg-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2.5 py-1 bg-[#000080] text-white text-[11px] font-bold uppercase">
                    {item.tag}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="text-[15px] font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-[13px] text-[#F6F7F8]/70">{item.caption}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* CTA with Quote Modal popup trigger */}
        <div className="text-center">
          <Button variant="primary" size="lg" icon={ArrowRight} onClick={() => openQuoteModal('BM4')}>
            Request Factory Quotation
          </Button>
        </div>

      </div>
    </div>
  );
}
