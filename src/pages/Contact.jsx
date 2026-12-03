import React, { useState } from 'react';
import { Phone, Mail, MapPin, Globe, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { companyDetails } from '../data/companyData';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    millModel: 'BM4',
    mineralType: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required.';
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!emailPattern.test(formData.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }

    if (!formData.mobile.trim()) errs.mobile = 'Contact phone number is required.';
    if (!formData.message.trim()) errs.message = 'Please specify your mineral grinding requirement or target mesh.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <div className="py-16 sm:py-24 bg-black">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Direct Factory Contact"
          title="CONTACT SRA INDUSTRIES"
          subtitle="Get in touch for quotations, machine specifications, and plant feasibility for BM Series Raymond Roller Mills."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Verified Official Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard className="p-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-black text-[#4175FC] text-[12px] font-bold uppercase tracking-wider border border-[#1F1F1F]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Catalogue Details
              </div>

              <h3 className="text-[23px] font-bold text-white uppercase">
                SRA INDUSTRIES
              </h3>

              <div className="space-y-4 text-[14px] text-[#F6F7F8]/80">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#000080] text-white shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Direct Mobile / WhatsApp</span>
                    <a href={`tel:${companyDetails.mobile}`} className="text-[15px] font-bold text-white hover:text-[#4175FC] transition-colors">
                      {companyDetails.mobile}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#000080] text-white shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Email Address</span>
                    <a href={`mailto:${companyDetails.email}`} className="text-[15px] font-bold text-white hover:text-[#4175FC] transition-colors">
                      {companyDetails.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#000080] text-white shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Official Website</span>
                    <span className="text-[15px] font-bold text-white">
                      {companyDetails.website}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#000080] text-white shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Registered Office</span>
                    <span className="text-[14px] text-[#F6F7F8]/90 block mt-0.5">
                      {companyDetails.office}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#000080] text-white shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[12px] text-[#4175FC] font-bold uppercase block">Factory / Works</span>
                    <span className="text-[14px] text-[#F6F7F8]/90 block mt-0.5">
                      {companyDetails.factory}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1F1F1F]">
                <span className="text-[13px] text-[#F6F7F8]/70 block">
                  Tax Registration: <strong className="text-white">{companyDetails.gstin}</strong>
                </span>
              </div>
            </GlassCard>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <GlassCard className="p-8 sm:p-10">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-[#000080] text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[23px] font-bold text-white uppercase">
                    Enquiry Transmitted Successfully
                  </h3>
                  <p className="text-[15px] text-[#F6F7F8]/80 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. SRA Industries has received your message. You can also reach our technical sales team directly at <span className="font-bold text-[#4175FC]">{companyDetails.mobile}</span>.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="text-[23px] font-bold text-white uppercase">
                      Request BM Series Machinery Quotation
                    </h3>
                    <p className="text-[14px] text-[#F6F7F8]/70 mt-1">
                      Send your mineral type and required capacity for an exact machine recommendation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                      />
                      {errors.fullName && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1.5">
                        Contact Mobile *
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                      />
                      {errors.mobile && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.mobile}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                      />
                      {errors.email && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1.5">
                        Target Mill Model
                      </label>
                      <select
                        name="millModel"
                        value={formData.millModel}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                      >
                        <option value="BM3">BM3 (3 Rollers • 12" • 100 kg - 1.5 T/hr)</option>
                        <option value="BM4">BM4 (4 Rollers • 12" • 300 kg - 2.5 T/hr)</option>
                        <option value="BM6">BM6 (3 Rollers • 20" • 1 - 8 T/hr)</option>
                        <option value="BM8">BM8 (4 Rollers • 20" • 2 - 12 T/hr)</option>
                        <option value="general">Consultation for Best Model</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1.5">
                      Mineral Type & Target Fineness / Mesh *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Specify mineral (e.g. Calcite, Dolomite, Barite, Limestone, Gypsum), feed size, moisture %, and required output mesh..."
                      className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                    ></textarea>
                    {errors.message && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    icon={Send}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending Enquiry...' : 'Submit Quotation Request'}
                  </Button>
                </form>
              )}
            </GlassCard>
          </div>

        </div>

      </div>
    </div>
  );
}
