import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SOURCING_SERVICES, COMPANY_INFO } from '../data/company';

export const SourcingServices: React.FC = () => {
  return (
    <section id="sourcing" className="py-24 sm:py-36 bg-[#1A1916] text-[#FAF7F2] relative overflow-hidden border-b border-stone-800">
      
      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#3B3830_1px,transparent_1px)] [background-size:40px_40px] opacity-20 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header: Prestigious Export Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-16 border-b border-stone-800">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              B2B & BESPOKE CONTRACT EXPORT
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-white font-normal leading-tight">
              Sourcing & Export Governance
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end space-y-4">
            <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed max-w-2xl">
              We act as the trusted on-the-ground extension of international architecture studios, hospitality developers, and luxury retailers. From raw timber seasoning in Java to container port dispatch, every stage is audited against global commercial standards.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-[11px] tracking-widest uppercase font-mono text-stone-400">
              <span>Semarang (IDSRG) &bull; Tanjung Priok (IDTPP)</span>
              <span className="text-stone-600">|</span>
              <span>SVLK &bull; V-Legal Timber Compliance</span>
            </div>
          </div>
        </div>

        {/* 5 Architectural Service Dossier Cards (Clean Hairline Grid, No Tech Icons) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-800/80 my-16 border border-stone-800">
          {SOURCING_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={`p-8 sm:p-10 bg-[#1F1D19] flex flex-col justify-between group transition-colors duration-300 hover:bg-[#25231E] ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-stone-800 mb-6">
                  <span className="font-mono text-[11px] tracking-widest text-terracotta uppercase">
                    PROTOCOL {service.number}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase">
                    JAVA DESK
                  </span>
                </div>

                <h3 className="font-editorial-serif text-2xl text-white font-normal mb-3 group-hover:text-terracotta transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-stone-300 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Concrete Specifications List */}
              <div className="pt-6 border-t border-stone-800/80 space-y-2">
                {service.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-[11px] text-stone-400 font-light leading-snug">
                    <span className="text-terracotta font-mono shrink-0">&bull;</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Sourcing CTA Card in the Grid */}
          <div className="p-8 sm:p-10 bg-[#25221C] flex flex-col justify-between border-t lg:border-t-0 border-stone-800">
            <div>
              <span className="font-mono text-[11px] tracking-widest text-terracotta uppercase block mb-6 pb-6 border-b border-stone-800">
                CUSTOM TECH PACK & FIT-OUT
              </span>
              <h3 className="font-editorial-serif text-2xl text-white font-normal mb-3">
                Have a hospitality or residential tender?
              </h3>
              <p className="text-xs text-stone-300 font-light leading-relaxed">
                Provide your CAD drawings, moodboards, or material specifications for workshop feasibility review and preliminary FOB quotation.
              </p>
            </div>

            <div className="pt-8">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20Bumi%20Home%20Studio%2C%20I%20have%20a%20project%20inquiry%20and%20tech%20pack%20for%20manufacturing.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-6 py-3.5 bg-terracotta text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-terracotta-dark transition-colors"
              >
                <span>Initiate Sourcing Tender</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Global Export Ports & Standards Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-stone-800 text-[10px] tracking-[0.2em] font-mono text-stone-400 uppercase">
          <span>Target Export Hubs: North America &bull; Western Europe &bull; GCC &bull; Australia</span>
          <span className="text-stone-500">Ocean Freight: 20FT FCL &bull; 40FT HC &bull; LCL Consolidated</span>
        </div>

      </div>
    </section>
  );
};
