import React, { useState, useMemo } from 'react';
import { Search, Plus, Check, Ruler, Eye, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { CATALOG_PRODUCTS, CATALOG_CATEGORIES } from '../data/catalog';
import { Product } from '../types';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
  onToggleInquiry: (product: Product) => void;
  isInInquiry: (productId: string) => boolean;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onSelectProduct,
  onToggleInquiry,
  isInInquiry
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter(product => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.dimensions.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="catalog" className="py-24 sm:py-36 bg-[#FAF7F2] relative">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        
        {/* Section Header: Architectural Index */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8 border-b border-stone-200 pb-10">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              PERMANENT & BESPOKE COLLECTION
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-studio-charcoal font-normal">
              Atelier Catalog
            </h2>
            <p className="text-xs sm:text-sm text-studio-muted font-light max-w-xl leading-relaxed">
              Standard Indonesian export productions and custom workshop prototypes. Verified for kiln moisture (8–12%), joinery structural integrity, and contract-grade finishes.
            </p>
          </div>

          {/* Minimalist Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search pieces, teak, cane, dimensions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-200 text-xs text-studio-dark placeholder-stone-400 focus:outline-none focus:border-terracotta transition-colors font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-stone-400 hover:text-stone-700 uppercase"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Bar (Refined Editorial Tabs, No Bubbly Pills) */}
        <div className="flex items-center space-x-6 sm:space-x-8 overflow-x-auto pb-4 mb-12 border-b border-stone-200/70 no-scrollbar">
          {CATALOG_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`pb-3 relative text-[11px] tracking-[0.2em] uppercase font-medium transition-all whitespace-nowrap cursor-pointer flex items-center space-x-2 ${
                  isActive
                    ? 'text-studio-charcoal'
                    : 'text-stone-400 hover:text-stone-700'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] font-mono ${isActive ? 'text-terracotta font-semibold' : 'text-stone-400'}`}>
                  ({cat.count})
                </span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-terracotta" />
                )}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid (Audo CPH / Soho Home Clean Architectural Presentation) */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center bg-white/60 border border-stone-200">
            <p className="font-editorial-serif text-2xl text-studio-charcoal">No handcrafted pieces match your query</p>
            <p className="text-xs text-studio-muted mt-2">Try resetting the filter or search keyword.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-6 px-6 py-2.5 bg-studio-charcoal text-[#FAF7F2] text-[10px] uppercase tracking-[0.2em] hover:bg-terracotta transition-colors"
            >
              Reset Archive Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 sm:gap-x-8 sm:gap-y-12">
            {filteredProducts.map((product) => {
              const inInquiry = isInInquiry(product.id);
              return (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between bg-transparent transition-all duration-300"
                >
                  {/* Clean Frameless Image Presentation */}
                  <div>
                    <div 
                      onClick={() => onSelectProduct(product)}
                      className="relative aspect-square overflow-hidden bg-[#F3EFEA] flex items-center justify-center p-3 cursor-pointer shadow-xs group-hover:shadow-md transition-all"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Editorial Badge if present */}
                      {product.badge && (
                        <span className="absolute top-3 left-3 bg-[#FAF7F2]/95 backdrop-blur-xs text-studio-charcoal text-[9px] uppercase tracking-[0.2em] font-mono px-2 py-0.5 border border-stone-300">
                          {product.badge}
                        </span>
                      )}

                      {/* Quiet Hover Trigger */}
                      <div className="absolute inset-0 bg-studio-charcoal/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-[#FAF7F2] text-studio-charcoal px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-medium shadow-md">
                          Inspect Specs
                        </span>
                      </div>
                    </div>

                    {/* Metadata & Typography */}
                    <div className="pt-4 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] tracking-widest uppercase font-mono text-stone-400">
                        <span>{product.categoryLabel}</span>
                        <span className="text-stone-500 font-sans">{product.dimensions}</span>
                      </div>

                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="font-editorial-serif text-lg sm:text-xl text-studio-charcoal font-normal cursor-pointer hover:text-terracotta transition-colors"
                      >
                        {product.name}
                      </h3>

                      <p className="text-[11px] text-studio-muted font-sans line-clamp-1">
                        {product.material}
                      </p>
                    </div>
                  </div>

                  {/* Actions Bar (Minimalist Architectural Actions) */}
                  <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="text-[10px] uppercase tracking-[0.18em] text-studio-dark/70 hover:text-terracotta transition-colors flex items-center space-x-1"
                    >
                      <span>Full Spec</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => onToggleInquiry(product)}
                      className={`text-[10px] uppercase tracking-[0.2em] font-mono transition-colors py-1 px-2 border ${
                        inInquiry
                          ? 'bg-terracotta text-white border-terracotta'
                          : 'bg-white hover:bg-studio-charcoal hover:text-white text-studio-charcoal border-stone-300'
                      }`}
                    >
                      {inInquiry ? '[ In RFQ ]' : '+ Add to RFQ'}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
