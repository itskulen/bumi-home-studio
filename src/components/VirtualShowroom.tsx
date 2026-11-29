import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Maximize2, 
  Minimize2, 
  Sun, 
  Moon, 
  RotateCw, 
  Plus, 
  ArrowUpRight, 
  ArrowLeft,
  Compass, 
  ShoppingBag, 
  X, 
  ChevronLeft, 
  ChevronRight,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { SHOWROOM_WINGS } from '../data/showroom';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { Product, ShowroomWing, ShowroomHotspot } from '../types';

interface VirtualShowroomProps {
  onSelectProduct: (product: Product) => void;
  onToggleInquiry: (product: Product) => void;
  isInInquiry: (productId: string) => boolean;
  onOpenInquiry: () => void;
  inquiryCount: number;
  onBackToHome?: () => void;
}

export const VirtualShowroom: React.FC<VirtualShowroomProps> = ({
  onSelectProduct,
  onToggleInquiry,
  isInInquiry,
  onOpenInquiry,
  inquiryCount,
  onBackToHome
}) => {
  const [activeWingIdx, setActiveWingIdx] = useState(0);
  const [lightingMode, setLightingMode] = useState<'day' | 'night'>('day');
  const [activeHotspot, setActiveHotspot] = useState<ShowroomHotspot | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showMinimap, setShowMinimap] = useState(true);
  const [isAutoOrbit, setIsAutoOrbit] = useState(true);
  const [isVisibleInViewport, setIsVisibleInViewport] = useState(false);

  // Pan and Zoom state
  const [panX, setPanX] = useState(30); // percentage offset horizontally (0 to 100)
  const [panY, setPanY] = useState(50); // percentage offset vertically
  const [zoom, setZoom] = useState(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const autoOrbitTimerRef = useRef<number | null>(null);

  const activeWing: ShowroomWing = SHOWROOM_WINGS[activeWingIdx];

  // Observer to pause animation completely when not scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisibleInViewport(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Optimized auto-orbit animation: throttled to 30fps and only when visible
  useEffect(() => {
    if (!isVisibleInViewport || !isAutoOrbit) return;

    let animId: number;
    let lastTimestamp = performance.now();

    const orbit = (now: number) => {
      if (now - lastTimestamp >= 33) { // ~30 FPS throttle
        lastTimestamp = now;
        if (!isDraggingRef.current) {
          setPanX((prev) => (prev + 0.035) % 100);
        }
      }
      animId = requestAnimationFrame(orbit);
    };

    animId = requestAnimationFrame(orbit);
    return () => cancelAnimationFrame(animId);
  }, [isVisibleInViewport, isAutoOrbit]);

  // Touch and Mouse drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    setIsAutoOrbit(false);

    // Restart auto-orbit after 8 seconds of idle
    if (autoOrbitTimerRef.current) clearTimeout(autoOrbitTimerRef.current);
    autoOrbitTimerRef.current = window.setTimeout(() => {
      setIsAutoOrbit(true);
    }, 8000);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastMousePosRef.current.x;
    const deltaY = e.clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };

    // Update pan with sensitivity
    setPanX((prev) => {
      let next = prev - (deltaX / 14);
      if (next < 0) next += 100;
      if (next > 100) next -= 100;
      return next;
    });

    setPanY((prev) => {
      const next = prev - (deltaY / 25);
      return Math.max(30, Math.min(70, next));
    });
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleOpenProduct = (productId: string) => {
    const found = CATALOG_PRODUCTS.find(p => p.id === productId);
    if (found) {
      onSelectProduct(found);
    }
  };

  const getProductObject = (productId: string): Product | undefined => {
    return CATALOG_PRODUCTS.find(p => p.id === productId);
  };

  return (
    <div id="showroom" className="min-h-screen pt-28 sm:pt-36 pb-24 bg-[#161513] text-[#FAF7F2] relative overflow-hidden">
      
      {/* Background ambient texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#2C2723_1px,transparent_1px)] [background-size:48px_48px] opacity-30 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Top Breadcrumb & Return to Atelier */}
        {onBackToHome && (
          <div className="pb-8 mb-8 border-b border-stone-800 flex items-center justify-between">
            <button
              onClick={onBackToHome}
              className="group inline-flex items-center space-x-2 text-xs font-mono tracking-widest uppercase text-stone-200 hover:text-white transition-colors py-2 px-3.5 bg-stone-900 border border-stone-700 hover:border-terracotta cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-terracotta" />
              <span>Return to Home Atelier</span>
            </button>

            <div className="flex items-center space-x-3 text-[10px] font-mono text-stone-400 uppercase">
              <span className="hidden sm:inline">Bumi Home Studio &bull; Central Java</span>
              <span className="text-stone-600 hidden sm:inline">|</span>
              <span className="text-terracotta font-semibold">Standalone 360° Walkthrough</span>
            </div>
          </div>
        )}

        {/* Section Header: Stately Digital Preview Atelier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-12 border-b border-stone-800">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center space-x-3 text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono">
              <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
              <span>VIRTUAL SHOWROOM &bull; JAVA DIGITAL TWIN</span>
            </div>
            <h2 className="font-editorial-serif text-3xl sm:text-5xl text-white font-normal leading-tight">
              Interactive Atelier Walkthrough
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end space-y-3">
            <p className="text-sm text-stone-300 font-light leading-relaxed">
              Explore our architectural living environments from anywhere in the world. Drag to inspect scale, wood joinery, and lighting atmosphere in 360° space. Select any piece to view archival specifications and compile your export RFQ.
            </p>
            <div className="flex items-center space-x-6 text-[10px] tracking-widest font-mono text-stone-400 uppercase">
              <span>Drag to Pan &bull; Tap (+) to Inspect</span>
              <span className="text-stone-600">|</span>
              <span>Coordinates: 07°59'S 110°36'E</span>
            </div>
          </div>
        </div>

        {/* Wing Switcher Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-stone-800/80 pt-6 pb-4 overflow-x-auto no-scrollbar gap-6">
          <div className="flex items-center space-x-6 sm:space-x-10">
            {SHOWROOM_WINGS.map((wing, idx) => {
              const isActive = activeWingIdx === idx;
              return (
                <button
                  key={wing.id}
                  onClick={() => {
                    setActiveWingIdx(idx);
                    setActiveHotspot(null);
                  }}
                  className={`group pb-2 text-left relative transition-all whitespace-nowrap cursor-pointer ${
                    isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono text-terracotta tracking-widest">
                      {wing.code}
                    </span>
                  </div>
                  <h3 className="font-editorial-serif text-base sm:text-xl text-white mt-0.5">
                    {wing.title}
                  </h3>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-terracotta" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Stats: Current Pieces in this Wing */}
          <div className="hidden md:flex items-center space-x-3 text-[10px] font-mono text-stone-400 uppercase tracking-widest shrink-0">
            <span>{activeWing.hotspots.length} Pieces in View</span>
            <span className="text-stone-700">&bull;</span>
            <span className="text-terracotta">{activeWing.subtitle}</span>
          </div>
        </div>

        {/* Main 360° Panoramic Spatial Canvas Box */}
        <div 
          ref={containerRef}
          className={`relative mt-8 overflow-hidden border border-stone-800 bg-[#0F0E0D] select-none ${
            isFullscreen ? 'fixed inset-0 z-50 w-screen h-screen m-0' : 'aspect-[16/9] sm:aspect-[21/9] min-h-[460px] sm:min-h-[580px]'
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* Panoramic Image with Spatial Wrap & Offset */}
          <div 
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing transition-transform duration-75 ease-out"
            style={{
              backgroundImage: `url(${lightingMode === 'day' ? activeWing.panoramaDay : activeWing.panoramaNight})`,
              backgroundSize: `${220 * zoom}% auto`,
              backgroundPosition: `${panX}% ${panY}%`,
              backgroundRepeat: 'repeat-x'
            }}
          >
            {/* Subtle atmospheric vignette overlay */}
            <div className="absolute inset-0 bg-radial-vignette opacity-40 pointer-events-none" />
          </div>

          {/* Interactive Spatial Hotspot Pins */}
          {activeWing.hotspots.map((hs) => {
            // Calculate screen position relative to panX
            // Hotspot xPercent maps onto the background width
            const relativeX = (hs.xPercent - panX + 150) % 100;
            const relativeY = hs.yPercent;
            const isVisible = relativeX >= 5 && relativeX <= 95;
            const isSelected = activeHotspot?.id === hs.id;
            const matchedProduct = getProductObject(hs.productId);
            const inInquiry = matchedProduct ? isInInquiry(matchedProduct.id) : false;

            if (!isVisible) return null;

            return (
              <div
                key={hs.id}
                style={{ left: `${relativeX}%`, top: `${relativeY}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-100 ease-out pointer-events-auto"
                onPointerDown={(e) => e.stopPropagation()}
              >
                {/* Hotspot Button */}
                <button
                  onClick={() => setActiveHotspot(isSelected ? null : hs)}
                  className={`group relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer ${
                    isSelected 
                      ? 'bg-terracotta text-white scale-125 ring-4 ring-terracotta/40' 
                      : 'bg-[#FAF7F2]/90 hover:bg-white text-studio-charcoal hover:scale-110 border border-stone-400'
                  }`}
                  aria-label={`Inspect ${hs.title}`}
                >
                  <Plus className={`w-4 h-4 transition-transform duration-300 ${isSelected ? 'rotate-45' : 'group-hover:rotate-90'}`} />
                  
                  {/* Subtle Radar Pulse Ring */}
                  {!isSelected && (
                    <span className="absolute inset-0 rounded-full border border-white/60 animate-ping opacity-40 pointer-events-none" />
                  )}
                </button>

                {/* Floating Hotspot Tooltip on Hover */}
                {!isSelected && (
                  <div className="hidden sm:block absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1 bg-studio-charcoal/90 text-white text-[9px] uppercase tracking-wider font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-stone-700">
                    {hs.title}
                  </div>
                )}

                {/* Active Hotspot Archival Drawer Card */}
                {isSelected && (
                  <div 
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-72 sm:w-80 p-5 bg-[#FAF7F2] text-studio-charcoal border border-stone-300 shadow-2xl z-30 animate-fadeIn text-left"
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-start justify-between pb-2 border-b border-stone-200">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                          SHOWROOM IN-SITU SPEC
                        </span>
                        <h4 className="font-editorial-serif text-lg text-studio-charcoal font-normal mt-0.5 leading-snug">
                          {hs.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveHotspot(null)}
                        className="p-1 text-stone-400 hover:text-studio-charcoal"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="py-2.5 flex items-center gap-3 border-b border-stone-200">
                      {matchedProduct && (
                        <div className="w-14 h-14 bg-[#F3EFEA] border border-stone-300 p-1 shrink-0 flex items-center justify-center">
                          <img
                            src={matchedProduct.image}
                            alt={matchedProduct.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 space-y-1 text-xs font-mono">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-stone-500 uppercase">Dims:</span>
                          <span className="font-medium text-studio-charcoal truncate ml-2">{hs.dimensions}</span>
                        </div>
                        <div className="flex justify-between text-[11px]">
                          <span className="text-stone-500 uppercase">Mat:</span>
                          <span className="text-studio-dark truncate ml-2">{hs.material}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-stone-600 font-sans leading-relaxed pt-2 line-clamp-2">
                      {hs.description}
                    </p>

                    {/* Actions Inside Hotspot Card */}
                    <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
                      <button
                        onClick={() => handleOpenProduct(hs.productId)}
                        className="text-[10px] uppercase font-mono tracking-wider text-studio-charcoal hover:text-terracotta flex items-center space-x-1 py-1.5"
                      >
                        <span>Full Specs</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>

                      {matchedProduct && (
                        <button
                          onClick={() => onToggleInquiry(matchedProduct)}
                          className={`text-[10px] font-mono uppercase tracking-widest py-1.5 px-3 border transition-colors ${
                            inInquiry
                              ? 'bg-terracotta text-white border-terracotta'
                              : 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal hover:bg-terracotta hover:border-terracotta'
                          }`}
                        >
                          {inInquiry ? '[ In RFQ ]' : '+ Add to RFQ'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Top Floating Controls Bar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
            {/* Left: Active Wing & Atmosphere Status */}
            <div className="p-2 sm:px-3 sm:py-2 bg-black/60 backdrop-blur-md border border-stone-700/80 text-[10px] font-mono tracking-widest uppercase text-stone-300 pointer-events-auto flex items-center space-x-3">
              <Compass className="w-3.5 h-3.5 text-terracotta" />
              <span>{activeWing.title}</span>
              <span className="text-stone-600">|</span>
              <span className="text-terracotta">{lightingMode === 'day' ? '10:00 AM DAYLIGHT' : '07:30 PM TWILIGHT'}</span>
            </div>

            {/* Right: Camera Tools & Toggles */}
            <div className="flex items-center space-x-2 pointer-events-auto">
              
              {/* Day / Night Lighting Switcher */}
              <button
                onClick={() => setLightingMode(prev => prev === 'day' ? 'night' : 'day')}
                className="p-2.5 bg-black/60 hover:bg-black/90 backdrop-blur-md border border-stone-700 text-stone-300 hover:text-terracotta transition-colors"
                title={lightingMode === 'day' ? 'Switch to Warm Twilight' : 'Switch to Natural Daylight'}
                aria-label="Toggle lighting mode"
              >
                {lightingMode === 'day' ? <Moon className="w-4 h-4 text-terracotta" /> : <Sun className="w-4 h-4 text-amber-300" />}
              </button>

              {/* Auto Orbit Toggle */}
              <button
                onClick={() => setIsAutoOrbit(!isAutoOrbit)}
                className={`p-2.5 bg-black/60 hover:bg-black/90 backdrop-blur-md border transition-colors ${
                  isAutoOrbit ? 'border-terracotta text-terracotta' : 'border-stone-700 text-stone-400'
                }`}
                title={isAutoOrbit ? 'Pause Auto Orbit' : 'Resume Auto Orbit'}
                aria-label="Toggle auto orbit"
              >
                <RotateCw className={`w-4 h-4 ${isAutoOrbit ? 'animate-spin' : ''}`} style={{ animationDuration: '10s' }} />
              </button>

              {/* Zoom Controls */}
              <div className="hidden sm:flex items-center bg-black/60 backdrop-blur-md border border-stone-700">
                <button
                  onClick={() => setZoom(prev => Math.min(1.4, prev + 0.1))}
                  className="p-2 text-stone-300 hover:text-white"
                  title="Zoom In"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom(prev => Math.max(0.9, prev - 0.1))}
                  className="p-2 text-stone-300 hover:text-white border-l border-stone-700"
                  title="Zoom Out"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
              </div>

              {/* Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className="p-2.5 bg-black/60 hover:bg-black/90 backdrop-blur-md border border-stone-700 text-stone-300 hover:text-white transition-colors"
                title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                aria-label="Toggle fullscreen"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Bottom Floating Minimap & Navigation Radar */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none z-20">
            
            {/* Left Hint Guide */}
            <div className="p-2.5 bg-black/60 backdrop-blur-md border border-stone-700/80 text-[10px] font-mono tracking-widest text-stone-400 uppercase pointer-events-auto hidden sm:block">
              <span>Drag canvas horizontally to orbit &bull; Click (+) to inspect furniture</span>
            </div>

            {/* Right: Architectural Floor Plan Mini-Map */}
            <div className="pointer-events-auto bg-black/80 backdrop-blur-md border border-stone-700 p-3 flex flex-col items-end space-y-2">
              <div className="flex items-center justify-between w-full text-[9px] font-mono uppercase tracking-widest text-stone-400 pb-1.5 border-b border-stone-800">
                <span>ATELIER FLOOR PLAN</span>
                <span className="text-terracotta">{activeWing.code}</span>
              </div>

              {/* Floor Plan Graphic Schema with Interactive Nodes */}
              <div className="relative w-36 h-24 border border-stone-800 bg-[#141311] overflow-hidden">
                {/* Architectural blueprint grid lines */}
                <div className="absolute inset-0 bg-[radial-gradient(#3B3830_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />

                {/* Living Lounge Node */}
                <button
                  onClick={() => setActiveWingIdx(0)}
                  style={{ left: '28%', top: '40%' }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                    activeWingIdx === 0 ? 'bg-terracotta text-white scale-125' : 'bg-stone-700 text-stone-300 hover:bg-stone-500'
                  }`}
                  title="Wing 01: Living Lounge"
                >
                  <span className="text-[8px] font-mono">1</span>
                </button>

                {/* Dining Pavilion Node */}
                <button
                  onClick={() => setActiveWingIdx(1)}
                  style={{ left: '72%', top: '35%' }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                    activeWingIdx === 1 ? 'bg-terracotta text-white scale-125' : 'bg-stone-700 text-stone-300 hover:bg-stone-500'
                  }`}
                  title="Wing 02: Dining Pavilion"
                >
                  <span className="text-[8px] font-mono">2</span>
                </button>

                {/* Gallery Node */}
                <button
                  onClick={() => setActiveWingIdx(2)}
                  style={{ left: '50%', top: '78%' }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                    activeWingIdx === 2 ? 'bg-terracotta text-white scale-125' : 'bg-stone-700 text-stone-300 hover:bg-stone-500'
                  }`}
                  title="Wing 03: Terracotta Gallery"
                >
                  <span className="text-[8px] font-mono">3</span>
                </button>

                {/* Vision Cone / Radar Indicator showing current Pan Angle */}
                <div
                  style={{
                    left: `${activeWing.mapCoords.x}%`,
                    top: `${activeWing.mapCoords.y}%`,
                    transform: `translate(-50%, -50%) rotate(${panX * 3.6}deg)`
                  }}
                  className="absolute pointer-events-none transition-transform duration-75 ease-out"
                >
                  <div className="w-10 h-10 -ml-5 -mt-5 bg-gradient-to-t from-terracotta/40 to-transparent clip-triangle" />
                </div>
              </div>

              {/* Quick Trigger for Trade RFQ */}
              <button
                onClick={onOpenInquiry}
                className="w-full text-center py-1.5 bg-terracotta hover:bg-terracotta-dark text-white text-[9px] uppercase font-mono tracking-widest transition-colors flex items-center justify-center space-x-1.5"
              >
                <ShoppingBag className="w-3 h-3" />
                <span>Trade RFQ [{inquiryCount}]</span>
              </button>
            </div>

          </div>
        </div>

        {/* Bottom Architectural Dossier & Note on Bespoke Fit-outs */}
        <div className="mt-8 pt-8 border-t border-stone-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px] font-mono text-stone-400 uppercase">
          <div>
            <span className="text-terracotta block mb-1">PROVENANCE & GUILDS</span>
            <p className="font-sans text-stone-300 normal-case leading-relaxed">
              Every item featured in this virtual space is handcrafted in Gunungkidul & Central Java from SVLK-certified legal plantation timber and regional clays.
            </p>
          </div>

          <div>
            <span className="text-terracotta block mb-1">BESPOKE ARCHITECTURAL CAD</span>
            <p className="font-sans text-stone-300 normal-case leading-relaxed">
              We provide 3D models (.obj / .dwg), custom dimensions, and wood finish samples for interior designers and hospitality procurement tenders.
            </p>
          </div>

          <div>
            <span className="text-terracotta block mb-1">EXPORT LOGISTICS & CONTAINER DECK</span>
            <p className="font-sans text-stone-300 normal-case leading-relaxed">
              Direct ocean freight consolidated through Port of Semarang (IDSRG) and Tanjung Priok (IDTPP) with full phytosanitary clearance.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
