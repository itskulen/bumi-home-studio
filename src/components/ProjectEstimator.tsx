import React, { useState, useMemo, useCallback } from 'react';
import { 
  Calculator, 
  Ruler, 
  Layers, 
  Sparkles, 
  Upload, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowLeft,
  MessageCircle, 
  Mail, 
  Ship, 
  Clock, 
  FileText, 
  Info, 
  X,
  Building2,
  RefreshCw,
  Plus,
  Minus
} from 'lucide-react';
import { 
  ESTIMATOR_CATEGORIES, 
  ESTIMATOR_MATERIALS, 
  ESTIMATOR_ACCENTS, 
  ESTIMATOR_FINISHES, 
  ESTIMATOR_QUANTITY_TIERS,
  calculateProjectEstimate,
  CategoryOption,
  MaterialOption,
  AccentOption,
  FinishOption,
  QuantityTier
} from '../data/estimator';
import { COMPANY_INFO } from '../data/company';

interface ProjectEstimatorProps {
  onBackToHome?: () => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onBackToHome }) => {
  // Selected State
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('chair');
  const [dimensions, setDimensions] = useState<{ w: number; d: number; h: number }>({
    w: 56,
    d: 52,
    h: 80
  });
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('teak');
  const [selectedGrade, setSelectedGrade] = useState<'grade-a' | 'grade-b' | 'grade-c'>('grade-a');
  const [selectedAccentId, setSelectedAccentId] = useState<string>('cane-octagonal');
  const [selectedFinishId, setSelectedFinishId] = useState<string>('natural-oil');
  const [selectedTierId, setSelectedTierId] = useState<string>('commercial');
  const [quantity, setQuantity] = useState<number>(20);

  // Client Details & Attachments
  const [clientName, setClientName] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCountry, setClientCountry] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  // Lookup objects
  const category = useMemo(() => 
    ESTIMATOR_CATEGORIES.find(c => c.id === selectedCategoryId) || ESTIMATOR_CATEGORIES[0], 
    [selectedCategoryId]
  );

  const material = useMemo(() => 
    ESTIMATOR_MATERIALS.find(m => m.id === selectedMaterialId) || ESTIMATOR_MATERIALS[0], 
    [selectedMaterialId]
  );

  const accent = useMemo(() => 
    ESTIMATOR_ACCENTS.find(a => a.id === selectedAccentId) || ESTIMATOR_ACCENTS[0], 
    [selectedAccentId]
  );

  const finish = useMemo(() => 
    ESTIMATOR_FINISHES.find(f => f.id === selectedFinishId) || ESTIMATOR_FINISHES[0], 
    [selectedFinishId]
  );

  const quantityTier = useMemo(() => 
    ESTIMATOR_QUANTITY_TIERS.find(t => t.id === selectedTierId) || ESTIMATOR_QUANTITY_TIERS[2], 
    [selectedTierId]
  );

  // Quick dimension stepper
  const adjustDim = useCallback((key: 'w' | 'd' | 'h', delta: number) => {
    setDimensions(prev => ({
      ...prev,
      [key]: Math.max(10, Math.min(450, prev[key] + delta))
    }));
  }, []);

  // Update dimensions when category changes
  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    const targetCat = ESTIMATOR_CATEGORIES.find(c => c.id === catId);
    if (targetCat) {
      setDimensions(targetCat.defaultDims);
    }
  };

  // Handle tier selection and auto-adjust min quantity
  const handleTierChange = (tierId: string) => {
    setSelectedTierId(tierId);
    const targetTier = ESTIMATOR_QUANTITY_TIERS.find(t => t.id === tierId);
    if (targetTier && quantity < targetTier.minQty) {
      setQuantity(targetTier.minQty);
    }
  };

  // Quick exact quantity presets
  const handleExactQuantity = (qty: number) => {
    setQuantity(qty);
    if (qty >= 50) setSelectedTierId('wholesale');
    else if (qty >= 20) setSelectedTierId('commercial');
    else if (qty >= 5) setSelectedTierId('boutique');
    else setSelectedTierId('sample');
  };

  // Handle local image file upload preview
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setUploadedImagePreview(uploadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeUploadedImage = () => {
    setUploadedImagePreview(null);
    setUploadedFileName('');
  };

  // Calculate live estimate with useMemo for fast instant recalculation
  const estimateResult = useMemo(() => {
    return calculateProjectEstimate({
      category,
      material,
      grade: selectedGrade,
      dimensions,
      accent,
      finish,
      quantityTier,
      quantity
    });
  }, [category, material, selectedGrade, dimensions, accent, finish, quantityTier, quantity]);

  // Format WhatsApp Transmission
  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    let msg = `*CUSTOM PROJECT ESTIMATION BRIEF - BUMI HOME STUDIO*\n`;
    msg += `==============================================\n`;
    if (clientName) msg += `*Contact:* ${clientName}\n`;
    if (clientCompany) msg += `*Firm/Studio:* ${clientCompany}\n`;
    if (clientEmail) msg += `*Email:* ${clientEmail}\n`;
    if (clientCountry) msg += `*Destination:* ${clientCountry}\n\n`;

    msg += `*PROJECT SPECIFICATION:*\n`;
    msg += `• Category: ${category.label}\n`;
    msg += `• Target Dimensions: ${dimensions.w} W x ${dimensions.d} D x ${dimensions.h} H cm\n`;
    msg += `• Substrate: ${material.name} [${selectedGrade.toUpperCase()}]\n`;
    msg += `• Accent / Weave: ${accent.label}\n`;
    msg += `• Protective Treatment: ${finish.label}\n`;
    msg += `• Project Batch Size: ${quantity} units (${quantityTier.label})\n\n`;

    msg += `*ESTIMATED BUDGETARY BRACKET (FOB Java):*\n`;
    msg += `• Unit Range: $${estimateResult.unitPriceMin} - $${estimateResult.unitPriceMax} USD / pc\n`;
    msg += `• Total Batch Estimate: $${estimateResult.totalPriceMin.toLocaleString()} - $${estimateResult.totalPriceMax.toLocaleString()} USD\n`;
    msg += `• Cargo Volume Estimate: ~${estimateResult.totalCbm} CBM\n`;
    msg += `• Production Schedule: ${estimateResult.leadTime}\n\n`;

    if (referenceUrl) msg += `• Moodboard / Cloud Link: ${referenceUrl}\n`;
    if (uploadedFileName) msg += `• Attached Drawing: ${uploadedFileName} (Will transmit in chat)\n`;
    if (customNotes) msg += `• Custom Notes: ${customNotes}\n\n`;

    msg += `Please confirm feasibility, workshop schedule, and technical shop-drawing requirements.`;
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Format Email Transmission
  const handleEmailSend = (e: React.FormEvent) => {
    e.preventDefault();
    let body = `CUSTOM PROJECT ESTIMATION BRIEF - BUMI HOME STUDIO\n\n`;
    body += `Lead Contact: ${clientName}\n`;
    body += `Architecture / Design Studio: ${clientCompany}\n`;
    body += `Corporate Email: ${clientEmail}\n`;
    body += `Destination Country: ${clientCountry}\n\n`;

    body += `SPECIFICATIONS CALCULATED:\n`;
    body += `- Category: ${category.label}\n`;
    body += `- Dimensions: ${dimensions.w} cm (W) x ${dimensions.d} cm (D) x ${dimensions.h} cm (H)\n`;
    body += `- Primary Substrate: ${material.name} (${selectedGrade.toUpperCase()})\n`;
    body += `- Craft Accent: ${accent.label}\n`;
    body += `- Finish / Patina: ${finish.label}\n`;
    body += `- Quantity: ${quantity} units\n\n`;

    body += `ESTIMATED BUDGETARY BRACKET:\n`;
    body += `- Indicative Unit Range: $${estimateResult.unitPriceMin} - $${estimateResult.unitPriceMax} USD (FOB Java Port)\n`;
    body += `- Total Production Estimate: $${estimateResult.totalPriceMin.toLocaleString()} - $${estimateResult.totalPriceMax.toLocaleString()} USD\n`;
    body += `- Estimated Cargo Volume: ${estimateResult.totalCbm} CBM\n`;
    body += `- Estimated Lead Time: ${estimateResult.leadTime}\n\n`;

    if (referenceUrl) body += `Cloud / Drive Moodboard Link: ${referenceUrl}\n`;
    if (uploadedFileName) body += `Reference Drawing Attached: ${uploadedFileName}\n`;
    if (customNotes) body += `Custom Project Notes: ${customNotes}\n\n`;

    const subject = encodeURIComponent(`Bespoke Project Estimation: ${clientCompany || clientName || category.label} (${quantity} units)`);
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div id="estimator" className="min-h-screen pt-28 sm:pt-36 pb-24 bg-[#F6F3ED] text-studio-charcoal relative">
      
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#D5C4B4_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Top Breadcrumbs & Return to Atelier */}
        {onBackToHome && (
          <div className="pb-8 mb-8 border-b border-stone-200 flex items-center justify-between">
            <button
              onClick={onBackToHome}
              className="group inline-flex items-center space-x-2 text-xs font-mono tracking-widest uppercase text-studio-charcoal hover:text-terracotta transition-colors py-2 px-3.5 bg-white border border-stone-300 hover:border-terracotta cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Return to Home Atelier</span>
            </button>

            <div className="flex items-center space-x-3 text-[10px] font-mono text-stone-400 uppercase">
              <span className="hidden sm:inline">Bumi Home Studio &bull; Yogyakarta</span>
              <span className="text-stone-300 hidden sm:inline">|</span>
              <span className="text-terracotta font-semibold">Standalone Engineering Desk</span>
            </div>
          </div>
        )}

        {/* Section Header: Architectural Engineering Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-14 border-b border-stone-200">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-mono block">
              B2B CUSTOM MANUFACTURING &bull; ESTIMATION ENGINE
            </span>
            <h1 className="font-editorial-serif text-3xl sm:text-5xl text-studio-charcoal font-normal leading-tight">
              Project Cost Estimator
            </h1>
            <p className="text-xs text-studio-muted uppercase tracking-[0.2em] font-sans">
              Instant indicative budgeting for bespoke contract fit-outs
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end space-y-4">
            <p className="text-sm sm:text-base text-studio-dark/80 font-light leading-relaxed max-w-2xl">
              Input your custom dimensions, timber substrate, craftsmanship grade, and batch volume to generate immediate budgetary estimates based on verified Central Java workshop benchmarks. Transmit your dossier directly to our workshop engineering desk for formal technical shop-drawings.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-[10px] tracking-widest font-mono text-stone-500 uppercase">
              <span>SVLK Certified Kiln Timber</span>
              <span className="text-stone-300">|</span>
              <span>Direct Export FOB Semarang &bull; Surabaya</span>
              <span className="text-stone-300">|</span>
              <span>MOQ: 1 Pc Prototype or Volume Container</span>
            </div>
          </div>
        </div>

        {/* Main Two-Column Layout: Form Inputs (Left) vs Real-Time Dossier (Right) */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* LEFT COLUMN: Interactive Specification Inputs */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Step 1: Category Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  01 // PRODUCT TYPOLOGY
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">Single Selection</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ESTIMATOR_CATEGORIES.map((cat) => {
                  const isSelected = selectedCategoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal shadow-sm'
                          : 'bg-[#FAF7F2] hover:bg-white text-studio-charcoal border-stone-300'
                      }`}
                    >
                      <p className="font-editorial-serif text-sm sm:text-base font-normal leading-snug">
                        {cat.label}
                      </p>
                      <p className={`text-[9px] mt-1 line-clamp-1 font-sans ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                        {cat.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Dimensions (W x D x H in cm) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  02 // DIMENSIONS (W &times; D &times; H in Centimeters)
                </span>
                <button
                  type="button"
                  onClick={() => setDimensions(category.defaultDims)}
                  className="text-[10px] font-mono text-stone-400 hover:text-terracotta uppercase flex items-center space-x-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Default</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Width */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">
                      Width
                    </label>
                    <div className="flex items-center space-x-1">
                      <button 
                        type="button" 
                        onClick={() => adjustDim('w', -5)} 
                        className="px-1.5 py-0.2 text-[9px] font-mono bg-white border border-stone-300 hover:border-terracotta cursor-pointer"
                      >
                        -5
                      </button>
                      <button 
                        type="button" 
                        onClick={() => adjustDim('w', 5)} 
                        className="px-1.5 py-0.2 text-[9px] font-mono bg-white border border-stone-300 hover:border-terracotta cursor-pointer"
                      >
                        +5
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min={10}
                      max={450}
                      value={dimensions.w}
                      onChange={(e) => setDimensions({ ...dimensions, w: Math.max(10, parseInt(e.target.value) || 10) })}
                      className="w-full px-3 py-2.5 bg-white border border-stone-300 text-xs font-mono text-studio-charcoal focus:outline-none focus:border-terracotta"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-stone-400">CM</span>
                  </div>
                </div>

                {/* Depth */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">
                      Depth
                    </label>
                    <div className="flex items-center space-x-1">
                      <button 
                        type="button" 
                        onClick={() => adjustDim('d', -5)} 
                        className="px-1.5 py-0.2 text-[9px] font-mono bg-white border border-stone-300 hover:border-terracotta cursor-pointer"
                      >
                        -5
                      </button>
                      <button 
                        type="button" 
                        onClick={() => adjustDim('d', 5)} 
                        className="px-1.5 py-0.2 text-[9px] font-mono bg-white border border-stone-300 hover:border-terracotta cursor-pointer"
                      >
                        +5
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min={10}
                      max={450}
                      value={dimensions.d}
                      onChange={(e) => setDimensions({ ...dimensions, d: Math.max(10, parseInt(e.target.value) || 10) })}
                      className="w-full px-3 py-2.5 bg-white border border-stone-300 text-xs font-mono text-studio-charcoal focus:outline-none focus:border-terracotta"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-stone-400">CM</span>
                  </div>
                </div>

                {/* Height */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">
                      Height
                    </label>
                    <div className="flex items-center space-x-1">
                      <button 
                        type="button" 
                        onClick={() => adjustDim('h', -5)} 
                        className="px-1.5 py-0.2 text-[9px] font-mono bg-white border border-stone-300 hover:border-terracotta cursor-pointer"
                      >
                        -5
                      </button>
                      <button 
                        type="button" 
                        onClick={() => adjustDim('h', 5)} 
                        className="px-1.5 py-0.2 text-[9px] font-mono bg-white border border-stone-300 hover:border-terracotta cursor-pointer"
                      >
                        +5
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min={10}
                      max={450}
                      value={dimensions.h}
                      onChange={(e) => setDimensions({ ...dimensions, h: Math.max(10, parseInt(e.target.value) || 10) })}
                      className="w-full px-3 py-2.5 bg-white border border-stone-300 text-xs font-mono text-studio-charcoal focus:outline-none focus:border-terracotta"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-stone-400">CM</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-stone-500 pt-1">
                <span>Calculated Unit Bounding Volume:</span>
                <span className="text-terracotta font-semibold">
                  {((dimensions.w * dimensions.d * dimensions.h) / 1000000).toFixed(3)} CBM
                </span>
              </div>
            </div>

            {/* Step 3: Material & Grade Selection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  03 // SUBSTRATE & MATERIAL GRADE
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">Ethical Indonesian Origin</span>
              </div>

              {/* Material Family Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ESTIMATOR_MATERIALS.map((mat) => {
                  const isSelected = selectedMaterialId === mat.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setSelectedMaterialId(mat.id)}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal shadow-sm'
                          : 'bg-[#FAF7F2] hover:bg-white text-studio-charcoal border-stone-300'
                      }`}
                    >
                      <p className="font-editorial-serif text-base font-normal">{mat.name}</p>
                      <p className={`text-[10px] mt-0.5 line-clamp-1 font-sans ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                        {mat.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Grade Selector (Grade A, B, C) */}
              <div className="p-4 bg-white border border-stone-300 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block">
                  Select {material.name} Specification Grade:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {material.grades.map((g) => {
                    const isSelected = selectedGrade === g.grade;
                    return (
                      <button
                        key={g.grade}
                        type="button"
                        onClick={() => setSelectedGrade(g.grade)}
                        className={`p-3 text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#F6F3ED] border-terracotta ring-1 ring-terracotta'
                            : 'bg-white hover:bg-stone-50 border-stone-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-terracotta">
                            {g.grade.replace('-', ' ')}
                          </span>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-terracotta" />}
                        </div>
                        <p className="font-editorial-serif text-sm text-studio-charcoal mt-1 font-medium">
                          {g.label.split('(')[1]?.replace(')', '') || g.label}
                        </p>
                        <p className="text-[10px] text-stone-500 font-sans mt-1 leading-snug line-clamp-2">
                          {g.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Craftsmanship Accents & Weaves */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  04 // CRAFTSMANSHIP ACCENTS & WEAVES (OPTIONAL)
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">Hand-Woven / Hardware</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ESTIMATOR_ACCENTS.map((acc) => {
                  const isSelected = selectedAccentId === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setSelectedAccentId(acc.id)}
                      className={`p-2.5 text-left border text-xs font-mono transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal'
                          : 'bg-[#FAF7F2] hover:bg-white text-studio-charcoal border-stone-300'
                      }`}
                    >
                      <p className="truncate font-sans font-medium">{acc.label}</p>
                      <p className={`text-[10px] mt-1 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                        {acc.priceAddonMin > 0 ? `+$${acc.priceAddonMin} - $${acc.priceAddonMax}` : 'Included'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Protective Treatment & Finish */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  05 // FINISH & SURFACE PATINA
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">Non-Toxic Formulations</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ESTIMATOR_FINISHES.map((fin) => {
                  const isSelected = selectedFinishId === fin.id;
                  return (
                    <button
                      key={fin.id}
                      type="button"
                      onClick={() => setSelectedFinishId(fin.id)}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal'
                          : 'bg-[#FAF7F2] hover:bg-white text-studio-charcoal border-stone-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-editorial-serif text-sm font-medium">{fin.label}</p>
                        <span className={`text-[9px] font-mono ${isSelected ? 'text-terracotta' : 'text-stone-500'}`}>
                          {fin.priceAddonMin > 0 ? `+$${fin.priceAddonMin}` : 'Base'}
                        </span>
                      </div>
                      <p className={`text-[10px] font-sans mt-0.5 line-clamp-1 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                        {fin.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 6: Project Volume & Quantity Tier */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  06 // QUANTITY & PRODUCTION SCALE
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">Volume Discounts Apply</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ESTIMATOR_QUANTITY_TIERS.map((tier) => {
                  const isSelected = selectedTierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => handleTierChange(tier.id)}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-studio-charcoal text-[#FAF7F2] border-studio-charcoal'
                          : 'bg-[#FAF7F2] hover:bg-white text-studio-charcoal border-stone-300'
                      }`}
                    >
                      <p className="text-[10px] font-mono uppercase tracking-wider text-terracotta font-semibold">
                        {tier.rangeText}
                      </p>
                      <p className="font-editorial-serif text-sm mt-0.5 leading-snug">{tier.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* Exact Quantity Slider / Stepper with Quick Preset Chips */}
              <div className="p-4 bg-white border border-stone-300 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-studio-charcoal font-medium block">
                      Specified Production Units:
                    </span>
                    <span className="text-[10px] text-stone-500 font-sans">
                      Selected tier: {quantityTier.label} ({quantityTier.rangeText})
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min={1}
                      max={250}
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      className="w-36 sm:w-48 accent-terracotta cursor-pointer"
                    />
                    <div className="flex items-center border border-stone-300 bg-[#F6F3ED] px-3 py-1.5 font-mono text-sm font-bold text-studio-charcoal min-w-[70px] justify-center">
                      {quantity} pcs
                    </div>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="pt-2 border-t border-stone-200 flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-stone-400">Quick Presets:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[1, 5, 12, 24, 50, 100].map(qty => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => handleExactQuantity(qty)}
                        className={`px-2.5 py-0.5 text-[10px] font-mono border transition-colors cursor-pointer ${
                          quantity === qty 
                            ? 'bg-studio-charcoal text-white border-studio-charcoal' 
                            : 'bg-[#FAF7F2] hover:bg-white border-stone-300 text-stone-600'
                        }`}
                      >
                        {qty} pcs
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 7: Reference Drawing Upload & Moodboard Links */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-[10px] font-mono tracking-widest uppercase text-terracotta font-semibold">
                  07 // REFERENCE DRAWINGS, MOODBOARDS & NOTES
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">Client Attachments</span>
              </div>

              {/* File Upload Box */}
              <div className="p-5 bg-white border border-dashed border-stone-300 hover:border-terracotta transition-colors text-center relative group">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                
                {uploadedImagePreview ? (
                  <div className="flex items-center justify-between p-2 bg-[#F6F3ED] border border-stone-300">
                    <div className="flex items-center space-x-3 text-left">
                      <img
                        src={uploadedImagePreview}
                        alt="Preview"
                        className="w-12 h-12 object-cover border border-stone-300"
                      />
                      <div>
                        <p className="text-xs font-mono text-studio-charcoal truncate max-w-[200px] sm:max-w-xs">
                          {uploadedFileName}
                        </p>
                        <span className="text-[10px] text-terracotta font-mono uppercase">Image Loaded for Brief</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeUploadedImage();
                      }}
                      className="p-1.5 text-stone-400 hover:text-terracotta cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 pointer-events-none">
                    <Upload className="w-6 h-6 text-stone-400 mx-auto group-hover:text-terracotta transition-colors" />
                    <p className="text-xs text-studio-charcoal font-medium">
                      Drag & Drop Reference Sketch, CAD elevation, or Render
                    </p>
                    <p className="text-[10px] text-stone-500 font-mono uppercase">
                      Supports JPG, PNG, PDF up to 25MB
                    </p>
                  </div>
                )}
              </div>

              {/* Link Input & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">
                    Cloud Link (Google Drive / Pinterest / Figma)
                  </label>
                  <input
                    type="url"
                    placeholder="https://drive.google.com/..."
                    value={referenceUrl}
                    onChange={(e) => setReferenceUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-charcoal focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block mb-1">
                    Custom Specifications / Deadline Notes
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Needs delivery by Q3 2027, outdoor grade..."
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-300 text-xs text-studio-charcoal focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>
            </div>

          </div>


          {/* RIGHT COLUMN: Real-Time Architectural Production Dossier & Lead Capture */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            
            {/* The Live Estimation Dossier Card */}
            <div className="bg-[#1C1A17] text-[#FAF7F2] p-6 sm:p-8 border border-stone-800 shadow-2xl relative overflow-hidden">
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-terracotta via-stone-500 to-terracotta" />

              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-terracotta">
                  ESTIMATED BUDGETARY DOSSIER
                </span>
                <span className="text-[9px] font-mono text-stone-400 uppercase">FOB JAVA PORT</span>
              </div>

              {/* Major Price Highlight */}
              <div className="py-6 border-b border-stone-800 space-y-2">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block">
                  INDICATIVE UNIT PRODUCTION BRACKET:
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="font-editorial-serif text-3xl sm:text-4xl text-white font-normal">
                    ${estimateResult.unitPriceMin} – ${estimateResult.unitPriceMax}
                  </span>
                  <span className="text-xs font-mono text-stone-400 uppercase">USD / Unit</span>
                </div>
                <p className="text-[10px] font-mono text-stone-400">
                  Total Project Batch ({quantity} units): <span className="text-terracotta font-semibold">${estimateResult.totalPriceMin.toLocaleString()} – ${estimateResult.totalPriceMax.toLocaleString()} USD</span>
                </p>
              </div>

              {/* Technical Cargo & Logistics Breakdown */}
              <div className="py-4 border-b border-stone-800/80 space-y-2.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-stone-400">Cargo Volume (Total):</span>
                  <span className="text-white font-medium">~{estimateResult.totalCbm} CBM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Production & Kiln Lead Time:</span>
                  <span className="text-white">{estimateResult.leadTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">20FT Container Fit:</span>
                  <span className="text-stone-300">~{estimateResult.twentyFtFitEstimate} pcs max</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">40FT High-Cube Fit:</span>
                  <span className="text-stone-300">~{estimateResult.fortyFtFitEstimate} pcs max</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Timber Moisture Standard:</span>
                  <span className="text-terracotta">8% – 12% MC Kiln Monitored</span>
                </div>
              </div>

              {/* Spec Ledger Summary */}
              <div className="py-4 border-b border-stone-800 text-[10px] font-mono text-stone-400 space-y-1">
                <p><span className="text-stone-500">Config:</span> {category.label} &bull; {dimensions.w}x{dimensions.d}x{dimensions.h} cm</p>
                <p><span className="text-stone-500">Substrate:</span> {material.name} [{selectedGrade.toUpperCase()}]</p>
                <p><span className="text-stone-500">Craftsmanship:</span> {accent.label} &bull; {finish.label}</p>
              </div>

              {/* Lead Capture Form to Transmit */}
              <form className="pt-6 space-y-3.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white block">
                  TRANSMIT TO JAVA WORKSHOP DESK
                </span>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-terracotta"
                  />
                  <input
                    type="text"
                    placeholder="Firm / Studio"
                    value={clientCompany}
                    onChange={(e) => setClientCompany(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input
                    type="email"
                    required
                    placeholder="Work Email *"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-terracotta"
                  />
                  <input
                    type="text"
                    placeholder="Destination Country / Port"
                    value={clientCountry}
                    onChange={(e) => setClientCountry(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-terracotta"
                  />
                </div>

                {/* Transmit Buttons */}
                <div className="pt-3 space-y-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="w-full py-3.5 px-4 bg-terracotta hover:bg-terracotta-dark text-white text-[11px] uppercase tracking-[0.2em] font-mono flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Submit & Chat on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEmailSend}
                    className="w-full py-3 px-4 bg-stone-900 hover:bg-stone-800 border border-stone-700 hover:border-stone-500 text-stone-200 text-[11px] uppercase tracking-[0.2em] font-mono flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-terracotta" />
                    <span>Transmit via Official Email</span>
                  </button>
                </div>
              </form>

              {/* Engineering Disclaimer */}
              <div className="mt-5 pt-4 border-t border-stone-800/80 text-[9px] font-mono text-stone-500 leading-normal flex items-start space-x-2">
                <Info className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                <span>
                  Indicative estimate based on standard workshop joinery. Final binding quotation and CAD technical shop drawings confirmed upon review of reference drawings.
                </span>
              </div>
            </div>

            {/* Credibility Box Underneath */}
            <div className="p-4 bg-white border border-stone-300 text-[10px] font-mono text-stone-500 space-y-2">
              <div className="flex items-center space-x-2 text-studio-charcoal font-semibold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-terracotta" />
                <span>Bumi Home Studio Workshop Governance</span>
              </div>
              <p className="font-sans text-xs text-studio-dark/80 leading-relaxed">
                We handle SVLK forestry verification, master sample prototyping, weekly milestone progress video reporting, and consolidated container packing for worldwide ocean freight.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
