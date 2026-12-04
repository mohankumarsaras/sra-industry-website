import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Award, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';

const engineeringServices = [
  {
    title: 'Raymond Roller Grinding Machines',
    detail: 'Includes BM Series Machines (BM3, BM4, BM6, BM8) for industrial mineral grinding.',
    link: '/services/raymond-roller-mills',
  },
  {
    title: 'Jaw Crushers',
    detail: 'Primary crushing systems for hard and abrasive industrial minerals.',
    link: '/services/jaw-crushers',
  },
  {
    title: 'Vibrators',
    detail: 'Reliable material feeding and vibration control equipment.',
    link: '/services/vibrators',
  },
  {
    title: 'Ball Mills',
    detail: 'Fine grinding solutions for continuous commercial operations.',
    link: '/services/ball-mills',
  },
  {
    title: 'Screeners',
    detail: 'Accurate particle size separation and classification.',
    link: '/services/screeners',
  },
  {
    title: 'Conveyors',
    detail: 'Smooth bulk material handling across plant workflows.',
    link: '/services/conveyors',
  },
  {
    title: 'Erection, Commissioning & Machine Running',
    detail: 'End-to-end site installation, testing, and operational handover.',
    link: '/services/erection-commissioning',
  },
];

export default function EngineeringExperienceSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#FACC15]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services & Domain Expertise"
          title="Our Engineering Experience"
          subtitle="Backed by a team of 20+ experienced engineers who have contributed to 100+ projects across India in machine design, manufacturing, erection, and commissioning."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {engineeringServices.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex"
            >
              <Link to={item.link} className="w-full flex">
                <GlassCard interactive className="w-full p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FACC15] text-black flex items-center justify-center mb-4 shadow-sm">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-black mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-black/75 font-medium leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-black/10 flex items-center gap-1.5 text-xs font-bold text-black">
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}

          {/* Value Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.35 }}
            className="flex"
          >
            <GlassCard className="w-full p-6 !bg-black !text-white flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FACC15] text-black flex items-center justify-center mb-4 shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold !text-white mb-2">
                  100+ Projects Across India
                </h3>
                <p className="text-xs !text-white/80 font-medium leading-relaxed">
                  Hands-on experience grinding Calcite, Barite, Limestone, Magnesite, Dolomite, Bentonite, and Iron Ore.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
