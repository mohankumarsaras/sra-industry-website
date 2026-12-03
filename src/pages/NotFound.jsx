import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, Compass } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 py-20 bg-black">
      <div className="max-w-xl w-full">
        <GlassCard className="text-center p-8 sm:p-12">
          
          <div className="w-16 h-16 bg-[#000080] text-white flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <span className="text-[64px] font-bold text-[#4175FC] block leading-none mb-3">
            404
          </span>

          <h1 className="text-[26px] sm:text-[32px] font-bold text-white uppercase mb-3">
            Industrial Resource Not Located
          </h1>

          <p className="text-[15px] text-[#F6F7F8]/75 leading-[1.86] max-w-sm mx-auto mb-8">
            The technical blueprint, product page, or URL directory you requested is unavailable or has been re-indexed.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/">
              <Button variant="primary" icon={Home}>
                Return to Homepage
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="secondary" icon={Compass}>
                View Services
              </Button>
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-[#1F1F1F] text-[13px] text-white/50">
            Error Code: 404_PAGE_NOT_FOUND • SRA Industries
          </div>

        </GlassCard>
      </div>
    </div>
  );
}
