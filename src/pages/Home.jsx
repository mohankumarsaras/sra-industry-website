import React from 'react';
import Seo from '../components/common/Seo';
import HeroSection from '../sections/HeroSection';
import EngineeringExperienceSection from '../sections/EngineeringExperienceSection';
import CompanyIntroSection from '../sections/CompanyIntroSection';
import ServicesPreviewSection from '../sections/ServicesPreviewSection';
import WhyChooseUsSection from '../sections/WhyChooseUsSection';
import StatisticsSection from '../sections/StatisticsSection';
import FaqSection from '../sections/FaqSection';
import ContactCTASection from '../sections/ContactCTASection';
import { buyerFaqs } from '../data/companyData';

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: buyerFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="relative">
      <Seo
        title="Raymond Roller Mill Manufacturer in Salem | SRA Industries"
        description="SRA Industries in Salem, Tamil Nadu manufactures BM Series Raymond roller mills (BM3-BM8), jaw crushers, ball mills, screeners, and conveyors."
        path="/"
        jsonLd={faqSchema}
      />

      <HeroSection />
      <EngineeringExperienceSection />
      <CompanyIntroSection />
      <ServicesPreviewSection />
      <WhyChooseUsSection />
      <StatisticsSection />
      <FaqSection />
      <ContactCTASection />
    </div>
  );
}
