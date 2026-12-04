import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, ArrowRight, CheckCircle2, ShieldCheck, X, Phone, Mail, MapPin } from 'lucide-react';
import { companyDetails, catalogueGallery } from '../data/companyData';
import Seo from '../components/common/Seo';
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
  const [showProprietorModal, setShowProprietorModal] = useState(false);

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'About SRA Industries',
        url: 'https://sraindustries.in/about',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sraindustries.in/' },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://sraindustries.in/about' },
        ],
      },
    ],
  };

  return (
    <div className="py-16 sm:py-24 bg-[#FACC15]">
      <Seo
        title="About SRA Industries | Grinding Machinery Salem"
        description="Learn about SRA Industries in Salem, Tamil Nadu—our 20+ engineers, mineral processing know-how, and commitment to reliable grinding machinery."
        path="/about"
        jsonLd={aboutSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="About Us"
          title="Big dreams. Practical innovation. Reliable machinery."
          subtitle="ENGINEERING RELIABILITY • PRACTICAL INNOVATION • QUALITY MACHINERY"
          align="center"
        />

        {/* Narrative & Factory Overview */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider shadow-md">
              <Building2 className="w-3.5 h-3.5" />
              Established in 2026 • 20+ Experienced Engineers
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-black uppercase leading-tight">
              About SRA Industries
            </h2>

            <p className="text-black/90 text-base leading-relaxed font-medium">
              At SRA Industries, our ambition is to build reliable, high-quality machinery for the grinding and mineral-processing industry. Established in 2026, we are a startup company backed by a team of 20+ experienced engineers.
            </p>

            <p className="text-black/80 text-base leading-relaxed font-medium">
              Our team brings hands-on experience in machine design, manufacturing, installation, erection, commissioning and machine operation. We combine engineering knowledge with a practical understanding of industrial needs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-left">
              <div className="p-5 rounded-2xl bg-white shadow-md">
                <span className="text-xs text-black/70 font-bold uppercase block">Registered Office</span>
                <span className="text-sm font-bold text-black block mt-1">
                  {companyDetails.office}
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-white shadow-md">
                <span className="text-xs text-black/70 font-bold uppercase block">Works / Factory</span>
                <span className="text-sm font-bold text-black block mt-1">
                  {companyDetails.factory}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-black">
              <span className="px-4 py-2 rounded-full bg-white shadow-md">
                GSTIN: {companyDetails.gstin}
              </span>
              <span className="px-4 py-2 rounded-full bg-white shadow-md">
                Direct: {companyDetails.phoneDisplay}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Our Engineering Experience */}
        <div className="mb-20">
          <GlassCard className="p-8 sm:p-10">
            <h3 className="text-2xl font-extrabold text-black uppercase mb-6">
              Our Engineering Experience
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {engineeringExperience.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#FACC15] shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                  <span className="text-sm font-bold text-black">{item}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Project Experience & Mineral Processing Know-How */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-8">
            <GlassCard className="p-8 sm:p-10 h-full space-y-5">
              <h3 className="text-2xl font-extrabold text-black uppercase">
                Project Experience & Mineral Processing Know-How
              </h3>
              <p className="text-sm sm:text-base text-black/85 leading-relaxed font-medium">
                Across our team, we have contributed to more than 100 projects in different parts of India. This project exposure has helped us understand varied plant requirements, site conditions and production expectations. From equipment selection and installation to erection, commissioning and machine operation, our team brings practical, hands-on experience to each assignment.
              </p>
              <p className="text-sm sm:text-base text-black/85 leading-relaxed font-medium">
                We also have hands-on experience with grinding a wide range of industrial minerals, including calcite, barite, limestone, magnesite, dolomite, bentonite and iron ore, among others. Our understanding of different mineral characteristics and grinding requirements helps us work towards suitable machine configurations and dependable plant performance. Final machine selection and output depend on the mineral properties, feed size, required fineness and plant capacity.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {mineralsProcessed.map((mineral) => (
                  <span
                    key={mineral}
                    className="px-3.5 py-1.5 rounded-full bg-[#FACC15] text-xs font-bold text-black shadow-sm"
                  >
                    {mineral}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Our Commitment & Proprietor */}
          <div className="lg:col-span-4 flex flex-col gap-6 h-full">
            <GlassCard className="p-8 !bg-black !text-white">
              <div className="flex items-center gap-2 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-4 h-4 text-[#FACC15]" />
                Our Commitment
              </div>
              <p className="text-sm sm:text-base !text-white leading-relaxed font-medium">
                We are committed to supplying dependable, good-quality machinery to customers across India, backed by engineering experience and a focus on customer requirements.
              </p>
            </GlassCard>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              onClick={() => setShowProprietorModal(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setShowProprietorModal(true)}
              className="group flex-1 flex flex-col sm:flex-row items-center justify-center gap-6 py-6 px-6 rounded-2xl bg-white shadow-lg hover:shadow-xl cursor-pointer transition-all hover:-translate-y-1"
            >
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden shrink-0 shadow-md">
                <img
                  src="/assets/images/syed.png"
                  alt="SYEDISMAIL S - Proprietor, SRA Industries"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110 contrast-[1.04]"
                />
              </div>
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-extrabold text-black uppercase tracking-wide">SYEDISMAIL S</h4>
                <p className="text-sm text-black/80 font-bold mt-1">Proprietor | SRA Industries</p>
                <p className="text-xs text-black/70 mt-1.5 font-medium">
                  Salem, Tamil Nadu, India
                </p>
                <span className="inline-block mt-3 text-xs font-bold text-black bg-[#FACC15] px-3 py-1 rounded-full shadow-sm">
                  View Full Profile →
                </span>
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
              <GlassCard key={item.id} interactive className="p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FACC15] text-black text-[10px] font-bold uppercase shadow-sm mb-4">
                    {item.tag}
                  </span>
                  <h4 className="text-base font-bold text-black mb-2">{item.title}</h4>
                  <p className="text-xs text-black/75 font-medium leading-relaxed">{item.caption}</p>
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

      {/* Blurred-Backdrop Animated Proprietor Profile Modal */}
      {createPortal(
        <AnimatePresence>
          {showProprietorModal && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowProprietorModal(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl z-10 overflow-hidden my-auto"
              >
                <div className="h-2 bg-[#FACC15] w-full" />
                <div className="p-5 sm:p-8">
                  <button
                    onClick={() => setShowProprietorModal(false)}
                    className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-[#FACC15] text-black hover:bg-black hover:text-white transition-colors cursor-pointer shadow-md"
                    aria-label="Close profile modal"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
                    <div className="md:col-span-5 flex flex-col items-center text-center">
                      <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-xl mb-3 sm:mb-4">
                        <img
                          src="/assets/images/syed.png"
                          alt="SYEDISMAIL S - Proprietor, SRA Industries"
                          className="w-full h-full object-cover object-top contrast-[1.04]"
                        />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-black uppercase">SYEDISMAIL S</h3>
                      <p className="text-sm font-bold text-black/80 mt-1">Proprietor | SRA Industries</p>
                      <p className="text-xs text-black/70 mt-1 flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        Salem, Tamil Nadu, India
                      </p>
                    </div>

                    <div className="md:col-span-7 space-y-4">
                      <span className="inline-block px-4 py-1 rounded-full bg-[#FACC15] text-black text-xs font-bold uppercase tracking-wider shadow-sm">
                        Leadership &amp; Engineering Profile
                      </span>
                      <h4 className="text-lg sm:text-2xl font-extrabold text-black uppercase">
                        Driving Practical Innovation in Mineral Grinding
                      </h4>
                      <p className="text-sm text-black/85 leading-relaxed font-medium">
                        As Proprietor of SRA Industries (established in 2026), SYEDISMAIL S leads a dedicated team of 20+ experienced engineers specializing in machine design, manufacturing, installation, erection, commissioning, and machine operation.
                      </p>
                      <p className="text-sm text-black/85 leading-relaxed font-medium">
                        Across the team, SRA Industries brings hands-on exposure from 100+ projects across India, delivering reliable Raymond Roller Grinding Machines (BM Series), Jaw Crushers, Ball Mills, Vibrators, Screeners, and Conveyors tailored to customer mineral processing needs.
                      </p>

                      <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold text-black">
                        <a href={`tel:${companyDetails.mobile}`} className="flex items-center gap-1.5 bg-[#FACC15] px-3.5 py-2 rounded-full shadow-sm">
                          <Phone className="w-3.5 h-3.5" />
                          {companyDetails.phoneDisplay}
                        </a>
                        <a href={`mailto:${companyDetails.email}`} className="flex items-center gap-1.5 bg-[#FACC15] px-3.5 py-2 rounded-full shadow-sm">
                          <Mail className="w-3.5 h-3.5" />
                          {companyDetails.email}
                        </a>
                      </div>

                      <div className="pt-3 flex flex-wrap gap-3">
                        <Button
                          variant="primary"
                          size="md"
                          icon={ArrowRight}
                          onClick={() => {
                            setShowProprietorModal(false);
                            openQuoteModal('BM4');
                          }}
                        >
                          Request Quotation / RFQ
                        </Button>
                        <Button
                          variant="secondary"
                          size="md"
                          onClick={() => setShowProprietorModal(false)}
                        >
                          Close
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
