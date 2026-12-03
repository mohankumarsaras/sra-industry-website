import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ShieldCheck } from 'lucide-react';
import { companyDetails, navigationLinks } from '../data/companyData';

export default function Footer() {
  return (
    <footer className="relative bg-[#101218] text-[#F6F7F8]/80 border-t border-[#1F1F1F] mt-auto">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company Brief with Primary PNG Logo */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="inline-block" title="SRA Industries Home">
              <img
                src="/sra-logo-white-transparent.png"
                alt="SRA Industries Primary Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-[14px] text-[#4175FC] font-bold uppercase tracking-wider">
              {companyDetails.seriesName} • {companyDetails.tagline}
            </p>
            <p className="text-[15px] text-[#F6F7F8]/70 leading-[1.86]">
              {companyDetails.description}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black border border-[#1F1F1F] text-[13px] text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4175FC]" />
                GSTIN: {companyDetails.gstin}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-white mb-5">
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-[15px]">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/62 hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#4175FC]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Machine Models */}
          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-white mb-5">
              BM Series Models
            </h4>
            <ul className="space-y-2.5 text-[15px] text-[#F6F7F8]/70">
              <li className="flex justify-between border-b border-[#1F1F1F] pb-1.5">
                <span className="font-bold text-white">BM3</span>
                <span className="text-[14px] text-[#4175FC]">3 Rollers • 12"</span>
              </li>
              <li className="flex justify-between border-b border-[#1F1F1F] pb-1.5">
                <span className="font-bold text-white">BM4</span>
                <span className="text-[14px] text-[#4175FC]">4 Rollers • 12"</span>
              </li>
              <li className="flex justify-between border-b border-[#1F1F1F] pb-1.5">
                <span className="font-bold text-white">BM6</span>
                <span className="text-[14px] text-[#4175FC]">3 Rollers • 20"</span>
              </li>
              <li className="flex justify-between border-b border-[#1F1F1F] pb-1.5">
                <span className="font-bold text-white">BM8</span>
                <span className="text-[14px] text-[#4175FC]">4 Rollers • 20"</span>
              </li>
            </ul>
          </div>

          {/* Verified Official Contact Details */}
          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-white mb-5">
              Factory & Office
            </h4>
            <ul className="space-y-3 text-[14px] text-[#F6F7F8]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4175FC] shrink-0 mt-1" />
                <div className="leading-[1.6]">
                  <span className="text-white font-bold block">Office:</span>
                  {companyDetails.office}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4175FC] shrink-0 mt-1" />
                <div className="leading-[1.6]">
                  <span className="text-white font-bold block">Factory:</span>
                  {companyDetails.factory}
                </div>
              </li>
              <li className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#4175FC] shrink-0" />
                <a href={`tel:${companyDetails.mobile}`} className="font-bold text-white hover:text-[#4175FC]">
                  {companyDetails.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#4175FC] shrink-0" />
                <a href={`mailto:${companyDetails.email}`} className="text-white/80 hover:text-white">
                  {companyDetails.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#4175FC] shrink-0" />
                <span className="text-white/70">{companyDetails.website}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#1F1F1F] text-[14px] text-white/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} {companyDetails.name}. All rights reserved.</p>
          <p>GSTIN: {companyDetails.gstin} | Salem, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
