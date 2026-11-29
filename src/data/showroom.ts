import { ShowroomWing } from '../types';

export const SHOWROOM_WINGS: ShowroomWing[] = [
  {
    id: "wing-living",
    code: "WING 01",
    title: "The Sunken Living Lounge",
    subtitle: "Tropical Breeze & Low-Seated Recline",
    panoramaDay: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85",
    panoramaNight: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=85",
    mapCoords: { x: 28, y: 40 },
    atmosphere: "Natural lime wash, kiln-dried solid teak, and warm morning diffused light.",
    notes: "Curated for transitional indoor-outdoor living. Low lounge profiles anchored by volcanic terracotta accents.",
    hotspots: [
      {
        id: "hs-orka",
        productId: "orka-occ-chair",
        xPercent: 32,
        yPercent: 64,
        title: "Orka Occ Chair",
        category: "Handcrafted Seating",
        dimensions: "58 x 76 x 60 cm",
        material: "Indonesian Teak Timber, Rattan Webbing",
        description: "Low-profile reclined silhouette honoring Japanese-Scandinavian minimalism with Java craftsmanship."
      },
      {
        id: "hs-tikare",
        productId: "tikare-lamp",
        xPercent: 54,
        yPercent: 28,
        title: "Tikare Hanging Lamp",
        category: "Woven Lighting",
        dimensions: "60 x 60 x 50 cm",
        material: "Split Natural Rattan, Brass Fitting",
        description: "Airy open-weave pendant lamp that casts warm geometric ambient shadows across walls."
      },
      {
        id: "hs-zeya",
        productId: "zeya-vase",
        xPercent: 74,
        yPercent: 68,
        title: "Zeya Vase",
        category: "Terracotta & Earthenware",
        dimensions: "25 x 25 x 35 cm",
        material: "Hand-thrown Java Terracotta, Natural Clay Wash",
        description: "Classic amphora form with twin sculpted handles and an earthy two-tone weathered patina."
      },
      {
        id: "hs-temaram",
        productId: "temaram-wall-decor",
        xPercent: 88,
        yPercent: 38,
        title: "Temaram Wall Decore",
        category: "Wall Décor & Art",
        dimensions: "40 x 40 x 2 cm",
        material: "Wild Mountain Grass, Hand-twisted Cord",
        description: "Thick spiraled natural grass platter displaying subtle gradient hues derived from sun-drying regional Javanese flora."
      }
    ]
  },
  {
    id: "wing-dining",
    code: "WING 02",
    title: "The Artisan Dining Pavilion",
    subtitle: "Communal Banquet & Woven Lighting",
    panoramaDay: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=2400&q=85",
    panoramaNight: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=85",
    mapCoords: { x: 72, y: 35 },
    atmosphere: "Solid plantation teak dining tables, high-tensile octagonal cane, and warm shadow play.",
    notes: "Engineered for luxury hospitality resorts, private villas, and high-traffic residential dining.",
    hotspots: [
      {
        id: "hs-serra",
        productId: "serra-dining-chair",
        xPercent: 36,
        yPercent: 62,
        title: "Serra Dining Chair",
        category: "Handcrafted Seating",
        dimensions: "56 x 50 x 78 cm",
        material: "Solid Indonesian Teak, Natural Cane Webbing",
        description: "Smooth sculptured armrests paired with an octagonal hand-stretched rattan back and seat."
      },
      {
        id: "hs-bula",
        productId: "bula-lamp",
        xPercent: 50,
        yPercent: 26,
        title: "Bula Hanging Lamp",
        category: "Woven Lighting",
        dimensions: "45 x 45 x 60 cm",
        material: "Hand-braided Natural Cane, Black Metal Canopy",
        description: "Voluminous dome pendant woven with varying densities to generate a gentle, intimate dining glow."
      },
      {
        id: "hs-seno",
        productId: "seno-buffet",
        xPercent: 82,
        yPercent: 54,
        title: "Seno Buffet Cabinet",
        category: "Cabinetry & Storage",
        dimensions: "145 x 45 x 77 cm",
        material: "Teak Wood, Natural Cane Webbing, Matte Black Base",
        description: "Curved pill-shaped credenza blending soft organic perimeter curves with high-capacity storage."
      },
      {
        id: "hs-luna",
        productId: "luna-vase",
        xPercent: 64,
        yPercent: 58,
        title: "Luna Vase",
        category: "Terracotta & Earthenware",
        dimensions: "23 x 23 x 25 cm",
        material: "Coarse Grain Ceramic, Warm Sand Slip",
        description: "Harmonious spherical vessel showcasing natural mineral inclusions in the raw clay."
      }
    ]
  },
  {
    id: "wing-gallery",
    code: "WING 03",
    title: "The Earthenware & Storage Sanctuary",
    subtitle: "Tactile Urns & Breathable Cabinetry",
    panoramaDay: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=2400&q=85",
    panoramaNight: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=2400&q=85",
    mapCoords: { x: 50, y: 78 },
    atmosphere: "Weathered antique washes, hand-carved relief textures, and wabi-sabi patinas.",
    notes: "A dedicated sanctuary highlighting the ancient wood-firing traditions of Gunungkidul pottery guilds.",
    hotspots: [
      {
        id: "hs-cala",
        productId: "cala-cabinet",
        xPercent: 24,
        yPercent: 50,
        title: "Cala Cabinet",
        category: "Cabinetry & Storage",
        dimensions: "85 x 45 x 175 cm",
        material: "Solid Teak Frame, Natural Rattan Inlay",
        description: "Tall wardrobe storage cabinet with breathable woven mesh doors that allow gentle airflow."
      },
      {
        id: "hs-vesi",
        productId: "vesi-vase",
        xPercent: 68,
        yPercent: 70,
        title: "Vesi Vase",
        category: "Terracotta & Earthenware",
        dimensions: "24 x 23 x 38 cm",
        material: "Hand-thrown Clay, Washed Limestone Finish",
        description: "Wide-bodied heritage urn featuring low arch ear handles and subtle horizontal ridges."
      },
      {
        id: "hs-evara",
        productId: "evara-occ-chair",
        xPercent: 48,
        yPercent: 66,
        title: "Evara Occ Chair",
        category: "Handcrafted Seating",
        dimensions: "70 x 80 x 75 cm",
        material: "Solid Plantation Teak, Natural Cord Weave",
        description: "Deep-seated lounge accent chair with angled rear legs and an airy woven seat."
      },
      {
        id: "hs-palme",
        productId: "palme-mirror",
        xPercent: 86,
        yPercent: 32,
        title: "Palme Mirror",
        category: "Handcrafted Mirrors",
        dimensions: "106 x 132 x 10 cm",
        material: "Wild Palm Grass, Teak Mounting Frame",
        description: "Monumental oval mirror framed in plush, layered palm fringe. Brings dramatic texture to dressing spaces."
      }
    ]
  }
];
