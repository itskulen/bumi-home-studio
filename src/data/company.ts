import { ServiceItem, ProjectWorkflowStep } from '../types';

export const COMPANY_INFO = {
  name: "BUMI HOME STUDIO",
  tagline: "Design Beyond Borders",
  subtagline: "Handcrafted with meaning for spaces that inspire.",
  establishedExperience: "5+ Years Global Export Experience",
  origin: "Gunungkidul, Special Region of Yogyakarta, Indonesia",
  fullAddress: "Gunung Kunir, Gunungkun Village, Candirejo, Semanu, Gunungkidul, Special Region of Yogyakarta 55893, Indonesia",
  phone: "+62 882-0037-80597",
  whatsappNumber: "62882003780597",
  email: "bumihome.studio@gmail.com",
  linktree: "https://linktr.ee/bumihome.studio",
  instagram: "@bumihome.studio",
  targetMarkets: ["United States", "European Union", "South Africa", "Australia", "Middle East"],
  materials: [
    {
      name: "Solid Teak Wood (Tectona Grandis)",
      description: "Sustainably harvested legal Indonesian teak, kiln-dried to 8-12% moisture content for maximum climate durability.",
      image: "/images/spaces/artisan-woodworker-bench.jpg"
    },
    {
      name: "Natural Rattan & Cane Webbing",
      description: "Hand-split Indonesian rattan core and intricate octagonal webbing woven by master weavers in Central and East Java.",
      image: "/images/spaces/rattan-cabinet-detail.jpg"
    },
    {
      name: "Hand-Thrown Terracotta & Clay",
      description: "Earth-derived regional clay fired in wood kilns, finished with natural patinas, volcanic slip, and textured mineral washes.",
      image: "/images/spaces/terracotta-jars-artisan.jpg"
    },
    {
      name: "Seagrass, Raffia & Bamboo",
      description: "Renewable organic plant fibers hand-braided into acoustic wall installations, tactile pendant lamps, and woven baskets.",
      image: "/images/spaces/wabi-sabi-wall-gallery.jpg"
    }
  ]
};

export const SOURCING_SERVICES: ServiceItem[] = [
  {
    id: "sourcing",
    number: "01",
    title: "Product & Supplier Sourcing",
    description: "Selective matching with ethical, high-standard artisan workshops and certified export factories across Java, Indonesia.",
    details: [
      "Access to verified workshops across Central & East Java",
      "SVLK certified timber and legal sustainable harvesting",
      "Rigorous supplier ethical & capacity auditing"
    ],
    icon: "Compass"
  },
  {
    id: "design-dev",
    number: "02",
    title: "Product Design & Prototyping",
    description: "Translating your sketches, moodboards, and specifications into CAD models, workshop technical drawings, and physical approval samples.",
    details: [
      "Bespoke sizing, custom finishes, and joinery details",
      "Rapid physical prototyping and master sample approval",
      "Material substitution guidance for target price points"
    ],
    icon: "Palette"
  },
  {
    id: "production-tracking",
    number: "03",
    title: "Order Monitoring & Milestone Tracking",
    description: "End-to-end production governance from initial raw timber seasoning to final joinery, sanding, and assembly.",
    details: [
      "Weekly photo & video milestone progress reports",
      "Strict schedule adherence and lead time forecasting",
      "Direct bridge between client design team and workshop foreman"
    ],
    icon: "Clock"
  },
  {
    id: "qc-inspection",
    number: "04",
    title: "Quality Control & Technical Inspection",
    description: "Multi-stage inspection protocol adhering strictly to American and European commercial import standards.",
    details: [
      "Wood moisture meter testing (8-12% target range)",
      "Drop tests, structural load checks, and wobble-free stability",
      "Export-grade packaging audit (5-ply carton, foam edge protectors)"
    ],
    icon: "ShieldCheck"
  },
  {
    id: "freight-logistics",
    number: "05",
    title: "Shipping & Export Freight Logistics",
    description: "Full coordination of ocean container bookings (FCL/LCL), customs clearance documentation, and port delivery.",
    details: [
      "FCL (20ft, 40ft High Cube) and LCL consolidated shipping",
      "Export documentation: Bill of Lading, Phytosanitary, Certificate of Origin",
      "FOB, CIF, or DDP terms tailored to client requirements"
    ],
    icon: "Ship"
  }
];

export const PROJECT_WORKFLOW: ProjectWorkflowStep[] = [
  {
    step: "01",
    title: "Concept",
    subtitle: "Overall ideas & style generation",
    description: "We align on your design philosophy, color boards, target spaces, and functional requirements whether for hospitality or residential living."
  },
  {
    step: "02",
    title: "Design",
    subtitle: "Layout & style selection",
    description: "Curation of matching furniture, terracotta vessels, lighting, and textures to form a harmonious, timeless spatial dialogue."
  },
  {
    step: "03",
    title: "Finalize",
    subtitle: "Final design details & presentation",
    description: "Material swatches, technical dimensions, finish approvals, and comprehensive budgeting review before production."
  },
  {
    step: "04",
    title: "Create",
    subtitle: "Project execution within budget",
    description: "Meticulous artisan handcrafting, kiln drying, hand-weaving, and rigorous inspection against approved master specifications."
  },
  {
    step: "05",
    title: "Install",
    subtitle: "Installation & final styling touches",
    description: "Secure delivery, on-site staging coordination, and tactile decorative curation that brings genuine soul to the environment."
  }
];
