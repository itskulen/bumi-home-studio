import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/company';
import { ArrowUpRight } from 'lucide-react';

export const MaterialShowcase: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMaterial = COMPANY_INFO.materials[selectedIdx];

  return (
    <section id="materials" className="py-24 sm:py-36 bg-[#FAF7F2] relative border-b border-stone-200">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-16 border-b border-stone-200">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              HONEST ARCHIPELAGO ELEMENTS
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-studio-charcoal font-normal leading-tight">
              Materiality & Living Patinas
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-sm sm:text-base text-studio-dark/80 font-light leading-relaxed max-w-2xl">
              We design with materials that mature with dignity. Every timber board, cane strand, and clay vessel is harvested with respect to seasonal cycles and legal forestry standards across Java.
            </p>
          </div>
        </div>

        {/* Interactive Material Atelier (Clean Asymmetrical Spread) */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left: Material Dossier Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {COMPANY_INFO.materials.map((mat, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={mat.name}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-6 border transition-all duration-300 flex items-start justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-white border-studio-charcoal shadow-sm'
                      : 'bg-[#FAF7F2] border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="pr-4 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-terracotta">
                      ELEMENT 0{idx + 1}
                    </span>
                    <h3 className="font-editorial-serif text-xl sm:text-2xl font-normal text-studio-charcoal">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-studio-muted font-sans leading-relaxed line-clamp-2 pt-1">
                      {mat.description}
                    </p>
                  </div>
                  <span className={`font-mono text-xs ${isSelected ? 'text-terracotta font-bold' : 'text-stone-300'}`}>
                    {isSelected ? '—' : '+'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Immersive Material Visual & Field Notes */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden aspect-[16/11] bg-stone-200 border border-stone-300 shadow-xl group">
              <img
                src={activeMaterial.image}
                alt={activeMaterial.name}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-studio-charcoal/70 via-studio-charcoal/20 to-transparent pointer-events-none" />

              {/* Bottom Field Notes Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2] flex flex-col justify-end">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-[9px] tracking-[0.3em] uppercase font-mono bg-terracotta text-white px-2 py-0.5">
                    SPECIFICATION ARCHIVE
                  </span>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-stone-300">
                    CENTRAL JAVA GUILD
                  </span>
                </div>
                <h4 className="font-editorial-serif text-2xl sm:text-3xl font-light">
                  {activeMaterial.name}
                </h4>
                <p className="text-xs sm:text-sm text-stone-200 font-light mt-1 max-w-xl leading-relaxed">
                  {activeMaterial.description}
                </p>
              </div>
            </div>

            {/* Verification Tag underneath */}
            <div className="mt-4 flex items-center justify-between text-[10px] tracking-widest font-mono text-stone-400 uppercase">
              <span>Kiln Monitoring: Moisture Verified (8–12%)</span>
              <span>Timber Legal Harvest: SVLK / V-Legal Reg.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
