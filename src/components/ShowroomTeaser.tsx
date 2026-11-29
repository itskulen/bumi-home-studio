import React from 'react';
import { Compass, ArrowUpRight, RotateCw, Sun, Moon, Plus } from 'lucide-react';
import { SHOWROOM_WINGS } from '../data/showroom';

interface ShowroomTeaserProps {
  onEnterShowroom: () => void;
}

export const ShowroomTeaser: React.FC<ShowroomTeaserProps> = ({ onEnterShowroom }) => {
  return (
    <section className="py-24 sm:py-32 bg-[#161513] text-[#FAF7F2] relative overflow-hidden border-b border-stone-800">
      
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#2C2723_1px,transparent_1px)] [background-size:40px_40px] opacity-25 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-12 border-b border-stone-800">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center space-x-3 text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
              <span>360° DIGITAL TWIN &bull; STANDALONE EXPERIENCE</span>
            </div>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-white font-normal leading-tight">
              Virtual Atelier Showroom
            </h2>
            <p className="text-xs text-stone-400 uppercase tracking-[0.2em] font-sans">
              Walk through our Indonesian living pavilions from anywhere in the world
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end space-y-4">
            <p className="text-sm text-stone-300 font-light leading-relaxed">
              Step inside our dedicated 360° spatial walkthrough. Orbit through 3 curated architectural wings, inspect wood joinery under daylight or evening twilight, and tap interactive hotspots to compile your trade RFQ.
            </p>
            <div>
              <button
                type="button"
                onClick={onEnterShowroom}
                className="group inline-flex items-center space-x-3 px-8 py-4 bg-terracotta hover:bg-terracotta-dark text-white text-[11px] uppercase font-mono tracking-[0.2em] transition-all shadow-lg cursor-pointer"
              >
                <span>Launch 360° Walkthrough</span>
                <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Wings Preview Grid (Interactive Teaser Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          {SHOWROOM_WINGS.map((wing, idx) => (
            <div
              key={wing.id}
              onClick={onEnterShowroom}
              className="group cursor-pointer bg-[#1C1A17] border border-stone-800 hover:border-terracotta transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                <img
                  src={wing.panoramaDay}
                  alt={wing.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17] via-transparent to-transparent pointer-events-none" />

                <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/70 backdrop-blur-xs text-[9px] font-mono uppercase tracking-widest text-terracotta border border-stone-700">
                  {wing.code}
                </span>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-stone-300">
                  <span>{wing.hotspots.length} Pieces In-Situ</span>
                  <span className="text-terracotta group-hover:underline flex items-center space-x-1">
                    <span>Enter Wing</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-editorial-serif text-xl text-white font-normal group-hover:text-terracotta transition-colors">
                  {wing.title}
                </h3>
                <p className="text-[11px] text-stone-400 font-sans leading-relaxed line-clamp-2">
                  {wing.notes}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Showroom Interactive Capabilities Ledger */}
        <div className="mt-10 pt-8 border-t border-stone-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] font-mono uppercase text-stone-400 tracking-wider">
          <div className="flex items-center space-x-2">
            <RotateCw className="w-3.5 h-3.5 text-terracotta" />
            <span>Smooth 360° Touch Orbit</span>
          </div>
          <div className="flex items-center space-x-2">
            <Plus className="w-3.5 h-3.5 text-terracotta" />
            <span>Interactive Spec Hotspots</span>
          </div>
          <div className="flex items-center space-x-2">
            <Sun className="w-3.5 h-3.5 text-terracotta" />
            <span>Daylight & Twilight Modes</span>
          </div>
          <div className="flex items-center space-x-2">
            <Compass className="w-3.5 h-3.5 text-terracotta" />
            <span>Architectural Minimap Radar</span>
          </div>
        </div>

      </div>
    </section>
  );
};
