import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ShieldCheck } from 'lucide-react';
import { companyDetails, navigationLinks, servicesCatalog } from '../data/companyData';
import SraLogo from '../components/common/SraLogo';

export default function Footer() {
  return (
    <footer className="bg-black text-white rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.15)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Company Brief with Text-Based SVG Logo */}
          <div className="lg:col-span-1 space-y-2.5">
            <Link to="/" className="inline-block" title="SRA Industries Home">
              <SraLogo className="h-12 w-auto" variant="white" />
            </Link>
            <p className="text-[11px] text-[#FACC15] font-bold uppercase tracking-wider">
              {companyDetails.seriesName} • {companyDetails.tagline}
            </p>
            <p className="text-xs text-white/80 leading-relaxed">
              {companyDetails.description}
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-black text-[11px] font-bold shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-black" />
                GSTIN: {companyDetails.gstin}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FACC15] mb-3">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-[#FACC15] transition-colors inline-flex items-center gap-2 font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* First 4 Services + More */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FACC15] mb-3">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              {servicesCatalog.slice(0, 4).map((service) => (
                <li key={service.id} className="border-b border-white/10 pb-1.5">
                  <Link
                    to={`/services/${service.id}`}
                    className="hover:text-[#FACC15] transition-colors font-semibold block"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  className="text-[#FACC15] hover:underline font-bold inline-flex items-center gap-1"
                >
                  More Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Official Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FACC15] mb-5">
              Factory & Office
            </h4>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" />
                <div className="text-xs leading-relaxed">
                  <span className="text-white font-bold block">Office:</span>
                  {companyDetails.office}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" />
                <div className="text-xs leading-relaxed">
                  <span className="text-white font-bold block">Factory:</span>
                  {companyDetails.factory}
                </div>
              </li>
              <li className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0" />
                <a href={`tel:${companyDetails.mobile}`} className="font-bold text-white hover:text-[#FACC15] text-xs">
                  {companyDetails.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FACC15] shrink-0" />
                <a href={`mailto:${companyDetails.email}`} className="text-xs text-white/85 hover:text-[#FACC15]">
                  {companyDetails.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span className="text-xs text-white/80">{companyDetails.website}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-4 border-t border-white/15 text-xs text-white/75 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} {companyDetails.name}. All rights reserved.</p>
          <p>GSTIN: {companyDetails.gstin} | Salem, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
