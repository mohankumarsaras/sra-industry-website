import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, Compass } from 'lucide-react';
import Seo from '../components/common/Seo';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 py-20 bg-[#FACC15]">
      <Seo
        title="Page Not Found (404) | SRA Industries"
        description="The requested page on SRA Industries could not be found. Browse our BM Series Raymond roller mills and mineral grinding machinery."
        path="/404"
        robots="noindex, follow"
      />
      <div className="max-w-xl w-full">
        <GlassCard className="text-center p-8 sm:p-12">
          
          <div className="w-16 h-16 rounded-2xl bg-[#FACC15] text-black flex items-center justify-center mx-auto mb-6 shadow-md">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <span className="text-6xl font-extrabold text-black block leading-none mb-3">
            404
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-black uppercase mb-3">
            Industrial Resource Not Located
          </h1>

          <p className="text-sm sm:text-base text-black/80 leading-relaxed max-w-sm mx-auto mb-8 font-medium">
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

          <div className="mt-8 pt-6 border-t border-black/10 text-xs text-black/60 font-medium">
            Error Code: 404_PAGE_NOT_FOUND • SRA Industries
          </div>

        </GlassCard>
      </div>
    </div>
  );
}
