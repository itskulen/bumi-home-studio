import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface HeroProps {
  onNavigate?: (page: 'home' | 'estimator' | 'showroom', hash?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-[92vh] pt-32 sm:pt-40 pb-20 flex flex-col justify-between overflow-hidden bg-[#FAF7F2]">
      {/* Delicate background ambient texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#D5C4B4_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 w-full relative z-10 flex-1 flex flex-col justify-between">
        
        {/* Top Editorial Index Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-300/70 pb-4 text-[10px] tracking-[0.25em] uppercase text-studio-muted font-sans font-light">
          <div className="flex items-center space-x-2">
            <span className="font-mono text-terracotta font-semibold">EDITION 2026/27</span>
            <span className="text-stone-300">&bull;</span>
            <span>HANDMADE FURNITURE & GLOBAL SOURCING</span>
          </div>
          <div className="flex items-center space-x-5">
            <span className="hidden sm:inline text-stone-500">GUNUNGKIDUL &bull; CENTRAL JAVA</span>
            <span className="text-terracotta font-medium tracking-[0.2em]">FOB & CONTRACT SPECIFICATION</span>
          </div>
        </div>

        {/* Hero Narrative & Architectural Diptych Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center my-auto py-10 sm:py-14">
          
          {/* Left Column: Stately Typography & Statement */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] tracking-[0.3em] uppercase text-terracotta font-medium block">
                {COMPANY_INFO.tagline} &bull; Yogyakarta, Indonesia
              </span>
              <h1 className="font-editorial-serif text-4xl sm:text-6xl xl:text-7xl leading-[1.04] tracking-tight text-studio-charcoal font-normal">
                Handcrafted with <span className="italic font-light text-terracotta">meaning</span> for spaces that inspire.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-studio-dark/80 font-light max-w-xl leading-relaxed">
              We serve as a trusted bridge between international conscious buyers, luxury hospitality developers, and master Indonesian craftsmen. Bringing timeless, earth-derived elements—solid teak, handwoven rattan, and volcanic terracotta—into contemporary architecture.
            </p>

            {/* Direct Editorial Actions */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
              <a
                href="#/showroom"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('showroom');
                  }
                }}
                className="group relative inline-flex items-center space-x-3 px-7 py-4 bg-terracotta text-white text-[11px] tracking-[0.22em] uppercase font-medium transition-all duration-300 hover:bg-studio-charcoal shadow-md cursor-pointer"
              >
                <span>Enter 360° Showroom</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#catalog"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('home', '#catalog');
                  }
                }}
                className="group relative inline-flex items-center space-x-3 px-7 py-4 bg-studio-charcoal text-[#FAF7F2] text-[11px] tracking-[0.22em] uppercase font-medium transition-all duration-300 hover:bg-terracotta cursor-pointer"
              >
                <span>Curated Catalog</span>
              </a>

              <a
                href="#/estimator"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('estimator');
                  }
                }}
                className="inline-flex items-center space-x-2 text-[11px] tracking-[0.22em] uppercase font-medium text-studio-charcoal hover:text-terracotta transition-colors py-2 border-b border-stone-300 hover:border-terracotta cursor-pointer"
              >
                <span>Project Cost Estimator</span>
              </a>
            </div>

            {/* Architectural Ledger (Clean 3-Column Spec, Not SaaS Cards) */}
            <div className="pt-8 border-t border-stone-200 grid grid-cols-3 gap-6 max-w-xl">
              <div>
                <p className="text-[10px] font-mono tracking-widest text-terracotta uppercase">01 / PROVENANCE</p>
                <p className="font-editorial-serif text-xl sm:text-2xl text-studio-charcoal mt-1">Yogyakarta</p>
                <p className="text-[10px] text-studio-muted font-sans mt-0.5 tracking-wider uppercase">Generational Guilds</p>
              </div>

              <div>
                <p className="text-[10px] font-mono tracking-widest text-terracotta uppercase">02 / FORESTRY</p>
                <p className="font-editorial-serif text-xl sm:text-2xl text-studio-charcoal mt-1">SVLK Legal</p>
                <p className="text-[10px] text-studio-muted font-sans mt-0.5 tracking-wider uppercase">8-12% Kiln Moisture</p>
              </div>

              <div>
                <p className="text-[10px] font-mono tracking-widest text-terracotta uppercase">03 / TRANSIT</p>
                <p className="font-editorial-serif text-xl sm:text-2xl text-studio-charcoal mt-1">FCL & LCL</p>
                <p className="text-[10px] text-studio-muted font-sans mt-0.5 tracking-wider uppercase">Direct Ocean Freight</p>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Editorial Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Primary Architectural Landscape/Portrait */}
              <div className="relative overflow-hidden aspect-[4/5] bg-stone-200 shadow-2xl">
                <img
                  src="/images/spaces/hero-living-pavilion.jpg"
                  alt="Minimalist architectural living space with handcrafted wooden furniture and soft natural daylight"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-studio-charcoal/50 via-transparent to-transparent pointer-events-none" />

                {/* Quiet Editorial Caption Bar */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#FAF7F2]">
                  <div>
                    <span className="text-[9px] tracking-[0.3em] uppercase font-mono bg-terracotta text-white px-2 py-0.5">
                      PLATE NO. 01
                    </span>
                    <p className="font-editorial-serif text-xl sm:text-2xl font-light mt-1.5">
                      Villa Sanctuary &bull; Java Teak & Linen
                    </p>
                  </div>
                  <span className="text-[10px] tracking-widest uppercase font-mono text-stone-300 hidden sm:inline">
                    7°59'S 110°36'E
                  </span>
                </div>
              </div>

              {/* Secondary Inset Visual: Tactile Material Close-up */}
              <div className="hidden sm:block absolute -bottom-10 -left-10 w-52 bg-[#F9F7F3] p-3 shadow-2xl border border-stone-200">
                <div className="aspect-square overflow-hidden bg-stone-200 mb-2">
                  <img
                    src="/images/products/zeya-vase.jpg"
                    alt="Hand-thrown terracotta vessel with natural patinated surface"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] tracking-wider uppercase text-studio-muted">
                  <span className="font-editorial-serif text-xs text-studio-charcoal">Zeya Vessel</span>
                  <span className="font-mono text-terracotta">Volcanic Slip</span>
                </div>
              </div>

              {/* Minimalist QC / Provenance Stamp */}
              <div className="absolute -top-4 -right-4 sm:top-6 sm:-right-8 bg-[#F9F7F3] border border-stone-300 p-4 shadow-xl text-studio-charcoal max-w-[170px]">
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-terracotta">AUTHENTICATED</p>
                <p className="font-editorial-serif text-sm mt-1 leading-snug">
                  Indonesian Wood Legality System (SVLK)
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Pacing Line: Quiet Scroll Marker */}
        <div className="border-t border-stone-200/80 pt-4 flex items-center justify-between text-[10px] tracking-[0.25em] uppercase text-studio-muted font-sans font-light">
          <span className="hidden sm:inline">THE ART OF INDONESIAN LIVING</span>
          <a
            href="#showroom"
            className="group inline-flex items-center space-x-2 text-studio-dark hover:text-terracotta transition-colors mx-auto sm:mx-0"
          >
            <span>ENTER 360° ATELIER SHOWROOM</span>
            <ArrowDown className="w-3.5 h-3.5 text-terracotta group-hover:translate-y-1 transition-transform" />
          </a>
          <span className="hidden sm:inline font-mono">SCROLL &bull; ARCHIVE</span>
        </div>

      </div>
    </section>
  );
};
