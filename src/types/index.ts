export type ProductCategory = 
  | 'all'
  | 'vases'
  | 'lighting'
  | 'seating'
  | 'cabinets'
  | 'mirrors'
  | 'wall-decor';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  dimensions: string;
  material: string;
  description: string;
  image: string;
  badge?: string;
}

export interface CuratedSpacePiece {
  productId: string;
  name: string;
  category: string;
  material: string;
  xPercent: number; // for interactive hotspot
  yPercent: number; // for interactive hotspot
}

export interface CuratedSpace {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  atmosphere: string;
  description: string;
  image: string;
  palette: { name: string; hex: string }[];
  pieces: CuratedSpacePiece[];
}

export interface ShowroomHotspot {
  id: string;
  productId: string;
  xPercent: number; // 0 to 100 percentage horizontally across the wide panorama
  yPercent: number; // 0 to 100 percentage vertically
  title: string;
  category: string;
  dimensions: string;
  material: string;
  description: string;
}

export interface ShowroomWing {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  panoramaDay: string;
  panoramaNight: string;
  mapCoords: { x: number; y: number }; // percentage on floor plan
  hotspots: ShowroomHotspot[];
  atmosphere: string;
  notes: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  duration?: string;
}

export interface InquiryItem {
  product: Product;
  quantity: number;
}
