import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-6 sm:pt-12 px-4 pb-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-2xl z-10"
          >
            <div className="h-2 bg-[#FACC15] w-full" />

            <button
              onClick={closeQuoteModal}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#FACC15] text-black hover:bg-black hover:text-white transition-colors cursor-pointer shadow-sm"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-5 sm:p-6">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FACC15] text-black flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-black uppercase">
                    RFQ Received Successfully
                  </h3>
                  <p className="text-sm text-black/80 max-w-md mx-auto">
                    Thank you, <strong className="text-black">{formData.fullName}</strong>. SRA Industries has received your machinery request. Our applications engineer will follow up promptly.
                  </p>
                  <div className="pt-2 text-sm text-black font-bold">
                    Direct Factory Phone: <span>{companyDetails.mobile}</span>
                  </div>
                  <div className="pt-4">
                    <Button variant="secondary" size="md" onClick={closeQuoteModal}>
                      Close Window
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#FACC15] text-black text-[11px] font-bold uppercase tracking-wider mb-1.5 shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Instant Technical Quotation
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-black uppercase">
                      Request SRA Machinery Quotation (RFQ)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-bold text-black uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FACC15]/40 border border-black/15 text-black text-sm focus:outline-none focus:border-black shadow-sm"
                      />
                      {errors.fullName && <p className="text-xs text-red-600 mt-0.5 font-bold">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-black uppercase tracking-wider mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FACC15]/40 border border-black/15 text-black text-sm focus:outline-none focus:border-black shadow-sm"
                      />
                      {errors.mobile && <p className="text-xs text-red-600 mt-0.5 font-bold">{errors.mobile}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-black uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FACC15]/40 border border-black/15 text-black text-sm focus:outline-none focus:border-black shadow-sm"
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-0.5 font-bold">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-black uppercase tracking-wider mb-1">
                        Model Preference
                      </label>
                      <select
                        name="millModel"
                        value={formData.millModel}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FACC15]/40 border border-black/15 text-black text-sm focus:outline-none focus:border-black shadow-sm"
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
                    <label className="block text-[11px] font-bold text-black uppercase tracking-wider mb-1">
                      Mineral Type &amp; Target Fineness / Mesh *
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="e.g. Grinding Calcite, Dolomite, Barite or Limestone to 300 mesh at 2 tons/hr..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FACC15]/40 border border-black/15 text-black text-sm focus:outline-none focus:border-black shadow-sm"
                    ></textarea>
                    {errors.message && <p className="text-xs text-red-600 mt-0.5 font-bold">{errors.message}</p>}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-black/80 font-bold">
                      <Phone className="w-3.5 h-3.5 text-black" />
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
    </AnimatePresence>,
    document.body
  );
}
