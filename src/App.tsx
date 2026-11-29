import React, { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowroomTeaser } from './components/ShowroomTeaser';
import { VirtualShowroom } from './components/VirtualShowroom';
import { Philosophy } from './components/Philosophy';
import { CatalogSection } from './components/CatalogSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProductModal } from './components/ProductModal';
import { SourcingServices } from './components/SourcingServices';
import { ProjectWorkflow } from './components/ProjectWorkflow';
import { MaterialShowcase } from './components/MaterialShowcase';
import { InquiryDrawer } from './components/InquiryDrawer';
import { Footer } from './components/Footer';
import { Product, InquiryItem } from './types';
import { ArrowUp } from 'lucide-react';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'estimator' | 'showroom'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync URL hash routing (e.g. #/estimator, #/showroom, #showroom, #catalog)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/estimator' || hash === '#estimator') {
        setCurrentPage('estimator');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash === '#/showroom' || hash === '#showroom') {
        setCurrentPage('showroom');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Programmatic Page and Section Navigation
  const handleNavigate = useCallback((page: 'home' | 'estimator' | 'showroom', hash?: string) => {
    setCurrentPage(page);
    if (page === 'estimator') {
      window.location.hash = '#/estimator';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (page === 'showroom') {
      window.location.hash = '#/showroom';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      window.location.hash = hash || '#/';
      if (!hash || hash === '#/' || hash === '#') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }
  }, []);

  // Smooth scroll instance with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Toggle or add item to RFQ inquiry
  const handleToggleInquiry = (product: Product) => {
    setInquiryItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.filter((item) => item.product.id !== product.id);
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setInquiryItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearAll = () => {
    setInquiryItems([]);
  };

  const isInInquiry = (productId: string) => {
    return inquiryItems.some((item) => item.product.id === productId);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-studio-charcoal selection:bg-terracotta selection:text-white flex flex-col justify-between font-sans">
      
      {/* Top Architectural Floating Navbar with Navigation Handler */}
      <Navbar
        inquiryCount={inquiryItems.length}
        onOpenInquiry={() => setIsDrawerOpen(true)}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections: Conditionally Render Estimator, Showroom, OR Home Atelier */}
      <main className="flex-1">
        {currentPage === 'estimator' ? (
          /* Dedicated Standalone Project Estimator Page */
          <ProjectEstimator onBackToHome={() => handleNavigate('home')} />
        ) : currentPage === 'showroom' ? (
          /* Dedicated Standalone 360° Virtual Showroom Page */
          <VirtualShowroom
            onBackToHome={() => handleNavigate('home')}
            onSelectProduct={(product) => setSelectedProduct(product)}
            onToggleInquiry={handleToggleInquiry}
            isInInquiry={isInInquiry}
            onOpenInquiry={() => setIsDrawerOpen(true)}
            inquiryCount={inquiryItems.length}
          />
        ) : (
          /* Main Atelier Landing Flow */
          <>
            <Hero onNavigate={handleNavigate} />
            <ShowroomTeaser onEnterShowroom={() => handleNavigate('showroom')} />
            <Philosophy onSelectProduct={(product) => setSelectedProduct(product)} />
            <CatalogSection
              onSelectProduct={(product) => setSelectedProduct(product)}
              onToggleInquiry={handleToggleInquiry}
              isInInquiry={isInInquiry}
            />
            <SourcingServices />
            <ProjectWorkflow />
            <MaterialShowcase />
          </>
        )}
      </main>

      {/* Footer with Page Navigation */}
      <Footer onNavigate={handleNavigate} />

      {/* Product Spec Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onToggleInquiry={handleToggleInquiry}
        isInInquiry={selectedProduct ? isInInquiry(selectedProduct.id) : false}
      />

      {/* Slide-out Trade RFQ Drawer */}
      <InquiryDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={inquiryItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />

      {/* Floating Action Elements for Quick RFQ Access */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end space-y-3">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 bg-[#FAF7F2]/95 hover:bg-white text-studio-charcoal shadow-md border border-stone-300 hover:border-terracotta transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {inquiryItems.length > 0 && (
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="relative flex items-center space-x-2.5 bg-studio-charcoal hover:bg-terracotta text-[#FAF7F2] px-5 py-3 shadow-xl transition-all duration-300 border border-stone-700 cursor-pointer"
          >
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] font-medium">
              Trade RFQ Deck
            </span>
            <span className="bg-terracotta text-white text-[10px] font-mono font-bold px-2 py-0.5">
              {inquiryItems.length}
            </span>
          </button>
        )}
      </div>

    </div>
  );
};
