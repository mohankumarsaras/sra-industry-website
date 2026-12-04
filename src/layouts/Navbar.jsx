import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { navigationLinks, companyDetails } from '../data/companyData';
import Button from '../components/common/Button';
import SraLogo from '../components/common/SraLogo';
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
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2.5'
          : 'bg-white/90 backdrop-blur-sm shadow-md py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between">
          
          {/* Text-Based SVG Logo */}
          <Link to="/" className="flex items-center group" title="SRA Industries Home">
            <SraLogo className="h-11 sm:h-12 w-auto transition-transform duration-300 group-hover:scale-105" variant="black" />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#FACC15] shadow-inner">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-black text-white shadow-md'
                      : 'text-black hover:bg-white/80'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Contact Direct Call & Primary Pill CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${companyDetails.mobile}`}
              className="flex items-center gap-2 text-xs font-bold text-black px-4 py-2.5 rounded-full bg-[#FACC15] hover:bg-[#EAB308] shadow-sm transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-black" />
              <span>{companyDetails.phoneDisplay}</span>
            </a>

            <Button
              size="sm"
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
              className="p-2.5 rounded-xl bg-[#FACC15] text-black shadow-md min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-4 p-5 rounded-2xl bg-white shadow-2xl space-y-3">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-black text-white shadow-md'
                    : 'text-black hover:bg-[#FACC15]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-black/10 space-y-3">
            <a
              href={`tel:${companyDetails.mobile}`}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#FACC15] text-black font-bold text-sm shadow-sm"
            >
              <Phone className="w-4 h-4 text-black" />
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
