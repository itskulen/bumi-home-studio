import React from 'react';
import { Mail, Phone, MapPin, ExternalLink, ArrowUpRight, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface FooterProps {
  onNavigate?: (page: 'home' | 'estimator' | 'showroom', hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="contact" className="bg-[#161513] text-[#FAF7F2] relative pt-24 pb-14 border-t border-stone-800">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        
        {/* Top Section: Stately Brand & Export Coordinates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-800">
          
          {/* Brand & Manifesto Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-editorial-serif text-3xl sm:text-4xl tracking-[0.2em] uppercase text-white font-normal block">
                {COMPANY_INFO.name}
              </span>
              <span className="text-[10px] tracking-[0.3em] text-terracotta uppercase font-mono mt-1.5 block">
                ATELIER &bull; SOURCING &bull; EXPORT GOVERNANCE
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 font-light max-w-md leading-relaxed">
              Bridging master Indonesian artisans with international interior designers, architects, and luxury hospitality developments. Rooted in Javanese soil, seasoned for the world.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-stone-700 hover:border-terracotta hover:bg-terracotta flex items-center justify-center text-stone-300 hover:text-white transition-colors"
                title="WhatsApp Direct Desk"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="w-10 h-10 border border-stone-700 hover:border-terracotta hover:bg-terracotta flex items-center justify-center text-stone-300 hover:text-white transition-colors"
                title="Email Desk"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={COMPANY_INFO.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-stone-700 hover:border-terracotta hover:bg-terracotta flex items-center justify-center text-stone-300 hover:text-white transition-colors"
                title="Portfolio & Lookbook"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Architectural Directory */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.25em] text-terracotta">
              ATELIER ARCHIVE
            </h4>
            <ul className="space-y-3 text-[11px] tracking-[0.18em] uppercase font-light text-stone-400">
              <li>
                <a 
                  href="#/showroom" 
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('showroom');
                    }
                  }}
                  className="hover:text-terracotta transition-colors text-stone-200"
                >
                  Virtual Showroom (360° Tour)
                </a>
              </li>
              <li>
                <a 
                  href="#/estimator" 
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('estimator');
                    }
                  }}
                  className="hover:text-terracotta transition-colors text-terracotta font-medium"
                >
                  B2B Project Cost Estimator
                </a>
              </li>
              <li>
                <a href="#spaces" className="hover:text-terracotta transition-colors">Curated Living Spaces</a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-terracotta transition-colors">Permanent Collection</a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-terracotta transition-colors">5-Phase Turnkey Process</a>
              </li>
              <li>
                <a href="#sourcing" className="hover:text-terracotta transition-colors">B2B Sourcing & Export</a>
              </li>
              <li>
                <a href="#materials" className="hover:text-terracotta transition-colors">Materiality & Living Patinas</a>
              </li>
            </ul>
          </div>

          {/* Workshop & Export Coordinates */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.25em] text-terracotta">
              WORKSHOP & LOGISTICS DESK
            </h4>

            <div className="flex items-start space-x-3 text-xs text-stone-400">
              <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {COMPANY_INFO.fullAddress}
              </p>
            </div>

            <div className="flex items-center space-x-3 text-xs text-stone-400">
              <Phone className="w-4 h-4 text-terracotta shrink-0" />
              <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white transition-colors font-mono">
                {COMPANY_INFO.phone}
              </a>
            </div>

            <div className="flex items-center space-x-3 text-xs text-stone-400">
              <Mail className="w-4 h-4 text-terracotta shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="pt-2">
              <span className="inline-block px-3 py-1 bg-stone-900 border border-stone-800 text-[10px] font-mono text-stone-400">
                Operating Timezone: WIB (GMT+7) &bull; Java, Indonesia
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Declarations & Legality */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-stone-500 tracking-wider">
          <p>
            &copy; {new Date().getFullYear()} BUMI HOME STUDIO. HANDCRAFTED IN JAVA, INDONESIA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0 uppercase">
            <span>SVLK Legal Timber Cert.</span>
            <span>ISPM-15 Export Packaging</span>
            <span>Worldwide Ocean Freight</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
