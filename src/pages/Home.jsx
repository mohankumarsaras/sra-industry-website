import React from 'react';
import HeroSection from '../sections/HeroSection';
import EngineeringExperienceSection from '../sections/EngineeringExperienceSection';
import CompanyIntroSection from '../sections/CompanyIntroSection';
import ServicesPreviewSection from '../sections/ServicesPreviewSection';
import WhyChooseUsSection from '../sections/WhyChooseUsSection';
import StatisticsSection from '../sections/StatisticsSection';
import ContactCTASection from '../sections/ContactCTASection';

export default function Home() {
  return (
    <div className="relative">
      {/* 1. Hero section */}
      <HeroSection />

      {/* 2. Our Engineering Experience (Domain value highlight) */}
      <EngineeringExperienceSection />

      {/* 3. Company introduction */}
      <CompanyIntroSection />

      {/* 4. Services preview */}
      <ServicesPreviewSection />

      {/* 5. Why choose SRA Industries */}
      <WhyChooseUsSection />

      {/* 6. Verifiable engineering benchmarks */}
      <StatisticsSection />

      {/* 7. Contact call-to-action */}
      <ContactCTASection />
    </div>
  );
}
