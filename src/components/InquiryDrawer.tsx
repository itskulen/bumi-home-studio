import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { InquiryItem } from '../types';
import { COMPANY_INFO } from '../data/company';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [buyerType, setBuyerType] = useState('Interior Designer / Architect');
  const [shippingMode, setShippingMode] = useState('FCL Container (20ft/40ft HC)');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const totalPieces = items.reduce((acc, curr) => acc + curr.quantity, 0);

  // Generate formatted inquiry text for WhatsApp
  const generateWhatsAppMessage = () => {
    let msg = `*TRADE RFQ SPECIFICATION - BUMI HOME STUDIO*\n`;
    msg += `======================================\n`;
    if (buyerName) msg += `*Contact:* ${buyerName}\n`;
    if (companyName) msg += `*Studio / Firm:* ${companyName}\n`;
    if (email) msg += `*Email:* ${email}\n`;
    if (country) msg += `*Destination Country:* ${country}\n`;
    msg += `*Client Type:* ${buyerType}\n`;
    msg += `*Logistics Plan:* ${shippingMode}\n\n`;
    
    msg += `*CURATED SPECIFICATION (${totalPieces} total pieces):*\n`;
    items.forEach((item, index) => {
      msg += `[${index + 1}] ${item.product.name}\n    Dims: ${item.product.dimensions}\n    Qty: ${item.quantity} pcs\n    Material: ${item.product.material}\n`;
    });

    if (notes) {
      msg += `\n*Project / Custom Finish Notes:* ${notes}\n`;
    }

    msg += `\nPlease provide formal FOB Semarang/Surabaya pricing, lead times, and packaging CBM estimate.`;
    return encodeURIComponent(msg);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = generateWhatsAppMessage();
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let body = `TRADE RFQ SPECIFICATION - BUMI HOME STUDIO\n\n`;
    body += `Contact: ${buyerName}\n`;
    body += `Company / Studio: ${companyName}\n`;
    body += `Email: ${email}\n`;
    body += `Destination: ${country}\n`;
    body += `Role: ${buyerType}\n`;
    body += `Logistics: ${shippingMode}\n\n`;
    body += `REQUESTED SPECIFICATION LIST:\n`;
    items.forEach((item, idx) => {
      body += `[${idx + 1}] ${item.product.name} (${item.product.dimensions}) - Qty: ${item.quantity} | Material: ${item.product.material}\n`;
    });
    if (notes) body += `\nCustom Notes: ${notes}\n`;

    const subject = encodeURIComponent(`Trade RFQ: ${companyName || buyerName || 'Catalog Specification'} (${totalPieces} pcs)`);
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-studio-charcoal/70 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-xl bg-[#FAF7F2] border-l border-stone-300 shadow-2xl flex flex-col justify-between">
          
          {/* Architectural Header */}
          <div className="p-6 sm:p-8 border-b border-stone-200 flex items-center justify-between bg-[#FAF7F2]">
            <div>
              <span className="text-[10px] tracking-[0.28em] uppercase font-mono text-terracotta">
                TRADE SPECIFICATION DESK
              </span>
              <h2 className="font-editorial-serif text-2xl sm:text-3xl text-studio-charcoal font-normal mt-0.5">
                Trade RFQ Deck
              </h2>
            </div>
            <div className="flex items-center space-x-3">
              {items.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="text-[10px] uppercase font-mono tracking-wider text-stone-400 hover:text-terracotta transition-colors"
                >
                  Clear Deck
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 text-studio-charcoal hover:text-terracotta transition-colors border border-stone-300"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
            
            {/* Empty State */}
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-400 block">
                  ARCHIVE EMPTY
                </span>
                <h3 className="font-editorial-serif text-2xl text-studio-charcoal">No items in your specification deck</h3>
                <p className="text-xs text-studio-muted max-w-xs mx-auto leading-relaxed">
                  Browse our permanent collections or curated living spaces and select “+ Add to RFQ” to compile an export quote.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-3 bg-studio-charcoal text-[#FAF7F2] text-[10px] uppercase tracking-[0.2em] hover:bg-terracotta transition-colors"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-stone-400 border-b border-stone-200 pb-2">
                  <span>Selected Pieces ({items.length} Designs &bull; {totalPieces} Units)</span>
                  <span className="text-terracotta">FOB Semarang / Surabaya</span>
                </div>

                <div className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="p-4 bg-white border border-stone-200/90 flex items-center justify-between gap-4 transition-colors hover:border-stone-400"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 object-contain p-1 bg-[#F3EFEA] border border-stone-200 shrink-0"
                      />

                      <div className="flex-1 min-w-0 space-y-0.5">
                        <h4 className="font-editorial-serif text-lg text-studio-charcoal truncate font-normal">
                          {product.name}
                        </h4>
                        <p className="text-[10px] font-mono text-terracotta">{product.dimensions}</p>
                        <p className="text-[10px] text-stone-400 truncate">{product.material}</p>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center space-x-1.5 bg-[#FAF7F2] px-2 py-1 border border-stone-300 shrink-0">
                        <button
                          onClick={() => onUpdateQuantity(product.id, Math.max(1, quantity - 1))}
                          className="p-1 hover:text-terracotta text-studio-dark"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-medium w-6 text-center">{quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                          className="p-1 hover:text-terracotta text-studio-dark"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="p-1.5 text-stone-400 hover:text-terracotta transition-colors shrink-0"
                        title="Remove piece"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Buyer Details Form */}
            {items.length > 0 && (
              <form className="pt-6 border-t border-stone-200 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-200/60">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-studio-charcoal font-semibold">
                    PROJECT & SHIPPING DOSSIER
                  </span>
                  <span className="text-[9px] font-mono text-terracotta uppercase">CONFIDENTIAL</span>
                </div>

                <div className="grid grid-cols-2 gap-3 font-sans text-xs">
                  <div>
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">Lead Contact Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Elena Rostova"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">Architecture / Design Studio</label>
                    <input
                      type="text"
                      placeholder="e.g. Studio Form & Space"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 font-sans text-xs">
                  <div>
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">Corporate Email</label>
                    <input
                      type="email"
                      placeholder="contact@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">Destination Country / Port</label>
                    <input
                      type="text"
                      placeholder="e.g. USA (Long Beach) or France"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 font-sans text-xs">
                  <div>
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">Sector</label>
                    <select
                      value={buyerType}
                      onChange={(e) => setBuyerType(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                    >
                      <option>Interior Designer / Architect</option>
                      <option>Hospitality & Resort Developer</option>
                      <option>High-End Furniture Retailer</option>
                      <option>Bespoke Private Residence</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">Freight Target</label>
                    <select
                      value={shippingMode}
                      onChange={(e) => setShippingMode(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                    >
                      <option>FCL Container (20ft / 40ft HC)</option>
                      <option>LCL Consolidated Cargo</option>
                      <option>Air Freight Prototype Sample</option>
                      <option>Need Freight Advice from Java Desk</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">
                    Custom Finish or Dimensional Adjustments
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Provide custom stain details, wood finish preferences, or project timeline..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-dark focus:outline-none focus:border-terracotta"
                  />
                </div>
              </form>
            )}

          </div>

          {/* Action CTAs */}
          {items.length > 0 && (
            <div className="p-6 sm:p-8 border-t border-stone-200 bg-[#FAF7F2] space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="flex-1 py-3.5 px-4 bg-studio-charcoal hover:bg-terracotta text-[#FAF7F2] text-[11px] uppercase tracking-[0.2em] font-mono flex items-center justify-center space-x-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Transmit via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="flex-1 py-3.5 px-4 bg-white border border-stone-300 hover:border-terracotta text-studio-charcoal hover:text-terracotta text-[11px] uppercase tracking-[0.2em] font-mono flex items-center justify-center space-x-2 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-terracotta" />
                  <span>Transmit via Email</span>
                </button>
              </div>

              <p className="text-[9px] text-center font-mono uppercase tracking-wider text-stone-400">
                Java Export Desk response turnaround: &lt; 24 hours with FOB pricing & lead time
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
