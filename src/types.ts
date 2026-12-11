export type MachineCategory =
  | 'Bandsaw-Horizontal'
  | 'Bandsaw-Vertical'
  | 'Carbide Circular Saw'
  | 'Indore Saws & Tools'
  | 'Trading';

export type AutomationGrade =
  | 'Manual / Semi-Auto'
  | 'Fully Automatic'
  | 'NC / CNC High-Speed';

export interface ProductReview {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  rating: number;
  date: string;
  machineModel: string;
  title: string;
  comment: string;
  verifiedOutcome: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  modelHighlight: string;
  capacityRange: string;
  bannerImage: string;
  machineCutoutImage: string;
  specs: { label: string; value: string }[];
  categoryTarget: MachineCategory;
  productId: string;
}

export interface CoreProductPillar {
  id: string;
  title: string;
  subtitle: string;
  category: MachineCategory;
  image: string;
  modelCount: string;
  capacitySpan: string;
  description: string;
  subModels: string[];
  featuredProductId: string;
}

export interface MachineModel {
  id: string;
  modelCode: string;
  name: string;
  category: MachineCategory;
  automation: AutomationGrade;
  minCapacityMm: number;
  maxCapacityMm: number;
  capacityLabel: string;
  bladeSpeedMpm: string;
  mainMotorKw: string;
  cuttingAccuracy: string;
  weightKg: string;
  priceInr: number;
  priceFormatted: string;
  rating: number;
  reviewCount: number;
  leadTime: string;
  warranty: string;
  image: string;
  /** Multiple image URLs for the product gallery */
  images: string[];
  galleryImages: { url: string; caption: string }[];
  /** Optional embedded video URL (YouTube watch/embed link or direct MP4 URL) */
  videoUrl?: string;
  summary: string;
  detailedDescription: string;
  /** Key Highlights for the Product Detail right-hand summary panel */
  composition: string;
  dosageForm: string;
  packaging: string;
  therapeuticUse: string;
  /** Detailed tabs content */
  usageIndications: string[];
  packagingDetails: { label: string; value: string }[];
  applications: string[];
  keyFeatures: string[];
  specifications: { parameter: string; value: string }[];
  schematicType:
    | 'circular-saw'
    | 'horizontal-bandsaw'
    | 'vertical-bandsaw'
    | 'gantry-bandsaw'
    | 'tct-blade'
    | 'hydraulics';
  featuredInHero?: boolean;
}
