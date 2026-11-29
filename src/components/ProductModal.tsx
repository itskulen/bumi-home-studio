import React from 'react';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { COMPANY_INFO } from '../data/company';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onToggleInquiry: (product: Product) => void;
  isInInquiry: boolean;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onToggleInquiry,
  isInInquiry
}) => {
  if (!product) return null;

  const waInquiryUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hi%20Bumi%20Home%20Studio%2C%20I'm%20inquiring%20about%20specification%20and%20contract%20pricing%20for%20the%20${encodeURIComponent(product.name)}%20(${encodeURIComponent(product.dimensions)}).`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-studio-charcoal/80 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#FAF7F2] border border-stone-300 shadow-2xl max-h-[92vh] flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-studio-charcoal hover:text-terracotta bg-[#FAF7F2]/90 border border-stone-300 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {/* Product Image Section */}
        <div className="md:w-1/2 relative bg-[#F3EFEA] flex items-center justify-center p-6 min-h-[320px] md:min-h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full max-h-[460px] object-contain transition-transform duration-500"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-[#FAF7F2] text-studio-charcoal text-[9px] uppercase tracking-[0.25em] font-mono px-2.5 py-1 border border-stone-300 shadow-sm">
              {product.badge}
            </span>
          )}
          <div className="absolute bottom-4 left-4 right-4 p-3 bg-[#FAF7F2]/95 border border-stone-300 text-[10px] tracking-wider uppercase font-mono text-studio-dark flex items-center justify-between">
            <span>PROVENANCE: JAVA, INDONESIA</span>
            <span className="text-terracotta font-semibold">SVLK CERTIFIED</span>
          </div>
        </div>

        {/* Product Specification Dossier */}
        <div className="md:w-1/2 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto bg-[#FAF7F2]">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.28em] font-mono text-terracotta">
                ARCHIVE SPEC // {product.categoryLabel}
              </span>
              <h2 className="font-editorial-serif text-3xl sm:text-4xl text-studio-charcoal font-normal mt-1">
                {product.name}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-studio-dark/80 font-light leading-relaxed">
              {product.description}
            </p>

            {/* Architectural Spec Matrix */}
            <div className="pt-2 border-t border-stone-200 space-y-3 font-mono text-[11px]">
              <div className="flex justify-between py-1.5 border-b border-stone-200/60">
                <span className="text-stone-400 uppercase tracking-wider">STANDARD DIMENSIONS</span>
                <span className="text-studio-charcoal font-medium">{product.dimensions}</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-stone-200/60">
                <span className="text-stone-400 uppercase tracking-wider">PRIMARY MATERIAL</span>
                <span className="text-studio-charcoal text-right max-w-[200px]">{product.material}</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-stone-200/60">
                <span className="text-stone-400 uppercase tracking-wider">KILN MOISTURE</span>
                <span className="text-studio-charcoal">8% - 12% Target Range</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-stone-200/60">
                <span className="text-stone-400 uppercase tracking-wider">EXPORT PACKAGING</span>
                <span className="text-studio-charcoal text-right">5-Ply Carton + Foam Corner Guard</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-stone-200/60">
                <span className="text-stone-400 uppercase tracking-wider">CUSTOM RUNS</span>
                <span className="text-terracotta">Available upon Tech Pack Review</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-6 border-t border-stone-200 mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onToggleInquiry(product)}
              className={`flex-1 py-3.5 px-4 text-[11px] uppercase tracking-[0.2em] font-mono transition-colors border ${
                isInInquiry
                  ? 'bg-terracotta text-white border-terracotta'
                  : 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal hover:bg-terracotta hover:border-terracotta'
              }`}
            >
              {isInInquiry ? '[ Item In RFQ Deck ]' : '+ Add to Trade RFQ'}
            </button>

            <a
              href={waInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-4 border border-stone-300 text-studio-charcoal hover:border-terracotta hover:text-terracotta text-[11px] uppercase tracking-[0.2em] font-mono flex items-center justify-center space-x-2 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-terracotta" />
              <span>Inquire Price</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
