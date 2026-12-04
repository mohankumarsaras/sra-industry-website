import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { buyerFaqs } from '../data/companyData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 sm:py-20 bg-[#FACC15]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Buyer FAQ"
          title="Frequently Asked Questions"
          subtitle="Common technical questions from mineral processing plant buyers across India."
          align="center"
        />

        <div className="space-y-4">
          {buyerFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-extrabold text-black">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-black shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-black/85 leading-relaxed font-medium border-t border-black/10 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
