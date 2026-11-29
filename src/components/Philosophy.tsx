import React, { useState } from 'react';
import { Product, CuratedSpace } from '../types';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { ArrowUpRight, Compass, Plus, Eye } from 'lucide-react';

interface PhilosophyProps {
  onSelectProduct?: (product: Product) => void;
}

const CURATED_SPACES: CuratedSpace[] = [
  {
    id: "verandah",
    number: "I",
    title: "The Sunken Verandah",
    subtitle: "Tropical Breeze & Low-Seated Contemplation",
    atmosphere: "Raw kiln-dried teak, natural rattan reed, and ambient morning sunlight.",
    description: "Designed for open-air transitional architecture where interior comfort meets tropical flora. Grounded by low-slung teak joinery, airy woven rattan, and patinated earthenware.",
    image: "/images/spaces/nordic-javanese-lounge.jpg",
    palette: [
      { name: "Weathered Teak", hex: "#7E6A58" },
      { name: "Natural Rattan", hex: "#D6C3A5" },
      { name: "Volcanic Sand", hex: "#443F38" },
      { name: "Raw Linen", hex: "#F2ECE3" }
    ],
    pieces: [
      {
        productId: "orka-occ-chair",
        name: "Orka Low Lounge Chair",
        category: "Seating",
        material: "Solid Indonesian Teak & Rattan Webbing",
        xPercent: 32,
        yPercent: 68
      },
      {
        productId: "tikare-lamp",
        name: "Tikare Hanging Lamp",
        category: "Lighting",
        material: "Split Natural Rattan & Brass",
        xPercent: 65,
        yPercent: 28
      },
      {
        productId: "zeya-vase",
        name: "Zeya Terracotta Vessel",
        category: "Vessels",
        material: "Wheel-thrown Java Clay",
        xPercent: 78,
        yPercent: 72
      }
    ]
  },
  {
    id: "dining-pavilion",
    number: "II",
    title: "The Pavilion Dining Suite",
    subtitle: "Gathering Around Honest Timber & Woven Cord",
    atmosphere: "Solid plantation teak, open octagonal cane, and warm shadow play.",
    description: "An homage to timeless communal living. High-tensile rattan dining chairs paired with architectural teak lines create a tactile rhythm for hospitality banquets and private villas.",
    image: "/images/spaces/country-french-dining.jpg",
    palette: [
      { name: "Aged Teak", hex: "#5C4A3A" },
      { name: "Bleached Cane", hex: "#DFD3C3" },
      { name: "Charred Iron", hex: "#22201D" },
      { name: "Limestone", hex: "#EBE5DC" }
    ],
    pieces: [
      {
        productId: "serra-dining-chair",
        name: "Serra Dining Chair",
        category: "Seating",
        material: "Kiln-dried Teak & Octagonal Cane",
        xPercent: 42,
        yPercent: 64
      },
      {
        productId: "bula-lamp",
        name: "Bula Dome Pendant",
        category: "Lighting",
        material: "Hand-braided Natural Cane",
        xPercent: 55,
        yPercent: 32
      },
      {
        productId: "seno-buffet",
        name: "Seno Curved Buffet",
        category: "Cabinetry",
        material: "Pill Teak Credenza with Cane Fronts",
        xPercent: 82,
        yPercent: 55
      }
    ]
  },
  {
    id: "salon-sanctuary",
    number: "III",
    title: "The Earth & Hearth Salon",
    subtitle: "Tactile Sculptures & Grounded Tranquility",
    atmosphere: "Wood-fired pottery patinas, breathable cane armoires, and textured walls.",
    description: "A sanctuary of slow living. Natural imperfections in timber grain and hand-carved terracotta are celebrated as marks of quiet luxury and human authorship.",
    image: "/images/spaces/clay-wall-warm-suite.jpg",
    palette: [
      { name: "Burnt Clay", hex: "#A85333" },
      { name: "Smoked Teak", hex: "#352B24" },
      { name: "Chalk Mortar", hex: "#F5F2EB" },
      { name: "Olive Ash", hex: "#635F53" }
    ],
    pieces: [
      {
        productId: "cala-cabinet",
        name: "Cala Tall Cabinet",
        category: "Cabinetry",
        material: "Teak Frame & Breathable Mesh Doors",
        xPercent: 28,
        yPercent: 48
      },
      {
        productId: "vesi-vase",
        name: "Vesi Heritage Urn",
        category: "Vessels",
        material: "Clay with Washed Limestone Patina",
        xPercent: 68,
        yPercent: 74
      },
      {
        productId: "evara-occ-chair",
        name: "Evara Lounge Chair",
        category: "Seating",
        material: "Angled Plantation Teak & Cord",
        xPercent: 52,
        yPercent: 65
      }
    ]
  }
];

export const Philosophy: React.FC<PhilosophyProps> = ({ onSelectProduct }) => {
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);
  const [activePin, setActivePin] = useState<string | null>(null);

  const activeSpace = CURATED_SPACES[activeSpaceIdx];

  const handlePieceClick = (productId: string) => {
    if (onSelectProduct) {
      const found = CATALOG_PRODUCTS.find(p => p.id === productId);
      if (found) {
        onSelectProduct(found);
      }
    }
  };

  return (
    <section id="spaces" className="py-24 sm:py-36 bg-[#F6F3ED] relative border-b border-stone-200">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        
        {/* Editorial Section Header: Quiet Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-16 border-b border-stone-200">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              DESIGN PHILOSOPHY &bull; HERITAGE & SIMPLICITY
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-studio-charcoal font-normal leading-tight">
              Curated Spaces
            </h2>
            <p className="text-xs text-studio-muted uppercase tracking-[0.2em] font-sans">
              Antique Modern & French Country Living
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end space-y-4">
            <blockquote className="font-editorial-serif text-2xl sm:text-3xl text-studio-charcoal italic font-light leading-relaxed">
              “As we evolve, our homes should too.”
            </blockquote>
            <p className="text-sm text-studio-dark/85 font-light leading-relaxed max-w-2xl">
              The Antique Modern and French Country approach harmoniously fuses the refined beauty of classical Javanese craftsmanship with the clean, understated lines of contemporary aesthetics. This is not merely mixing old and new furniture; it is about creating a dialogue where historical artistry, natural imperfections of aged materials, and modern utility coexist in perfect balance.
            </p>
          </div>
        </div>

        {/* Space Tab Selectors (Audo / Soho Home Style: Minimalist Underline, No Pills) */}
        <div className="flex items-center space-x-6 sm:space-x-12 overflow-x-auto pt-8 pb-4 border-b border-stone-200 no-scrollbar">
          {CURATED_SPACES.map((space, idx) => {
            const isActive = activeSpaceIdx === idx;
            return (
              <button
                key={space.id}
                onClick={() => {
                  setActiveSpaceIdx(idx);
                  setActivePin(null);
                }}
                className={`group pb-4 relative transition-all duration-300 text-left whitespace-nowrap cursor-pointer ${
                  isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[10px] text-terracotta tracking-widest">
                    SPACE 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial-serif text-lg sm:text-2xl text-studio-charcoal mt-1">
                  {space.title}
                </h3>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-studio-charcoal" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Space Editorial Layout */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Main Architectural Space Photography with Interactive Pins */}
          <div className="lg:col-span-8 relative">
            <div className="relative aspect-[16/10] sm:aspect-[16/10] overflow-hidden bg-stone-200 shadow-xl group">
              <img
                src={activeSpace.image}
                alt={activeSpace.title}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-studio-charcoal/40 via-transparent to-transparent pointer-events-none" />

              {/* Interactive Hotspot Pins for Key Pieces */}
              {activeSpace.pieces.map((piece) => {
                const isSelected = activePin === piece.productId;
                return (
                  <div
                    key={piece.productId}
                    style={{ left: `${piece.xPercent}%`, top: `${piece.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <button
                      onClick={() => setActivePin(isSelected ? null : piece.productId)}
                      className={`relative w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                        isSelected
                          ? 'bg-terracotta text-white scale-125'
                          : 'bg-[#FAF7F2]/90 hover:bg-[#FAF7F2] text-studio-charcoal hover:scale-110 border border-stone-300/80'
                      }`}
                      aria-label={`View ${piece.name}`}
                    >
                      <Plus className={`w-3.5 h-3.5 transition-transform duration-300 ${isSelected ? 'rotate-45' : ''}`} />
                    </button>

                    {/* Popover Hotspot Card on Click */}
                    {isSelected && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-3.5 bg-[#FAF7F2] shadow-2xl border border-stone-300 z-30 animate-fadeIn text-left">
                        <span className="text-[9px] font-mono tracking-widest uppercase text-terracotta">
                          {piece.category}
                        </span>
                        <h4 className="font-editorial-serif text-base text-studio-charcoal font-medium mt-0.5 leading-snug">
                          {piece.name}
                        </h4>
                        <p className="text-[11px] text-studio-muted font-sans mt-1 line-clamp-1">
                          {piece.material}
                        </p>
                        <button
                          onClick={() => handlePieceClick(piece.productId)}
                          className="mt-2 text-[10px] uppercase tracking-wider font-semibold text-terracotta hover:text-studio-charcoal flex items-center space-x-1 border-t border-stone-200 pt-1.5 w-full justify-between"
                        >
                          <span>Open Specification</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[#FAF7F2] text-[11px] tracking-wider uppercase font-mono">
                <span>{activeSpace.subtitle}</span>
                <span className="hidden sm:inline">Tap (+) to inspect piece</span>
              </div>
            </div>
          </div>

          {/* Right Column: Space Dossier & Included Handcrafted Pieces */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-terracotta">
                ATMOSPHERE SPECIFICATION
              </span>
              <h3 className="font-editorial-serif text-2xl sm:text-3xl text-studio-charcoal font-normal">
                {activeSpace.title}
              </h3>
              <p className="text-xs sm:text-sm text-studio-dark/80 font-light leading-relaxed">
                {activeSpace.description}
              </p>

              {/* Material Palette Chips */}
              <div className="pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-studio-muted block mb-2">
                  Material & Tone Palette:
                </span>
                <div className="flex items-center space-x-2">
                  {activeSpace.palette.map((swatch) => (
                    <div key={swatch.name} className="group relative">
                      <div
                        style={{ backgroundColor: swatch.hex }}
                        className="w-7 h-7 rounded-sm border border-stone-300/80 shadow-xs cursor-help"
                      />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-studio-charcoal text-white text-[9px] uppercase tracking-wider px-2 py-0.5 whitespace-nowrap shadow-md">
                        {swatch.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* List of Key Pieces in this Curated Space */}
            <div className="pt-4 border-t border-stone-200">
              <span className="text-[10px] font-mono tracking-widest uppercase text-studio-muted block mb-3">
                Key Elements in this Space:
              </span>
              <div className="space-y-2.5">
                {activeSpace.pieces.map((piece) => (
                  <div
                    key={piece.productId}
                    onClick={() => handlePieceClick(piece.productId)}
                    className="p-3 bg-white/70 hover:bg-white border border-stone-200/80 hover:border-terracotta transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-editorial-serif text-base text-studio-charcoal group-hover:text-terracotta transition-colors">
                        {piece.name}
                      </p>
                      <p className="text-[10px] text-studio-muted font-sans">
                        {piece.material}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-terracotta transition-colors" />
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
