export interface CategoryOption {
  id: string;
  label: string;
  description: string;
  defaultDims: { w: number; d: number; h: number };
  cbmFactor: number; // Volume filling ratio
  baseLaborMin: number;
  baseLaborMax: number;
}

export interface MaterialOption {
  id: string;
  name: string;
  type: 'wood' | 'metal' | 'clay' | 'rattan';
  description: string;
  grades: {
    grade: 'grade-a' | 'grade-b' | 'grade-c';
    label: string;
    description: string;
    ratePerCbmMin: number;
    ratePerCbmMax: number;
  }[];
}

export interface AccentOption {
  id: string;
  label: string;
  priceAddonMin: number;
  priceAddonMax: number;
}

export interface FinishOption {
  id: string;
  label: string;
  description: string;
  priceAddonMin: number;
  priceAddonMax: number;
}

export interface QuantityTier {
  id: string;
  label: string;
  rangeText: string;
  minQty: number;
  multiplier: number; // Economics of scale
}

export const ESTIMATOR_CATEGORIES: CategoryOption[] = [
  {
    id: 'chair',
    label: 'Dining & Accent Chair',
    description: 'Ergonomic dining chairs, side chairs, and cafe seating.',
    defaultDims: { w: 56, d: 52, h: 80 },
    cbmFactor: 0.22,
    baseLaborMin: 38,
    baseLaborMax: 55
  },
  {
    id: 'lounge',
    label: 'Low Lounge & Armchair',
    description: 'Deep-seated living chairs, occasional lounge chairs, and club seating.',
    defaultDims: { w: 70, d: 78, h: 72 },
    cbmFactor: 0.28,
    baseLaborMin: 55,
    baseLaborMax: 85
  },
  {
    id: 'table',
    label: 'Dining & Coffee Table',
    description: 'Solid timber dining tables, low cocktail tables, and console desks.',
    defaultDims: { w: 200, d: 90, h: 76 },
    cbmFactor: 0.26,
    baseLaborMin: 75,
    baseLaborMax: 130
  },
  {
    id: 'sofa',
    label: 'Sofa & Daybed',
    description: '1 to 3-seater timber frames, hospitality daybeds, and banquette benches.',
    defaultDims: { w: 180, d: 85, h: 75 },
    cbmFactor: 0.35,
    baseLaborMin: 110,
    baseLaborMax: 175
  },
  {
    id: 'cabinet',
    label: 'Cabinet & Credenza',
    description: 'Storage credenzas, tall wardrobe armoires, buffets, and dressers.',
    defaultDims: { w: 120, d: 45, h: 90 },
    cbmFactor: 0.40,
    baseLaborMin: 95,
    baseLaborMax: 165
  },
  {
    id: 'wall-deco',
    label: 'Wall Decor & Mirrors',
    description: 'Hand-carved panels, woven seagrass fans, and architectural mirror frames.',
    defaultDims: { w: 80, d: 5, h: 120 },
    cbmFactor: 0.16,
    baseLaborMin: 28,
    baseLaborMax: 48
  },
  {
    id: 'terracotta',
    label: 'Terracotta & Ceramic Vessel',
    description: 'Wheel-thrown earthen amphoras, rustic planter urns, and sculpted vessels.',
    defaultDims: { w: 30, d: 30, h: 45 },
    cbmFactor: 0.25,
    baseLaborMin: 22,
    baseLaborMax: 40
  }
];

export const ESTIMATOR_MATERIALS: MaterialOption[] = [
  {
    id: 'teak',
    name: 'Solid Indonesian Teak (Tectona Grandis)',
    type: 'wood',
    description: 'Sustainably harvested legal Indonesian teak, kiln-dried to 8–12% moisture.',
    grades: [
      {
        grade: 'grade-a',
        label: 'Grade A (Prime Heartwood)',
        description: 'Selected from mature heartwood only, uniform honey-amber color, zero sapwood, high natural oil content.',
        ratePerCbmMin: 1350,
        ratePerCbmMax: 1650
      },
      {
        grade: 'grade-b',
        label: 'Grade B (Standard Plantation Teak)',
        description: 'Kiln-dried plantation teak with natural color variations and occasional light streaks. Excellent durability.',
        ratePerCbmMin: 950,
        ratePerCbmMax: 1200
      },
      {
        grade: 'grade-c',
        label: 'Grade C (Rustic / Reclaimed Blend)',
        description: 'Features rustic grain, knots, and vintage character. Budget-conscious organic style.',
        ratePerCbmMin: 720,
        ratePerCbmMax: 900
      }
    ]
  },
  {
    id: 'sungkai',
    name: 'Sungkai / Indonesian Ash Wood',
    type: 'wood',
    description: 'Light-toned hardwood with elegant straight grain, perfect for Japandi and Scandinavian aesthetics.',
    grades: [
      {
        grade: 'grade-a',
        label: 'Grade A (Export Clear)',
        description: 'Uniform light blonde tone, virtually knot-free, kiln-dried.',
        ratePerCbmMin: 750,
        ratePerCbmMax: 950
      },
      {
        grade: 'grade-b',
        label: 'Grade B (Standard Commercial)',
        description: 'Natural mineral lines and blonde-tan tones, durable and cost-effective.',
        ratePerCbmMin: 580,
        ratePerCbmMax: 720
      },
      {
        grade: 'grade-c',
        label: 'Grade C (Rustic Natural)',
        description: 'Varied natural markings suitable for stained or distressed finishes.',
        ratePerCbmMin: 450,
        ratePerCbmMax: 560
      }
    ]
  },
  {
    id: 'metal',
    name: 'Architectural Metal / Forged Iron & Brass',
    type: 'metal',
    description: 'Structural steel tubing, hand-forged wrought iron, and brushed brass details.',
    grades: [
      {
        grade: 'grade-a',
        label: 'Grade A (Solid Brass / Precision Machined)',
        description: 'Heavy gauge solid brass or seamless precision stainless steel with brushed/patinated finish.',
        ratePerCbmMin: 1400,
        ratePerCbmMax: 1800
      },
      {
        grade: 'grade-b',
        label: 'Grade B (Heavy Gauge Forged Iron)',
        description: 'Matte black architectural powder-coated iron framework, welded and ground smooth.',
        ratePerCbmMin: 850,
        ratePerCbmMax: 1100
      },
      {
        grade: 'grade-c',
        label: 'Grade C (Standard Steel Framework)',
        description: 'Standard commercial steel frame with anti-rust primer and matte finish.',
        ratePerCbmMin: 600,
        ratePerCbmMax: 780
      }
    ]
  },
  {
    id: 'terracotta-mat',
    name: 'Volcanic Terracotta & Regional Clay',
    type: 'clay',
    description: 'Gunungkidul earth clay fired in traditional wood kilns with mineral and slip washes.',
    grades: [
      {
        grade: 'grade-a',
        label: 'Grade A (Wood-Fired Heavy Amphora)',
        description: 'Multi-day wood kiln firing with unique volcanic smoke patinas and thick wall durability.',
        ratePerCbmMin: 650,
        ratePerCbmMax: 850
      },
      {
        grade: 'grade-b',
        label: 'Grade B (Standard Stoneware Earthenware)',
        description: 'Wheel-thrown standard earthenware with chalk or iron slip washes.',
        ratePerCbmMin: 480,
        ratePerCbmMax: 620
      },
      {
        grade: 'grade-c',
        label: 'Grade C (Lightweight Terracotta)',
        description: 'Standard terracotta flower urns and decorative tabletop pots.',
        ratePerCbmMin: 350,
        ratePerCbmMax: 450
      }
    ]
  }
];

export const ESTIMATOR_ACCENTS: AccentOption[] = [
  { id: 'none', label: 'None (Pure Base Material)', priceAddonMin: 0, priceAddonMax: 0 },
  { id: 'cane-octagonal', label: 'Natural Octagonal Cane Webbing', priceAddonMin: 16, priceAddonMax: 28 },
  { id: 'rattan-weave', label: 'Hand-Split Rattan Core Weave', priceAddonMin: 22, priceAddonMax: 36 },
  { id: 'seagrass', label: 'Braided Seagrass / Rush Cord', priceAddonMin: 14, priceAddonMax: 24 },
  { id: 'cushion-linen', label: 'Tailored Linen Cushion (High Density Foam)', priceAddonMin: 32, priceAddonMax: 55 },
  { id: 'brass-accents', label: 'Solid Brushed Brass Ferrule / Hardware', priceAddonMin: 25, priceAddonMax: 45 }
];

export const ESTIMATOR_FINISHES: FinishOption[] = [
  {
    id: 'natural-oil',
    label: 'Natural Organic Wax & Teak Oil',
    description: 'Preserves the raw velvet tactile texture of the timber. Low sheen matte.',
    priceAddonMin: 0,
    priceAddonMax: 0
  },
  {
    id: 'matte-pu',
    label: 'Clear Matte Polyurethane (Commercial Indoor)',
    description: 'Scratch-resistant transparent seal for high-traffic hospitality cafes and dining.',
    priceAddonMin: 10,
    priceAddonMax: 18
  },
  {
    id: 'weathered-wash',
    label: 'Weathered Sunbleached / French Country Patina',
    description: 'Subtle white-lime wash or antique weathered gray aged patina.',
    priceAddonMin: 14,
    priceAddonMax: 24
  },
  {
    id: 'charred-black',
    label: 'Ebonized / Charred Mineral Black',
    description: 'Deep scorched mineral stain highlighting natural timber wood grain.',
    priceAddonMin: 12,
    priceAddonMax: 22
  },
  {
    id: 'outdoor-marine',
    label: 'Marine Outdoor Weatherproof Sealant',
    description: 'UV-resistant mold-inhibiting treatment for open-air coastal verandas.',
    priceAddonMin: 20,
    priceAddonMax: 35
  }
];

export const ESTIMATOR_QUANTITY_TIERS: QuantityTier[] = [
  {
    id: 'sample',
    label: 'Master Sample / Prototype',
    rangeText: '1 – 4 pcs',
    minQty: 1,
    multiplier: 1.40 // NRE, prototype mold, custom setup
  },
  {
    id: 'boutique',
    label: 'Boutique Residence / Villa',
    rangeText: '5 – 19 pcs',
    minQty: 5,
    multiplier: 1.15
  },
  {
    id: 'commercial',
    label: 'Hospitality & Commercial',
    rangeText: '20 – 49 pcs',
    minQty: 20,
    multiplier: 1.00 // Benchmark production scale
  },
  {
    id: 'wholesale',
    label: 'FCL Container Wholesale',
    rangeText: '50+ pcs',
    minQty: 50,
    multiplier: 0.85 // Volume batch efficiency
  }
];

export interface CalculationResult {
  unitPriceMin: number;
  unitPriceMax: number;
  totalPriceMin: number;
  totalPriceMax: number;
  unitCbm: number;
  totalCbm: number;
  fobPort: string;
  leadTime: string;
  twentyFtFitEstimate: number;
  fortyFtFitEstimate: number;
}

export function calculateProjectEstimate(params: {
  category: CategoryOption;
  material: MaterialOption;
  grade: 'grade-a' | 'grade-b' | 'grade-c';
  dimensions: { w: number; d: number; h: number };
  accent: AccentOption;
  finish: FinishOption;
  quantityTier: QuantityTier;
  quantity: number;
}): CalculationResult {
  const { category, material, grade, dimensions, accent, finish, quantityTier, quantity } = params;

  // 1. Raw Bounding Box Volume (CBM)
  const boundingCbm = (dimensions.w * dimensions.d * dimensions.h) / 1000000;
  
  // Effective Material Volume used in the piece
  const effectiveCbm = boundingCbm * category.cbmFactor;

  // 2. Material Cost Calculation based on selected grade
  const selectedGrade = material.grades.find(g => g.grade === grade) || material.grades[0];
  const materialCostMin = effectiveCbm * selectedGrade.ratePerCbmMin;
  const materialCostMax = effectiveCbm * selectedGrade.ratePerCbmMax;

  // 3. Craftsmanship Labor & Joinery Base
  const laborMin = category.baseLaborMin;
  const laborMax = category.baseLaborMax;

  // 4. Accent and Finish Addons
  const addonsMin = accent.priceAddonMin + finish.priceAddonMin;
  const addonsMax = accent.priceAddonMax + finish.priceAddonMax;

  // 5. Packaging (5-ply carton + foam edge protectors)
  const packagingCost = Math.max(8, Math.min(25, boundingCbm * 45));

  // 6. Base Unit Production Cost
  const rawUnitMin = (materialCostMin + laborMin + addonsMin + packagingCost);
  const rawUnitMax = (materialCostMax + laborMax + addonsMax + packagingCost);

  // 7. Apply Quantity Tier Scale Multiplier
  const unitPriceMin = Math.round(rawUnitMin * quantityTier.multiplier);
  const unitPriceMax = Math.round(rawUnitMax * quantityTier.multiplier);

  // 8. Totals
  const actualQty = Math.max(1, quantity);
  const totalPriceMin = unitPriceMin * actualQty;
  const totalPriceMax = unitPriceMax * actualQty;

  // 9. Shipping Volume & Container Calculations
  // Standard 20ft container ≈ 28 CBM usable. Standard 40ft HC ≈ 68 CBM usable.
  const packedCbmPerUnit = Math.round(boundingCbm * 1.15 * 1000) / 1000; // 15% packaging allowance
  const totalCbm = Math.round(packedCbmPerUnit * actualQty * 100) / 100;
  
  const twentyFtFitEstimate = Math.floor(28 / packedCbmPerUnit);
  const fortyFtFitEstimate = Math.floor(68 / packedCbmPerUnit);

  // 10. Lead Time Estimation
  let leadTime = '4–5 Weeks (Sample / Workshop Prototype)';
  if (actualQty >= 50) {
    leadTime = '7–9 Weeks (Full Container Production & Kiln Seasoning)';
  } else if (actualQty >= 20) {
    leadTime = '6–7 Weeks (Commercial Batch Execution)';
  } else if (actualQty >= 5) {
    leadTime = '5–6 Weeks (Boutique Villa Run)';
  }

  return {
    unitPriceMin,
    unitPriceMax,
    totalPriceMin,
    totalPriceMax,
    unitCbm: packedCbmPerUnit,
    totalCbm,
    fobPort: 'FOB Semarang (IDSRG) / Tanjung Priok (IDTPP)',
    leadTime,
    twentyFtFitEstimate,
    fortyFtFitEstimate
  };
}
