import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_WORKFLOW, COMPANY_INFO } from '../data/company';

export const ProjectWorkflow: React.FC = () => {
  return (
    <section id="atelier" className="py-24 sm:py-36 bg-[#F6F3ED] relative border-b border-stone-200">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-16 border-b border-stone-200">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              PROJECT EXECUTION PROTOCOL
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-studio-charcoal font-normal leading-tight">
              The 5-Phase Turnkey Process
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-sm sm:text-base text-studio-dark/80 font-light leading-relaxed max-w-2xl">
              From initial architectural moodboard alignment to on-site white-glove installation, our workflow provides clarity, schedule discipline, and verifiable quality controls for developers and private clients alike.
            </p>
          </div>
        </div>

        {/* 5-Step Architectural Progression (Horizontal Timeline / Ledger) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-stone-300 my-16 border border-stone-300">
          {PROJECT_WORKFLOW.map((step, idx) => (
            <div
              key={step.step}
              className="p-8 sm:p-10 bg-[#FAF7F2] flex flex-col justify-between group transition-colors duration-300 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-6">
                  <span className="font-mono text-[11px] tracking-widest text-terracotta uppercase">
                    PHASE 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-stone-400 uppercase">
                    STEP {step.step}
                  </span>
                </div>

                <h3 className="font-editorial-serif text-2xl text-studio-charcoal font-normal mb-2 group-hover:text-terracotta transition-colors">
                  {step.title}
                </h3>

                <p className="text-[10px] font-mono tracking-widest uppercase text-stone-500 mb-4">
                  {step.subtitle}
                </p>

                <p className="text-xs text-studio-dark/75 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-stone-200/80 flex items-center justify-between text-[10px] tracking-widest uppercase font-mono text-stone-400">
                <span>STAGE APPROVED</span>
                <span className="text-terracotta">&bull;</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bespoke Project Callout Box (Museum Grade Atelier Look) */}
        <div className="p-8 sm:p-14 bg-[#23201B] text-[#FAF7F2] flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-terracotta">
              HOSPITALITY, RESORT & VILLA FIT-OUTS
            </span>
            <h3 className="font-editorial-serif text-2xl sm:text-4xl text-white font-normal">
              Commissioning a boutique resort or private estate?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              We provide custom dimensions, timber stain match tests, outdoor-rated teak treatments, and consolidated container packing for direct delivery to your site.
            </p>
          </div>

          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20Bumi%20Home%20Studio%2C%20I%20would%20like%20to%20schedule%20a%20project%20briefing%20for%20our%20interior%20fit-out.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-terracotta text-white hover:bg-terracotta-dark text-[11px] tracking-[0.2em] uppercase font-medium whitespace-nowrap transition-colors flex items-center space-x-2 shrink-0"
          >
            <span>Schedule Project Briefing</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
