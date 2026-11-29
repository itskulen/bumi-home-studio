import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface NavbarProps {
  inquiryCount: number;
  onOpenInquiry: () => void;
  currentPage?: 'home' | 'estimator' | 'showroom';
  onNavigate?: (page: 'home' | 'estimator' | 'showroom', hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  inquiryCount, 
  onOpenInquiry,
  currentPage = 'home',
  onNavigate
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, page: 'home' | 'estimator' | 'showroom', hash?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page, hash);
    } else {
      if (page === 'estimator') {
        window.location.hash = '#/estimator';
      } else if (page === 'showroom') {
        window.location.hash = '#/showroom';
      } else {
        window.location.hash = hash || '#/';
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#F9F7F3]/95 backdrop-blur-md border-b border-stone-200/80 py-4 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.05)]' 
          : 'bg-transparent py-6 sm:py-7'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        
        {/* Left: Origin & Timezone Indicator */}
        <div className="hidden xl:flex items-center space-x-3 text-[11px] tracking-[0.22em] uppercase text-studio-muted font-sans font-light">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta inline-block" />
          <span>Yogyakarta &bull; GMT+7</span>
          <span className="text-stone-300">|</span>
          <span>B2B & Bespoke Sourcing</span>
        </div>

        {/* Center / Primary Brand: High Editorial Serifs */}
        <a 
          href="#/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex flex-col items-center group text-center cursor-pointer"
        >
          <span className="font-editorial-serif text-2xl sm:text-3xl tracking-[0.24em] text-studio-charcoal font-normal uppercase transition-colors duration-300 group-hover:text-terracotta">
            Bumi Home Studio
          </span>
          <span className="text-[9px] tracking-[0.35em] text-studio-muted uppercase font-sans font-light mt-0.5">
            Java, Indonesia &bull; Atelier & Export Desk
          </span>
        </a>

        {/* Right Actions & Navigation */}
        <div className="flex items-center space-x-6 sm:space-x-8">
          
          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-[11px] tracking-[0.2em] uppercase font-medium text-studio-dark/85">
            {currentPage === 'showroom' ? (
              <>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-terracotta transition-colors flex items-center space-x-1.5 text-terracotta font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Home Atelier</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'estimator')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Project Estimator
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#catalog')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Curated Catalog
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#sourcing')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Export Desk
                </button>
              </>
            ) : currentPage === 'estimator' ? (
              <>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-terracotta transition-colors flex items-center space-x-1.5 text-terracotta font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Home Atelier</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'showroom')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Virtual Showroom (360)
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#catalog')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Curated Catalog
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#sourcing')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Export Desk
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'showroom')}
                  className="hover:text-terracotta transition-colors text-studio-charcoal font-semibold flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>Virtual Showroom</span>
                  <span className="text-[8px] bg-studio-charcoal text-white px-1 py-0.2 rounded-xs font-mono">360°</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'estimator')}
                  className="hover:text-terracotta transition-colors text-terracotta font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <span>Project Estimator</span>
                  <span className="text-[8px] bg-terracotta text-white px-1 py-0.2 rounded-xs font-mono">NEW</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#spaces')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Curated Spaces
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#catalog')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Catalog
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#sourcing')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Sourcing & Export
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#contact')}
                  className="hover:text-terracotta transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </>
            )}
          </nav>

          {/* WhatsApp Direct Inquiry */}
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20Bumi%20Home%20Studio%2C%20I%20would%20like%20to%20inquire%20about%20your%20furniture%20sourcing%20and%20catalog.`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center space-x-1.5 text-[11px] tracking-[0.18em] uppercase text-studio-dark hover:text-terracotta transition-colors py-1"
          >
            <span>Direct WhatsApp</span>
            <ArrowUpRight className="w-3 h-3 text-terracotta" />
          </a>

          {/* Trade RFQ / Spec Drawer Trigger */}
          <button
            onClick={onOpenInquiry}
            className="relative inline-flex items-center space-x-2 text-[11px] tracking-[0.22em] uppercase font-medium text-studio-charcoal hover:text-terracotta transition-colors group cursor-pointer"
            aria-label="Open trade inquiry drawer"
          >
            <span className="border-b border-studio-charcoal group-hover:border-terracotta pb-0.5 transition-colors">
              Trade RFQ
            </span>
            <span className="font-mono text-[11px] text-terracotta font-semibold">
              [{inquiryCount}]
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1 text-studio-dark hover:text-terracotta focus:outline-none transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[77px] bottom-0 bg-[#F9F7F3] z-50 px-8 py-10 flex flex-col justify-between border-t border-stone-200 animate-fadeIn overflow-y-auto">
          <div className="flex flex-col space-y-5">
            <span className="text-[10px] tracking-[0.3em] uppercase text-studio-muted border-b border-stone-200 pb-2">
              Navigation
            </span>

            {currentPage === 'showroom' ? (
              <>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="font-editorial-serif text-2xl tracking-[0.1em] uppercase text-terracotta text-left"
                >
                  &larr; Return to Home Atelier
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'estimator')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Project Cost Estimator
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#catalog')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Catalog
                </button>
              </>
            ) : currentPage === 'estimator' ? (
              <>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="font-editorial-serif text-2xl tracking-[0.1em] uppercase text-terracotta text-left"
                >
                  &larr; Return to Home Atelier
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'showroom')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Virtual Showroom (360)
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#catalog')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Catalog
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'showroom')}
                  className="font-editorial-serif text-2xl tracking-[0.1em] uppercase text-studio-charcoal text-left flex items-center justify-between"
                >
                  <span>Virtual Showroom</span>
                  <span className="text-[10px] bg-studio-charcoal text-white px-2 py-0.5 rounded font-mono">360°</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'estimator')}
                  className="font-editorial-serif text-2xl tracking-[0.1em] uppercase text-terracotta text-left flex items-center justify-between"
                >
                  <span>Project Cost Estimator</span>
                  <span className="text-[10px] bg-terracotta text-white px-2 py-0.5 rounded font-mono">NEW</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#spaces')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Curated Spaces
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#catalog')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Catalog
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#sourcing')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Sourcing & Export
                </button>
                <button
                  type="button"
                  onClick={(e) => handleLinkClick(e, 'home', '#contact')}
                  className="font-editorial-serif text-xl tracking-[0.1em] uppercase text-studio-charcoal text-left"
                >
                  Contact
                </button>
              </>
            )}
          </div>

          <div className="pt-8 border-t border-stone-200 space-y-4">
            <div className="text-xs text-studio-muted font-light">
              <p className="tracking-wider uppercase text-[10px] text-terracotta font-medium mb-1">Workshop & Export Desk</p>
              <p>{COMPANY_INFO.origin}</p>
            </div>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full py-3.5 bg-studio-charcoal text-[#F9F7F3] rounded-none text-xs tracking-[0.2em] uppercase font-medium hover:bg-terracotta transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Atelier via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
