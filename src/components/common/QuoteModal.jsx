import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { useQuoteModal } from '../../context/QuoteModalContext';
import { companyDetails } from '../../data/companyData';
import Button from '../common/Button';

export default function QuoteModal() {
  const { isOpen, closeQuoteModal, initialModel } = useQuoteModal();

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

  useEffect(() => {
    if (initialModel) {
      setFormData((prev) => ({ ...prev, millModel: initialModel }));
    }
  }, [initialModel]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setIsSubmitted(false);
      setErrors({});
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required.';

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!emailPattern.test(formData.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }

    if (!formData.mobile.trim()) errs.mobile = 'Mobile number is required.';
    if (!formData.message.trim()) {
      errs.message = 'Please specify mineral type or grinding requirements.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-black/80"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-[#101218] border border-[#1F1F1F] shadow-[0_4px_10px_-2px_rgba(0,0,0,0.4)] overflow-hidden z-10 my-8"
          >
            <div className="h-1 bg-[#000080] w-full" />

            <button
              onClick={closeQuoteModal}
              className="absolute top-5 right-5 p-2 bg-black border border-[#1F1F1F] text-white hover:border-[#4175FC] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 bg-[#000080] text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[23px] font-bold text-white uppercase">
                    RFQ Received Successfully
                  </h3>
                  <p className="text-[15px] text-[#F6F7F8]/80 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. SRA Industries has received your machinery request. Our applications engineer will follow up promptly.
                  </p>
                  <div className="pt-2 text-[14px] text-white font-bold">
                    Direct Factory Phone: <span className="text-[#4175FC]">{companyDetails.mobile}</span>
                  </div>
                  <div className="pt-4">
                    <Button variant="secondary" size="md" onClick={closeQuoteModal}>
                      Close Window
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-[#1F1F1F] text-[#4175FC] text-[12px] font-bold uppercase tracking-wider mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Instant Technical Quotation
                    </div>
                    <h3 className="text-[23px] font-bold text-white uppercase">
                      Request SRA Machinery Quotation (RFQ)
                    </h3>
                    <p className="text-[14px] text-[#F6F7F8]/70 mt-1">
                      Fill out your mineral specifications below to get accurate pricing and sizing guidance.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                      />
                      {errors.fullName && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1">
                        Mobile Number *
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
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                      />
                      {errors.email && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1">
                        Model Preference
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
                        <option value="consultation">Recommend Best Fit</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-white uppercase tracking-wider mb-1">
                      Mineral Type & Target Fineness / Mesh *
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="e.g. Grinding Calcite, Dolomite, Barite or Limestone to 300 mesh at 2 tons/hr..."
                      className="w-full px-4 py-2.5 bg-black border border-[#1F1F1F] text-white text-[15px] focus:outline-none focus:border-[#4175FC]"
                    ></textarea>
                    {errors.message && <p className="text-xs text-[#4175FC] mt-1 font-bold">{errors.message}</p>}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <div className="flex items-center gap-2 text-[14px] text-white/70">
                      <Phone className="w-3.5 h-3.5 text-[#4175FC]" />
                      <span>{companyDetails.phoneDisplay}</span>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      icon={Send}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? 'Transmitting RFQ...' : 'Submit Technical RFQ'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
