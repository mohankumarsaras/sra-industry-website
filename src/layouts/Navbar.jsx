import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { navigationLinks, companyDetails } from '../data/companyData';
import Button from '../components/common/Button';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 h-[70px] flex items-center transition-colors duration-200 ${
        scrolled
          ? 'bg-black/95 border-b border-[#1F1F1F]'
          : 'bg-black border-b border-[#1F1F1F]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-[70px]">
          
          {/* Primary PNG Logo (White on Dark) */}
          <Link to="/" className="flex items-center group" title="SRA Industries Home">
            <img
              src="/sra-logo-white-transparent.png"
              alt="SRA Industries Primary Logo"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-[15px] leading-[70px] text-[15px] font-normal transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-bold border-b-2 border-[#4175FC]'
                      : 'text-white/62 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Contact Direct Call & Primary Pill CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${companyDetails.mobile}`}
              className="flex items-center gap-2 text-[14px] font-normal text-white/80 hover:text-white px-3 py-2 border border-[#1F1F1F] bg-[#101218] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#4175FC]" />
              <span>{companyDetails.phoneDisplay}</span>
            </a>

            <Button
              size="md"
              variant="primary"
              icon={ArrowUpRight}
              onClick={() => openQuoteModal('BM4')}
            >
              Get Quote / RFQ
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 bg-[#101218] border border-[#1F1F1F] text-white hover:border-[#4175FC] min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[70px] inset-x-0 bg-[#101218] border-b border-[#1F1F1F] p-5 space-y-3 z-50 shadow-[0_4px_10px_-2px_rgba(0,0,0,0.5)]">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block px-4 py-3 text-[15px] transition-colors ${
                  isActive
                    ? 'bg-[#000080] text-white font-bold'
                    : 'text-white/70 hover:text-white hover:bg-black'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-[#1F1F1F] space-y-3">
            <a
              href={`tel:${companyDetails.mobile}`}
              className="flex items-center justify-center gap-2 p-3 bg-black text-white font-normal text-[14px] border border-[#1F1F1F]"
            >
              <Phone className="w-4 h-4 text-[#4175FC]" />
              <span>{companyDetails.phoneDisplay}</span>
            </a>
            <Button
              variant="primary"
              className="w-full"
              icon={ArrowUpRight}
              onClick={() => {
                setMobileMenuOpen(false);
                openQuoteModal('BM4');
              }}
            >
              Get Quote / RFQ
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
