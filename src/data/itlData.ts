import {
  MachineCategory,
  AutomationGrade,
  ProductReview,
  HeroSlide,
  CoreProductPillar,
  MachineModel
} from '../types';

export type {
  MachineCategory,
  AutomationGrade,
  ProductReview,
  HeroSlide,
  CoreProductPillar,
  MachineModel
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'horizontal-bandsaw-slide',
    badge: 'HIGH SPEED DOUBLE COLUMN HORIZONTAL BANDSAWS',
    title: 'Precision Cutting. Zero Compromise.',
    subtitle:
      'High Speed Double Column Horizontal Bandsaws with Linear Motion Guide (LMG) — Semi-Automatic, Fully Automatic, NC Controlled, Mitre, Kant Head, Gantry & Jumbo Models.',
    modelHighlight: 'ITL-700 LMGTV NC',
    capacityRange: '100 MM to 3000 MM Capacity',
    bannerImage: '/assets/aistudio/Precision_Cutting__Zero_Compromise__3___1__d06e242f.png',
    machineCutoutImage: '/assets/itl/prod-horizontal-saw.jpg',
    specs: [
      { label: 'Automation', value: 'Semi / Fully Auto & NC' },
      { label: 'Model Variants', value: 'Mitre, Kant, Gantry & Jumbo' },
      { label: 'Guide System', value: 'Linear Motion Guide (LMG)' },
      { label: 'Efficiency', value: 'Lower Cost Per Cut' }
    ],
    categoryTarget: 'Bandsaw-Horizontal',
    productId: 'itl-560-lmgtv'
  },
  {
    id: 'vertical-bandsaw-slide',
    badge: 'SPECIAL PURPOSE VERTICAL BANDSAW SERIES',
    title: 'Cut Any Shape. Master Every Contour.',
    subtitle:
      'Manual, Hydraulic, Cross Cut & Plate Saw Vertical Bandsaw Machines for tool rooms and fabrication with smooth, accurate and efficient cutting.',
    modelHighlight: 'ITL VB-1256 Vertical Bandsaw',
    capacityRange: '300 MM to 3000 MM Capacity',
    bannerImage: '/assets/aistudio/Cut_Any_Shape__Master_Every_Contour__1___1__a48004bc.png',
    machineCutoutImage: '/assets/itl/prod-vertical-saw.jpg',
    specs: [
      { label: 'Configurations', value: 'Manual, Hydraulic & Plate Saw' },
      { label: 'Applications', value: 'Tool Rooms & Fabrication' },
      { label: 'Cutting Quality', value: 'Smooth & Accurate Contouring' },
      { label: 'Customization', value: 'Special Purpose Models' }
    ],
    categoryTarget: 'Bandsaw-Vertical',
    productId: 'itl-300-v3h'
  }
];

export const CORE_PRODUCT_PILLARS: CoreProductPillar[] = [
  {
    id: 'pillar-horizontal',
    title: 'Horizontal Saw',
    subtitle: 'Double Column LMG Series',
    category: 'Bandsaw-Horizontal',
    image: '/assets/itl/prod-horizontal-saw.jpg',
    modelCount: '38+ Models',
    capacitySpan: '100 MM – 3000 MM',
    description:
      'High-speed Double Column Horizontal Bandsaw Machines with Linear Motion Guides (LMG) in Semi-Automatic, Automatic, NC, Mitre Swivel, and Gantry designs.',
    subModels: ['ITL-210-LMGA', 'ITL-350-F RedWhite', 'ITL-450LMGTV-NC', 'ITL-560-LMGTV'],
    featuredProductId: 'itl-210-lmga'
  },
  {
    id: 'pillar-vertical',
    title: 'Vertical Saw',
    subtitle: 'Plate, Die Block & Contour Series',
    category: 'Bandsaw-Vertical',
    image: '/assets/itl/prod-vertical-saw.jpg',
    modelCount: '14+ Models',
    capacitySpan: '300 MM – 3000 MM',
    description:
      'Heavy-duty Manual, Semi-Automatic, and CNC Vertical Bandsaw machines built for die steel blocks, plate slitting, and special purpose industrial applications.',
    subModels: ['ITL-300-V3H', '1600VPS350H-3000', 'Manual Vertical Saw', 'Tilt-Frame Vertical'],
    featuredProductId: 'itl-300-v3h'
  },
  {
    id: 'pillar-circular',
    title: 'Carbide Circular Saw',
    subtitle: 'High-Speed CNC Billet & Plate Cutting',
    category: 'Carbide Circular Saw',
    image: '/assets/itl/prod-carbide-circular.png',
    modelCount: '7 NC / CNC Models',
    capacitySpan: '50 MM – 200 MM Bar',
    description:
      'India’s first indigenous High-Speed Carbide Circular Saw Metal Cutting Machines delivering 6x faster production rates and mirror-finish billet faces.',
    subModels: ['ITL-CNC-75', 'ITL-CSNC-100 SPM', 'ITL-CSNC-150', 'CSPS-OT-2500×100'],
    featuredProductId: 'itl-csnc-150'
  },
  {
    id: 'pillar-blade',
    title: 'Blade Cutter',
    subtitle: 'Indore Saws & Tools Division',
    category: 'Indore Saws & Tools',
    image: '/assets/itl/prod-blade-cutter.png',
    modelCount: 'TCT & Bi-Metal Range',
    capacitySpan: 'Ø 250 MM – 630 MM Cutters',
    description:
      'Precision TCT Circular Saw Cutters, Cermet disposable saws, HSS segmental saws, and M42/M51 Bi-Metal Bandsaw blades engineered for lowest cost-per-cut.',
    subModels: ['TCT Circular Saw Cutter', 'Cermet High-Speed Blade', 'M42 Bi-Metal Coils', 'M51 Heavy Alloy Blade'],
    featuredProductId: 'indore-saws-tct'
  }
];

export const ITL_MACHINES: MachineModel[] = [
  {
    id: 'itl-csnc-150',
    modelCode: 'ITL-CSNC-150 / 175',
    name: 'High-Speed CNC Carbide Circular Sawing Machine',
    category: 'Carbide Circular Saw',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 40,
    maxCapacityMm: 175,
    capacityLabel: 'Ø 40 mm – 175 mm Solid Bar',
    bladeSpeedMpm: '60 – 180 m/min (Variable VFD)',
    mainMotorKw: '15.0 kW Heavy-Duty AC Servo',
    cuttingAccuracy: '± 0.05 mm / 100 mm',
    weightKg: '3,850 kg',
    priceInr: 2850000,
    priceFormatted: '₹28,50,000',
    rating: 4.9,
    reviewCount: 46,
    leadTime: 'Ready / 3–4 Weeks Dispatch',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-carbide-circular.png',
    images: [
      '/assets/itl/prod-carbide-circular.png',
      '/assets/itl/hero-slide-3.jpg',
      '/assets/itl/prod-cnc-75.jpg',
      '/assets/itl/prod-blade-cutter.png'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-carbide-circular.png', caption: 'ITL-CSNC-150 / 175 Main Studio View' },
      { url: '/assets/itl/hero-slide-3.jpg', caption: 'Carbide Sawing Head & Billet Clamping Close-Up' },
      { url: '/assets/itl/prod-cnc-75.jpg', caption: 'Enclosed Acoustic CNC Cabinet & HMI Pendant' },
      { url: '/assets/itl/prod-blade-cutter.png', caption: 'Compatible TCT / Cermet Circular Saw Cutter' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
    summary:
      'India’s indigenous high-speed CNC Carbide Circular Saw engineered for ultra-fast, burr-free production cutting of forged steels, automotive shafts, and bearing billets.',
    detailedDescription:
      'Developed by ITL Industries Ltd.’s DSIR-recognized R&D center in Indore, the ITL-CSNC-150 / 175 replaces up to five conventional bandsaw machines in high-volume forging and bright-bar plants. Its ultra-rigid cast iron sawing head rides on pre-loaded linear roller guideways driven by an AC servo ball-screw, paired with a zero-backlash oil-bath planetary gearbox for vibration-free carbide cutting.',
    composition: 'Planetary Gearbox + Linear Roller Guideways + AC Servo Ball-Screw',
    dosageForm: 'Full Acoustic CNC Cabinet with Auto Bar Loader',
    packaging: 'Export-Grade Seaworthy Skid & Anti-Rust VCI Wrapping',
    therapeuticUse: 'High-Speed Forging Billet & Bright Bar Production Cutting',
    usageIndications: [
      'High-speed mass production cutting of carbon, alloy, and bearing steels (EN8, EN24, SAE 52100, SS 304/316)',
      'Closed-die automotive forging shops requiring strict billet weight accuracy within ±5 to ±8 grams',
      'Continuous 3-shift unmanned bar cutting with automatic trim-cut and remnant separation'
    ],
    packagingDetails: [
      { label: 'Standard Delivery Configuration', value: 'Complete CNC Machine + Auto Inclined Bar Loader + Chip Conveyor' },
      { label: 'Protective Packaging', value: 'Heavy-Duty Structural Steel Skid with VCI Moisture Barrier' },
      { label: 'Factory Acceptance Testing', value: 'Trial Cut on Customer Sample Bar at Indore Works Before Dispatch' },
      { label: 'Commissioning & Support', value: 'On-Site Installation & Operator Training by ITL Engineers' }
    ],
    applications: ['Automotive Forging', 'Bearing Rings & Tubes', 'Defense Ordnance', 'Bright Bar Processing'],
    keyFeatures: [
      'Zero-backlash planetary gearbox with anti-vibration carbide saw head',
      'Ball-screw servo shuttle feeder with automatic trim & remnant sorting',
      'Mist lubrication + high-pressure flood coolant with magnetic chip conveyor',
      'Touchscreen PLC HMI with 99-job batch programming & auto bundle loader'
    ],
    specifications: [
      { parameter: 'Round Bar Capacity', value: 'Ø 40 mm – Ø 175 mm' },
      { parameter: 'Square Billet Capacity', value: '35 × 35 mm – 135 × 135 mm' },
      { parameter: 'Circular Saw Blade Dia', value: 'Ø 460 mm / Ø 520 mm TCT or Cermet' },
      { parameter: 'Blade Kerf Thickness', value: '2.7 mm Thin-Kerf' },
      { parameter: 'Spindle Drive Motor', value: '15.0 kW / 20 HP AC Invertor Duty' },
      { parameter: 'Bar Feed Stroke (Single)', value: '6 mm – 650 mm (Multi-Index up to 9,999 mm)' },
      { parameter: 'Shuttle Positioning Accuracy', value: '± 0.05 mm Ball-Screw Servo' },
      { parameter: 'Net Machine Weight', value: '3,850 kg' }
    ],
    schematicType: 'circular-saw',
    featuredInHero: true
  },
  {
    id: 'itl-cnc-75',
    modelCode: 'ITL-CNC-75',
    name: 'Compact High-Speed CNC Carbide Circular Saw',
    category: 'Carbide Circular Saw',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 15,
    maxCapacityMm: 75,
    capacityLabel: 'Ø 15 mm – 75 mm Round / 60×60 Square',
    bladeSpeedMpm: '80 – 220 m/min',
    mainMotorKw: '7.5 kW AC Spindle',
    cuttingAccuracy: '± 0.05 mm / 100 mm',
    weightKg: '2,200 kg',
    priceInr: 1890000,
    priceFormatted: '₹18,90,000',
    rating: 4.8,
    reviewCount: 34,
    leadTime: '2–3 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-cnc-75.jpg',
    images: [
      '/assets/itl/prod-cnc-75.jpg',
      '/assets/itl/prod-csnc-100.jpg',
      '/assets/itl/hero-slide-3.jpg',
      '/assets/itl/prod-blade-cutter.png'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-cnc-75.jpg', caption: 'ITL-CNC-75 Compact High-Speed Circular Saw' },
      { url: '/assets/itl/prod-csnc-100.jpg', caption: 'CSNC Special Application & Non-Ferrous Variant' },
      { url: '/assets/itl/hero-slide-3.jpg', caption: 'Internal Carbide Sawing Spindle Assembly' },
      { url: '/assets/itl/prod-blade-cutter.png', caption: 'Thin-Kerf Ø 285 mm Cermet Blade' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=r-kZqssNNfg',
    summary:
      'High-speed production circular saw tailored for small-to-medium diameter automotive bright bars, fasteners, and tubular components with 4-second index cycles.',
    detailedDescription:
      'The ITL-CNC-75 is engineered for high-volume automotive tier-1 suppliers cutting Ø 15 mm to Ø 75 mm solid bars and tubes. Featuring an inclined automatic magazine bar loader, micro-mist lubrication, and automatic trim-cut sorting, it delivers mirror-finish blanks ready for CNC turning or cold forging.',
    composition: '7.5 kW VFD Spindle + Ø 285 mm Thin-Kerf Cermet Saw Head',
    dosageForm: 'Compact Enclosed CNC Sawing Cell',
    packaging: 'Heavy-Duty Industrial Pallet & Protective Shrink Wrap',
    therapeuticUse: 'Small-to-Medium Auto Shafts, Fasteners & Gear Blanks',
    usageIndications: [
      'Rapid 4-second cycle cutting of Ø 15 mm – Ø 75 mm bright bars and seamless tubes',
      'Automotive pins, piston rods, shock absorber shafts, and cold-forging slugs',
      'Low material loss using 2.0 mm thin-kerf disposable Cermet circular blades'
    ],
    packagingDetails: [
      { label: 'Standard Scope of Supply', value: 'CNC Saw Unit + Auto Magazine Loader + Mist Collector' },
      { label: 'Dispatch Lead Time', value: '2–3 Weeks Ex-Works Sanwer Road, Indore' },
      { label: 'Warranty Coverage', value: '12 Months Comprehensive On-Site Warranty' }
    ],
    applications: ['Auto Fasteners & Pins', 'Gear Blanks', 'Shock Absorber Rods', 'Tube Processing'],
    keyFeatures: [
      'Ultra-compact enclosed acoustic cabinet with mist collector',
      'High-speed servo ball-screw bar feed with floating gripper',
      'Thin-kerf Cermet & TCT circular blade compatibility (Ø 285 mm)',
      'Automatic crop-cut and remnant separation chute'
    ],
    specifications: [
      { parameter: 'Round Bar Capacity', value: 'Ø 15 mm – Ø 75 mm' },
      { parameter: 'Square Bar Capacity', value: '15 × 15 mm – 60 × 60 mm' },
      { parameter: 'Saw Blade Diameter', value: 'Ø 285 mm × 2.0 mm Kerf' },
      { parameter: 'Main Spindle Motor', value: '7.5 kW / 10 HP VFD Controlled' },
      { parameter: 'Cutting Speed Range', value: '80 – 220 m/min' },
      { parameter: 'Single Index Length', value: '5 mm – 500 mm Servo Ball-Screw' },
      { parameter: 'Net Machine Weight', value: '2,200 kg' }
    ],
    schematicType: 'circular-saw',
    featuredInHero: true
  },
  {
    id: 'itl-210-lmga',
    modelCode: 'ITL-210-LMGA',
    name: 'Automatic Double Column Horizontal Bandsaw with LMG',
    category: 'Bandsaw-Horizontal',
    automation: 'Fully Automatic',
    minCapacityMm: 50,
    maxCapacityMm: 210,
    capacityLabel: 'Ø 210 mm Round / 210 × 210 mm Square',
    bladeSpeedMpm: '20 – 100 m/min',
    mainMotorKw: '3.7 kW + Hydraulic Pack',
    cuttingAccuracy: '± 0.10 mm / 100 mm',
    weightKg: '1,450 kg',
    priceInr: 685000,
    priceFormatted: '₹6,85,000',
    rating: 4.9,
    reviewCount: 68,
    leadTime: 'Ready Stock at Indore Works',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-horizontal-saw.jpg',
    images: [
      '/assets/itl/prod-horizontal-saw.jpg',
      '/assets/itl/hero-slide-1.jpg',
      '/assets/itl/prod-semi-auto.png',
      '/assets/itl/prod-nc-450.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-horizontal-saw.jpg', caption: 'ITL-210-LMGA Double Column Horizontal Bandsaw' },
      { url: '/assets/itl/hero-slide-1.jpg', caption: 'Live Flood Coolant & Bundle Cutting Action' },
      { url: '/assets/itl/prod-semi-auto.png', caption: 'Semi-Automatic Double Column Variant' },
      { url: '/assets/itl/prod-nc-450.jpg', caption: 'NC Servo-Controlled Double Column Architecture' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
    summary:
      'High-speed Double Column Horizontal Bandsaw equipped with Linear Motion Guides (LMG) for friction-free downfeed, longer blade life, and rapid production indexing.',
    detailedDescription:
      'As India’s pioneer of Double Column Horizontal Bandsaws, ITL designed the ITL-210-LMGA with precision Linear Motion Guideways (LMG) supporting the saw bow across twin vertical columns. This eliminates stick-slip vibration during heavy alloy cutting and extends M42/M51 bi-metal blade life by over 35%.',
    composition: 'Twin-Column LMG Frame + Hydraulic Shuttle Vise + Carbide Blade Guides',
    dosageForm: 'Fully Automatic Horizontal Bandsaw',
    packaging: 'Standard Ex-Works Skid with Initial Bi-Metal Blade Loop',
    therapeuticUse: 'General Engineering, Bright Bars & Bundle Cutting',
    usageIndications: [
      'Automatic batch cutting of round bars, square billets, and hex profiles up to Ø 210 mm',
      'Bundle cutting of small-diameter bars with optional hydraulic top clamp',
      'Ideal workhorse for machine shops, bright bar traders, and automotive sub-contractors'
    ],
    packagingDetails: [
      { label: 'Standard Accessories Included', value: 'Hydraulic Shuttle Table + Coolant Tank + 1x M42 Blade' },
      { label: 'Availability', value: 'Ready Stock at Indore Factory & Regional Hubs' },
      { label: 'After-Sales Support', value: 'Pan-India Resident Service Engineers in All Major Cities' }
    ],
    applications: ['Machine Shops', 'Automotive Tier-2 Suppliers', 'Bright Bar Cutting', 'Tool Rooms'],
    keyFeatures: [
      'Pre-loaded Linear Motion Guideways (LMG) on dual vertical columns',
      'Hydraulic shuttle vise feed with digital piece counter',
      'Carbide pad + roller bearing blade guides for strict squareness',
      'Automatic saw frame height sensing and broken blade shut-off'
    ],
    specifications: [
      { parameter: 'Cutting Capacity Round', value: 'Ø 210 mm' },
      { parameter: 'Cutting Capacity Rectangular', value: '210 × 210 mm' },
      { parameter: 'Bi-Metal Blade Size', value: '3505 × 27 × 0.9 mm' },
      { parameter: 'Blade Linear Speed', value: '20 – 100 m/min Variable' },
      { parameter: 'Saw Motor / Hydraulic Motor', value: '3.7 kW (5 HP) / 0.75 kW (1 HP)' },
      { parameter: 'Shuttle Feed Stroke', value: '0 – 400 mm per index (Multi-index)' },
      { parameter: 'Net Machine Weight', value: '1,450 kg' }
    ],
    schematicType: 'horizontal-bandsaw',
    featuredInHero: true
  },
  {
    id: 'itl-350-f-redwhite',
    modelCode: 'ITL-350-F LMGTV',
    name: 'Heavy-Duty Enclosed CNC Double Column Horizontal Bandsaw',
    category: 'Bandsaw-Horizontal',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 80,
    maxCapacityMm: 350,
    capacityLabel: 'Ø 350 mm Round / 350 × 350 mm Rectangular',
    bladeSpeedMpm: '20 – 110 m/min VFD',
    mainMotorKw: '5.5 kW Heavy Duty',
    cuttingAccuracy: '± 0.10 mm / 100 mm',
    weightKg: '2,650 kg',
    priceInr: 1240000,
    priceFormatted: '₹12,40,000',
    rating: 4.9,
    reviewCount: 29,
    leadTime: '2 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-350-redwhite.jpg',
    images: [
      '/assets/itl/prod-350-redwhite.jpg',
      '/assets/itl/prod-nc-450.jpg',
      '/assets/itl/prod-horizontal-saw.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-350-redwhite.jpg', caption: 'ITL-350-F Enclosed Red-White CNC Series' },
      { url: '/assets/itl/prod-nc-450.jpg', caption: 'Servo-Controlled Cutting Feed Architecture' },
      { url: '/assets/itl/prod-horizontal-saw.jpg', caption: 'Twin-Column LMG Internal Frame' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=r-kZqssNNfg',
    summary:
      'Next-generation enclosed Red-White industrial series featuring servo-controlled shuttle feeding, linear guideways, and full operator safety guarding.',
    detailedDescription:
      'Built for modern Industry 4.0 shop floors, the ITL-350-F LMGTV combines a full-enclosure safety cabin with servo-driven bar indexing and electronic downfeed regulation. Ideal for cutting tough tool steels, stainless steel billets, and bundled bars.',
    composition: 'Enclosed Safety Cabin + AC Servo Ball-Screw Indexer + 5.5 kW VFD',
    dosageForm: 'Enclosed CNC Double Column Bandsaw',
    packaging: 'Export-Ready Containerized Steel Base',
    therapeuticUse: 'Medium-to-Heavy Forging Billets & Tool Steels',
    usageIndications: [
      'Precision multi-batch programmable cutting of Ø 80 mm – Ø 350 mm alloy bars',
      'Clean, splash-free operation for modern automotive and export-oriented shop floors',
      'Compatible with both M42/M51 bi-metal and carbide-tipped bandsaw blades'
    ],
    packagingDetails: [
      { label: 'Control Package', value: 'Swing-Arm Touchscreen PLC HMI + Servo Drive' },
      { label: 'Dispatch Timeline', value: '2 Weeks Ex-Works Indore' }
    ],
    applications: ['Forging Billet Preparation', 'Alloy Steel Service Centers', 'Export OEM Plants'],
    keyFeatures: [
      'Full-enclosure safety cabin with ergonomic swing-arm CNC HMI',
      'Servo ball-screw bar indexing with multi-batch memory',
      'Motorized swarf brush and hydraulic blade tensioning',
      'Bundle cutting top-clamping attachment available'
    ],
    specifications: [
      { parameter: 'Cutting Capacity Round', value: 'Ø 350 mm' },
      { parameter: 'Cutting Capacity Flat', value: '350 × 350 mm' },
      { parameter: 'Bandsaw Blade Dimensions', value: '4570 × 34 × 1.1 mm' },
      { parameter: 'Main Saw Drive', value: '5.5 kW (7.5 HP) VFD Drive' },
      { parameter: 'Indexing System', value: 'AC Servo + Ball Screw (500 mm Single Stroke)' },
      { parameter: 'Net Machine Weight', value: '2,650 kg' }
    ],
    schematicType: 'horizontal-bandsaw'
  },
  {
    id: 'itl-560-lmgtv',
    modelCode: 'ITL-560-LMGTV',
    name: 'Large Capacity Double Column Horizontal Bandsaw (Up to 3000 mm Range)',
    category: 'Bandsaw-Horizontal',
    automation: 'Fully Automatic',
    minCapacityMm: 150,
    maxCapacityMm: 3000,
    capacityLabel: 'Ø 560 mm Standard / Custom Models up to 3000 mm',
    bladeSpeedMpm: '15 – 85 m/min',
    mainMotorKw: '7.5 kW – 18.5 kW Drive',
    cuttingAccuracy: '± 0.15 mm / 200 mm',
    weightKg: '4,800+ kg',
    priceInr: 2150000,
    priceFormatted: '₹21,50,000',
    rating: 5.0,
    reviewCount: 22,
    leadTime: '4 Weeks / Custom Built to Spec',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-auto-560.jpg',
    images: [
      '/assets/itl/prod-auto-560.jpg',
      '/assets/itl/prod-kant-450.jpg',
      '/assets/itl/hero-slide-1.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-auto-560.jpg', caption: 'ITL-560-LMGTV Large Double Column Bandsaw' },
      { url: '/assets/itl/prod-kant-450.jpg', caption: 'Heavy Structural & Forging Portal Frame' },
      { url: '/assets/itl/hero-slide-1.jpg', caption: 'High-Volume Coolant & Heavy Billet Slicing' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
    summary:
      'Engineered for heavy forging ingots, die blocks, and structural beams—part of ITL’s 52-model bandsaw range scaling all the way to 3,000 mm gantry capacities.',
    detailedDescription:
      'Designed for primary steel plants, heavy forge shops, and defense installations, the ITL-560-LMGTV and our Jumbo Gantry series handle massive cross-sections from 560 mm up to 3,000 mm with hydraulic blade tensioning and dual-vise clamping.',
    composition: 'Heavy Portal Gantry Frame + Dual Hydraulic Vises + Powered Roller Bed',
    dosageForm: 'Heavy-Duty Double Column / Gantry Bandsaw',
    packaging: 'Modular Heavy Machinery Flat-Rack / Open-Top Transport',
    therapeuticUse: 'Large Forging Ingots, Superalloys & Die Steel Blocks',
    usageIndications: [
      'Sectioning massive forged ingots, titanium/Inconel billets, and heavy die blocks',
      'Custom engineered gantry spans up to 3,000 × 3,000 mm built to plant requirements'
    ],
    packagingDetails: [
      { label: 'Delivery Format', value: 'Disassembled Heavy Sub-Assemblies with Factory Erection Team' },
      { label: 'Foundation Support', value: 'Civil Foundation Drawing & Anchor Kit Supplied in Advance' }
    ],
    applications: ['Heavy Forging Complexes', 'Steel Rolling Mills', 'Defense & Railways', 'Die Steel Blocks'],
    keyFeatures: [
      'Massive twin-column portal frame with linear motion guideways',
      'Dual hydraulic vises (front & rear) with powered roller tables',
      'Hydraulic blade tensioning & automatic feed pressure compensation',
      'Custom gantry configurations available up to 3000 × 3000 mm'
    ],
    specifications: [
      { parameter: 'Standard Capacity (ITL-560)', value: 'Ø 560 mm Round / 600 × 560 mm Rect' },
      { parameter: 'Custom Gantry Range', value: 'Up to 3000 × 3000 mm Forged Blocks' },
      { parameter: 'Blade Width Supported', value: '41 mm / 54 mm / 67 mm / 80 mm Bi-Metal & TCT' },
      { parameter: 'Main Drive Motor', value: '7.5 kW to 18.5 kW Heavy Torque' },
      { parameter: 'Net Machine Weight', value: '4,800 kg – 24,000 kg' }
    ],
    schematicType: 'gantry-bandsaw'
  },
  {
    id: 'itl-440-mitre',
    modelCode: 'ITL-440-LMGTVSWM',
    name: 'Mitre Swivel & Kant Angle Structural Bandsaw Machine',
    category: 'Bandsaw-Horizontal',
    automation: 'Manual / Semi-Auto',
    minCapacityMm: 80,
    maxCapacityMm: 440,
    capacityLabel: '440 mm Structural Beams · 0° to 60° Mitre Swivel',
    bladeSpeedMpm: '20 – 95 m/min',
    mainMotorKw: '5.5 kW Drive',
    cuttingAccuracy: '± 0.15° Angular / ± 0.10 mm Linear',
    weightKg: '2,300 kg',
    priceInr: 1120000,
    priceFormatted: '₹11,20,000',
    rating: 4.8,
    reviewCount: 19,
    leadTime: '2–3 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-mitre-440.jpg',
    images: [
      '/assets/itl/prod-mitre-440.jpg',
      '/assets/itl/prod-kant-450.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-mitre-440.jpg', caption: 'ITL-440-LMGTVSWM Swivel Mitre Bandsaw' },
      { url: '/assets/itl/prod-kant-450.jpg', caption: 'ITL-450-LMGTV-K Kant-Angle Structural Variant' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=r-kZqssNNfg',
    summary:
      'Specialized Swivel & Kant-Angle Double Column Bandsaw designed for PEB structural fabricators cutting I-beams, H-beams, channels, and angular trusses.',
    detailedDescription:
      'Purpose-built for Pre-Engineered Building (PEB) plants, railway bridge girders, and structural steel fabricators. The swivel frame pivots smoothly up to 60° for angular mitre cuts while the heavy-duty hydraulic vises clamp I-beams securely.',
    composition: '0°–60° Swivel Bow Frame + 6° Canted Head Option',
    dosageForm: 'Swivel Mitre Structural Bandsaw',
    packaging: 'Heavy-Duty Steel Skid with Roller Conveyor Mounts',
    therapeuticUse: 'PEB Structural I-Beams, H-Beams & Angular Trusses',
    usageIndications: [
      'Straight 90° and angular mitre cutting (0° to 60°) of structural steel beams and columns',
      '6° canted blade angle prevents tooth stripping when entering thin I-beam webs'
    ],
    packagingDetails: [
      { label: 'Optional Conveyor Integration', value: 'Modular 3m / 6m Infeed & Outfeed Roller Tables' },
      { label: 'Dispatch Lead Time', value: '2–3 Weeks Ex-Works Indore' }
    ],
    applications: ['PEB Structural Steel', 'Bridge & Tower Fabrication', 'Shipbuilding Profiles', 'EPC Contractors'],
    keyFeatures: [
      'Smooth hydraulic swivel bow frame for 0°–45° / 60° mitre cuts',
      '6° canted blade head option for fast penetration through I-beam webs',
      'Heavy-duty horizontal and vertical hydraulic clamping vises',
      'Digital angle readout with hydraulic lock'
    ],
    specifications: [
      { parameter: '90° Straight Cut Capacity', value: 'Ø 440 mm / 600 × 440 mm H-Beam' },
      { parameter: '45° Mitre Cut Capacity', value: 'Ø 400 mm / 400 × 440 mm Beam' },
      { parameter: '60° Mitre Cut Capacity', value: 'Ø 250 mm / 250 × 440 mm' },
      { parameter: 'Main Drive Motor', value: '5.5 kW (7.5 HP)' },
      { parameter: 'Net Machine Weight', value: '2,300 kg' }
    ],
    schematicType: 'horizontal-bandsaw'
  },
  {
    id: 'itl-300-v3h',
    modelCode: 'ITL-300-V3H / VPS-3000',
    name: 'Heavy-Duty Vertical Plate & Die Block Bandsaw Machine',
    category: 'Bandsaw-Vertical',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 100,
    maxCapacityMm: 1600,
    capacityLabel: '300 mm – 1600 mm Throat × Up to 3000 mm Table Stroke',
    bladeSpeedMpm: '20 – 110 m/min',
    mainMotorKw: '7.5 kW Heavy Drive',
    cuttingAccuracy: '± 0.12 mm / 200 mm',
    weightKg: '4,600 kg',
    priceInr: 1480000,
    priceFormatted: '₹14,80,000',
    rating: 4.9,
    reviewCount: 31,
    leadTime: '3 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-vertical-saw.jpg',
    images: [
      '/assets/itl/prod-vertical-saw.jpg',
      '/assets/itl/hero-slide-2.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-vertical-saw.jpg', caption: 'ITL-300-V3H Vertical Plate & Die Block Bandsaw' },
      { url: '/assets/itl/hero-slide-2.jpg', caption: 'Vertical Blade Guide & Plate Slitting Close-Up' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
    summary:
      'Vertical bandsaw engineered for tool rooms, mold bases, and plate slitting without moving the heavy workpiece—available in moving table and traveling head designs.',
    detailedDescription:
      'ITL’s Vertical Bandsaw series allows tool & die makers, defense labs, and plate service centers to slit thick alloy plates and contour-cut heavy die blocks effortlessly with hydraulic table feed and integrated blade butt-welder.',
    composition: 'Deep-Throat Vertical Frame + Hydraulic Moving Table + Blade Butt-Welder',
    dosageForm: 'Heavy-Duty Vertical Plate & Contour Bandsaw',
    packaging: 'Reinforced Timber & Steel Crate for Export/Domestic Transit',
    therapeuticUse: 'Die Steel Blocks, Mold Bases & Thick Plate Slitting',
    usageIndications: [
      'Longitudinal slitting and cross-cutting of H13, D2, P20 die blocks and thick rolled plates',
      'Internal contour cutting using the built-in blade shear, butt-welder, and grinder'
    ],
    packagingDetails: [
      { label: 'Standard Built-In Unit', value: 'Blade Butt-Welder + Grinder + Hydraulic Table Feed' },
      { label: 'Custom Stroke Options', value: 'Available in 600 mm, 1500 mm, and 3000 mm Table Strokes' }
    ],
    applications: ['Mold & Die Bases', 'Plate Slitting', 'Extrusion Dies', 'Aerospace & Defense Labs'],
    keyFeatures: [
      'Hydraulic moving table or traveling column head configuration',
      'Integrated blade butt-welder, annealer, and motorized grinder',
      'Precision carbide-faced blade guides with air-jet chip blower',
      'Custom Special Purpose Machine (SPM) vertical strokes up to 3000 mm'
    ],
    specifications: [
      { parameter: 'Throat Depth Range', value: '300 mm to 1,600 mm' },
      { parameter: 'Max Workpiece Height', value: '350 mm to 1,000 mm' },
      { parameter: 'Hydraulic Table Stroke', value: '600 mm to 3,000 mm' },
      { parameter: 'Main Saw Motor', value: '5.5 kW / 7.5 kW VFD' },
      { parameter: 'Net Machine Weight', value: '4,600 kg' }
    ],
    schematicType: 'vertical-bandsaw',
    featuredInHero: true
  },
  {
    id: 'itl-csps-plate-2500',
    modelCode: 'CSPS-OT-2500×100',
    name: 'Circular Saw Plate Cutting Machine (Non-Ferrous & Alloy Plates)',
    category: 'Carbide Circular Saw',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 50,
    maxCapacityMm: 2500,
    capacityLabel: '2500 mm Plate Length × 100 mm Thickness',
    bladeSpeedMpm: 'Up to 1,200 m/min (Non-Ferrous / Alloy)',
    mainMotorKw: '22.0 kW Traveling Saw Carriage',
    cuttingAccuracy: '± 0.10 mm / 1000 mm',
    weightKg: '6,800 kg',
    priceInr: 3450000,
    priceFormatted: '₹34,50,000',
    rating: 5.0,
    reviewCount: 15,
    leadTime: '4–5 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-plate-saw.jpg',
    images: [
      '/assets/itl/prod-plate-saw.jpg',
      '/assets/itl/prod-csnc-100.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-plate-saw.jpg', caption: 'ITL Model CSPS-OT-2500×100 Circular Plate Saw' },
      { url: '/assets/itl/prod-csnc-100.jpg', caption: 'CSNC-100 SPM Non-Ferrous Circular Saw' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=r-kZqssNNfg',
    summary:
      'Overhead/under-table traveling Carbide Circular Plate Sawing system for ultra-flat, milled-quality sizing of aluminum, copper, and alloy steel rolled plates.',
    detailedDescription:
      'Engineered for rolling mills, busbar manufacturers, and aerospace plate processors, the CSPS-OT-2500×100 features full-length hydraulic hold-down cylinders and a servo-driven traveling saw carriage that leaves a milled-grade edge finish.',
    composition: '22 kW Traveling Saw Carriage + Full-Span Hydraulic Hold-Down Beam',
    dosageForm: 'CNC Traveling Circular Plate Saw',
    packaging: 'Heavy Industrial Flat-Bed Crate with Laser Alignment Report',
    therapeuticUse: 'Aluminum, Copper Busbars & Rolled Alloy Plate Sizing',
    usageIndications: [
      'High-speed sizing of rolled aluminum slabs, copper busbars, and alloy plates up to 2,500 mm length',
      'Eliminates secondary edge-milling operations thanks to ±0.10 mm/m linear straightness'
    ],
    packagingDetails: [
      { label: 'Chip Management', value: 'Integrated High-Suction Vacuum Swarf Extractor Included' },
      { label: 'Installation Support', value: 'Laser Straightness Calibration by ITL Engineers' }
    ],
    applications: ['Aluminum Rolling Mills', 'Copper Busbars', 'Aerospace Plate Sizing', 'Tool Steel Plates'],
    keyFeatures: [
      'Full-length hydraulic hold-down cylinders across 2,500 mm cutting span',
      'Servo-driven traveling saw carriage on precision ground linear rails',
      'Vacuum chip extraction + micro-mist blade lubrication system',
      'Leaves milled surface finish eliminating secondary edge milling'
    ],
    specifications: [
      { parameter: 'Max Plate Cutting Length', value: '2,500 mm' },
      { parameter: 'Max Plate Thickness', value: '100 mm' },
      { parameter: 'Traveling Saw Motor', value: '22.0 kW (30 HP) High-Speed Spindle' },
      { parameter: 'Linear Straightness', value: '± 0.10 mm per 1,000 mm' },
      { parameter: 'Net Machine Weight', value: '6,800 kg' }
    ],
    schematicType: 'circular-saw'
  },
  {
    id: 'indore-saws-tct',
    modelCode: 'IST-TCT-CUTTER / BIMETAL',
    name: 'Indore Saws & Tools — TCT Circular Saw Cutters & Bi-Metal Blades',
    category: 'Indore Saws & Tools',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 20,
    maxCapacityMm: 630,
    capacityLabel: 'Ø 250 mm – 630 mm TCT Cutters / M42 & M51 Coils',
    bladeSpeedMpm: 'Up to 220 m/min Rated',
    mainMotorKw: 'Tooling & Consumables Division',
    cuttingAccuracy: '1.8 mm – 2.7 mm Thin-Kerf Geometry',
    weightKg: 'Precision Ground Tooling',
    priceInr: 18500,
    priceFormatted: '₹18,500',
    rating: 4.9,
    reviewCount: 94,
    leadTime: 'Immediate Same-Day Dispatch',
    warranty: '100% Quality & Tooth Geometry Guarantee',
    image: '/assets/itl/prod-blade-cutter.png',
    images: [
      '/assets/itl/prod-blade-cutter.png',
      '/assets/itl/hero-slide-3.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-blade-cutter.png', caption: 'Indore Saws & Tools TCT Circular Saw Cutter' },
      { url: '/assets/itl/hero-slide-3.jpg', caption: 'TCT Cutter Mounted on ITL-CSNC Spindle' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
    summary:
      'Dedicated tooling division manufacturing Cermet & Tungsten Carbide Tipped (TCT) Circular Saw Cutters, HSS Segmental Saws, and M42/M51 Bi-Metal Bandsaw blades.',
    detailedDescription:
      'Indore Saws & Tools manufactures precision thin-kerf TCT and Cermet circular saw blades alongside M42/M51 bi-metal bandsaw loops. Designed specifically for high-speed CNC circular saws and double-column bandsaws to minimize material loss and maximize cuts per blade.',
    composition: 'Tungsten Carbide (TCT) / Japanese Cermet Tips + PVD TiAlN Coating',
    dosageForm: 'Circular Saw Cutters & Welded Bi-Metal Bandsaw Loops',
    packaging: 'Shock-Proof Individual Blade Cassettes & Multi-Pack Master Cartons',
    therapeuticUse: 'High-Speed Billet Slicing & Low-Kerf Alloy Sawing',
    usageIndications: [
      'Replacement and OEM tooling for ITL-CSNC, Nishijimax, Tsune, and Amada circular saws',
      'Custom welded-to-length M42 and M51 bi-metal bandsaw blades for all horizontal/vertical saws'
    ],
    packagingDetails: [
      { label: 'Unit Packaging', value: 'Protective Tooth-Guard Ring in Individual Corrugated Box' },
      { label: 'Dispatch Speed', value: 'Same-Day Express Courier from Indore HQ & USA Warehouse' }
    ],
    applications: ['High-Carbon Steel Cutting', 'Stainless & Superalloys', 'Tube Mill Flying Saws', 'Blade Re-Tipping'],
    keyFeatures: [
      'Triple-chip and chip-breaker tooth geometry for vibration-free cutting',
      'PVD TiAlN / AlCrN multi-layer thermal barrier coatings',
      'In-house CNC blade sharpening and segment replacement service',
      'Massive ready stock at Indore HQ, domestic branches, and USA warehouse'
    ],
    specifications: [
      { parameter: 'Cutter Diameter Range', value: 'Ø 250 mm, 285 mm, 360 mm, 460 mm, 520 mm, 630 mm' },
      { parameter: 'Tooth Tip Material', value: 'Tungsten Carbide (TCT) / Japanese Cermet' },
      { parameter: 'Bi-Metal Bandsaw Grades', value: 'M42 (8% Cobalt) & M51 (10% Cobalt)' },
      { parameter: 'Surface Coating', value: 'PVD TiAlN / AlCrN High-Temp Coating' }
    ],
    schematicType: 'tct-blade',
    featuredInHero: true
  },
  {
    id: 'itl-trading-hydraulics',
    modelCode: 'INDTOOLS-TRADING',
    name: 'Indtools Sales & Services — Hydraulics, Rexroth & Industrial Supply',
    category: 'Trading',
    automation: 'Fully Automatic',
    minCapacityMm: 50,
    maxCapacityMm: 1000,
    capacityLabel: 'OEM Hydraulic Valves, Power Packs & Precision Tooling',
    bladeSpeedMpm: 'Up to 350 Bar Operating Pressure',
    mainMotorKw: 'Division of ITL Industries Ltd.',
    cuttingAccuracy: 'Genuine OEM Certified Components',
    weightKg: 'Ready Stock Inventory',
    priceInr: 95000,
    priceFormatted: '₹95,000',
    rating: 4.8,
    reviewCount: 41,
    leadTime: 'Ex-Stock Indore Supply Store',
    warranty: 'OEM Manufacturer Warranty',
    image: '/assets/itl/logo-main.png',
    images: [
      '/assets/itl/logo-main.png',
      '/assets/itl/prod-350-redwhite.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/logo-main.png', caption: 'Indtools Sales & Services Division' },
      { url: '/assets/itl/prod-350-redwhite.jpg', caption: 'Integrated OEM Hydraulic Power Systems' }
    ],
    summary:
      'Indtools Sales & Services (A Division of ITL Industries Ltd.) operates industrial supply stores and authorized distribution for Bosch Rexroth, Sandvik, Hägglunds, Dantal Hydraulics, and Elgi.',
    detailedDescription:
      'Serving central India and national OEMs for over three decades, Indtools Sales & Services supplies genuine Bosch Rexroth hydraulic valves, pumps, custom manifold power packs, Sandvik cutting tools, and industrial compressors from ready inventory.',
    composition: 'Bosch Rexroth Valves + Sandvik Coromant Tooling + Dantal Cylinders',
    dosageForm: 'OEM Hydraulic Assemblies & Industrial Supply',
    packaging: 'Sealed OEM Cartons with Test Certificates',
    therapeuticUse: 'Industrial Hydraulics, Machine Tools & Plant Maintenance',
    usageIndications: [
      'Genuine replacement hydraulic valves, pumps, and power units for continuous-duty plants',
      'Authorized Sandvik carbide inserts, Elgi air compressors, and Dantal hydraulic cylinders'
    ],
    packagingDetails: [
      { label: 'Authenticity', value: '100% Genuine Factory-Sealed OEM Components' },
      { label: 'Stock Location', value: 'Indtools Supply Store, Indore + Pan-India Shipping' }
    ],
    applications: ['Hydraulic Power Units', 'Bosch Rexroth Valves', 'Sandvik Cutting Tools', 'Industrial Compressors'],
    keyFeatures: [
      'Genuine Bosch Rexroth directional, proportional, and servo hydraulic valves',
      'Custom hydraulic cylinder and power-pack engineering by ITL R&D',
      'Sandvik Coromant & high-performance industrial cutting tool supply',
      'Pan-India field commissioning and ready inventory at Indore HQ'
    ],
    specifications: [
      { parameter: 'Authorized Partner Brands', value: 'Bosch Rexroth, Sandvik, Dantal, Elgi, Hägglunds' },
      { parameter: 'Operating Pressure Rating', value: 'Up to 350 Bar Industrial Hydraulics' },
      { parameter: 'Supply Store Location', value: 'Indore (M.P.) + Pan-India Dispatch' }
    ],
    schematicType: 'hydraulics'
  },
  {
    id: 'itl-450-lmgtv-nc',
    modelCode: 'ITL-450-LMGTV NC',
    name: 'NC Servo Double Column Horizontal Bandsaw Machine',
    category: 'Bandsaw-Horizontal',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 100,
    maxCapacityMm: 450,
    capacityLabel: 'Ø 450 mm Round / 450 × 450 mm Square',
    bladeSpeedMpm: '20 – 100 m/min VFD Controlled',
    mainMotorKw: '5.5 kW + Servo Feed Drive',
    cuttingAccuracy: '± 0.10 mm / 100 mm',
    weightKg: '3,150 kg',
    priceInr: 1560000,
    priceFormatted: '₹15,60,000',
    rating: 4.9,
    reviewCount: 37,
    leadTime: '2–3 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-nc-450.jpg',
    images: [
      '/assets/itl/prod-nc-450.jpg',
      '/assets/itl/prod-horizontal-saw.jpg',
      '/assets/itl/prod-350-redwhite.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-nc-450.jpg', caption: 'ITL-450-LMGTV NC Double Column Horizontal Bandsaw' },
      { url: '/assets/itl/prod-horizontal-saw.jpg', caption: 'Linear Motion Guide (LMG) Twin Column Frame' },
      { url: '/assets/itl/prod-350-redwhite.jpg', caption: 'PLC Touch Control & Hydraulic Clamping Unit' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
    summary:
      'Programmable NC Double Column Horizontal Bandsaw featuring multi-length job memory, hydraulic shuttle indexing, and heavy-duty LMG columns for Ø 450 mm alloy billets.',
    detailedDescription:
      'Built for forging plants, steel service centers, and heavy engineering units, the ITL-450-LMGTV NC automates continuous multi-length bar cutting via a 7-inch PLC HMI. Twin pre-loaded linear guideways ensure straight, vibration-free cuts even on hard die and stainless steels.',
    composition: 'Twin LMG Columns + 7-Inch PLC HMI + Hydraulic Bundle Clamping',
    dosageForm: 'NC Programmable Double Column Bandsaw',
    packaging: 'Heavy-Duty Steel Skid with VCI Export Protection',
    therapeuticUse: 'Medium-Heavy Forging Billets & Multi-Length Batch Cutting',
    usageIndications: [
      'Unmanned multi-batch cutting of Ø 100 mm – Ø 450 mm alloy, carbon, and stainless bars',
      'Program up to 50 different cut lengths and batch quantities in a single continuous cycle'
    ],
    packagingDetails: [
      { label: 'Control Console', value: '7-Inch Color Touchscreen PLC with Auto Diagnostics' },
      { label: 'Included Accessories', value: 'Powered Chip Conveyor + Hydraulic Top Bundle Clamp' }
    ],
    applications: ['Steel Service Centers', 'Heavy Forging Shops', 'Oil & Gas Flanges', 'Bright Bar Mills'],
    keyFeatures: [
      'Programmable PLC/NC multi-length job memory with auto remnant detection',
      'Heavy-duty Linear Motion Guideways (LMG) on twin vertical columns',
      'Stepless VFD blade speed control (20–100 m/min) with digital readout',
      'Hydraulic blade tensioning and motorized swarf cleaning brush'
    ],
    specifications: [
      { parameter: 'Cutting Capacity Round', value: 'Ø 450 mm' },
      { parameter: 'Cutting Capacity Square', value: '450 × 450 mm' },
      { parameter: 'Bandsaw Blade Size', value: '5000 × 41 × 1.3 mm Bi-Metal / TCT' },
      { parameter: 'Main Saw Motor', value: '5.5 kW (7.5 HP) Inverter Duty' },
      { parameter: 'Single Index Stroke', value: '500 mm (Multi-Index up to 9,999 mm)' },
      { parameter: 'Net Machine Weight', value: '3,150 kg' }
    ],
    schematicType: 'horizontal-bandsaw'
  },
  {
    id: 'itl-250-lmgs',
    modelCode: 'ITL-250-LMGS',
    name: 'Semi-Automatic Double Column Horizontal Bandsaw',
    category: 'Bandsaw-Horizontal',
    automation: 'Manual / Semi-Auto',
    minCapacityMm: 40,
    maxCapacityMm: 250,
    capacityLabel: 'Ø 250 mm Round / 250 × 300 mm Rectangular',
    bladeSpeedMpm: '25 – 90 m/min',
    mainMotorKw: '2.2 kW + Hydraulic Downfeed',
    cuttingAccuracy: '± 0.12 mm / 100 mm',
    weightKg: '1,050 kg',
    priceInr: 445000,
    priceFormatted: '₹4,45,000',
    rating: 4.8,
    reviewCount: 82,
    leadTime: 'Ready Stock at Indore Works',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-semi-auto.png',
    images: [
      '/assets/itl/prod-semi-auto.png',
      '/assets/itl/prod-horizontal-saw.jpg'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-semi-auto.png', caption: 'ITL-250-LMGS Semi-Automatic Double Column Bandsaw' },
      { url: '/assets/itl/prod-horizontal-saw.jpg', caption: 'Precision Carbide Blade Guides & Hydraulic Vise' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=r-kZqssNNfg',
    summary:
      'Compact, rugged Semi-Automatic Double Column Bandsaw engineered for job shops, tool rooms, and maintenance workshops demanding fast ROI and rigid LMG accuracy.',
    detailedDescription:
      'The ITL-250-LMGS delivers double-column rigidity in a compact workshop footprint. Featuring hydraulic workpiece clamping, stepless hydraulic downfeed regulation, and automatic frame return after cut completion, it is India’s most reliable workhorse for everyday alloy and structural cutting.',
    composition: 'Compact Twin-Column Frame + Hydraulic Vise + Stepless Downfeed Valve',
    dosageForm: 'Semi-Automatic Horizontal Bandsaw',
    packaging: 'Ex-Works Protective Skid with Standard Roller Stand',
    therapeuticUse: 'Job Shops, Fabrication Workshops & General Engineering',
    usageIndications: [
      'Daily precision cutting of solid bars, pipes, angles, and structural channels up to Ø 250 mm',
      'Low power consumption and minimal floor-space footprint for growing machine shops'
    ],
    packagingDetails: [
      { label: 'Standard Scope', value: 'Machine Unit + Coolant Pump + 1x M42 Bi-Metal Blade + Work Stop' },
      { label: 'Availability', value: 'Ready Stock for Immediate Dispatch from Indore' }
    ],
    applications: ['General Machine Shops', 'Maintenance Workshops', 'Structural Pipes & Channels', 'Tool Rooms'],
    keyFeatures: [
      'Double column guide architecture eliminates hinge-type blade twist',
      'Hydraulic main vise with rapid clamping and automatic bow return',
      'Carbide-faced blade guides with flood coolant delivery at cut zone',
      'Ultra-low maintenance belt & worm-gear drive assembly'
    ],
    specifications: [
      { parameter: 'Cutting Capacity Round', value: 'Ø 250 mm' },
      { parameter: 'Cutting Capacity Flat', value: '250 × 300 mm' },
      { parameter: 'Bi-Metal Blade Size', value: '3505 × 27 × 0.9 mm' },
      { parameter: 'Main Drive Motor', value: '2.2 kW (3 HP)' },
      { parameter: 'Net Machine Weight', value: '1,050 kg' }
    ],
    schematicType: 'horizontal-bandsaw'
  },
  {
    id: 'itl-csnc-100-spm',
    modelCode: 'ITL-CSNC-100 SPM',
    name: 'High-Speed Non-Ferrous & Alloy CNC Carbide Circular Saw',
    category: 'Carbide Circular Saw',
    automation: 'NC / CNC High-Speed',
    minCapacityMm: 20,
    maxCapacityMm: 100,
    capacityLabel: 'Ø 20 mm – 100 mm Aluminum, Copper & Alloy Bars',
    bladeSpeedMpm: '100 – 450 m/min High-RPM Spindle',
    mainMotorKw: '11.0 kW High-Torque VFD',
    cuttingAccuracy: '± 0.05 mm / 100 mm',
    weightKg: '2,950 kg',
    priceInr: 2380000,
    priceFormatted: '₹23,80,000',
    rating: 4.9,
    reviewCount: 27,
    leadTime: '3 Weeks Ex-Works Indore',
    warranty: '12 Months Comprehensive On-Site Warranty',
    image: '/assets/itl/prod-csnc-100.jpg',
    images: [
      '/assets/itl/prod-csnc-100.jpg',
      '/assets/itl/prod-carbide-circular.png',
      '/assets/itl/prod-blade-cutter.png'
    ],
    galleryImages: [
      { url: '/assets/itl/prod-csnc-100.jpg', caption: 'ITL-CSNC-100 SPM High-Speed Circular Saw' },
      { url: '/assets/itl/prod-carbide-circular.png', caption: 'Precision Servo Billet Clamping & Auto Feeder' },
      { url: '/assets/itl/prod-blade-cutter.png', caption: 'Mirror-Finish TCT Thin-Kerf Blade' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=r-kZqssNNfg',
    summary:
      'Ultra-fast CNC Carbide Circular Saw built for Ø 20–100 mm automotive shafts, brass/copper extrusions, and aluminum billets with burr-free mirror cut quality.',
    detailedDescription:
      'Engineered to bridge compact Ø 75 mm and heavy Ø 175 mm circular saws, the ITL-CSNC-100 SPM combines an 11 kW high-RPM inverter spindle with servo ball-screw bar indexing and precision mist lubrication—delivering 6-second cycle times on medium-diameter steel and non-ferrous bars.',
    composition: '11 kW High-RPM Spindle + Servo Ball-Screw Feeder + Mist Lubrication',
    dosageForm: 'Enclosed High-Speed CNC Circular Sawing Line',
    packaging: 'Export-Grade Steel Skid & VCI Moisture Protection',
    therapeuticUse: 'Medium Alloy Shafts, Brass/Copper Extrusions & EV Components',
    usageIndications: [
      'High-speed mass cutting of EV motor shafts, brass fittings, copper rods, and alloy steel blanks',
      'Burr-free ±0.05 mm length accuracy eliminates downstream facing operations'
    ],
    packagingDetails: [
      { label: 'Standard Delivery', value: 'CNC Saw + 6m Inclined Auto Bar Magazine + Swarf Extractor' },
      { label: 'Dispatch Lead Time', value: '3 Weeks Ex-Works Sanwer Road, Indore' }
    ],
    applications: ['EV Powertrain Shafts', 'Copper & Brass Busbars', 'Automotive Tier-1 Forgings', 'Bearing Blanks'],
    keyFeatures: [
      '11 kW high-RPM spindle optimized for both alloy steels and non-ferrous bars',
      'AC servo ball-screw shuttle feed with ±0.05 mm repeatability',
      'Micro-mist lubrication leaves clean, dry, ready-to-machine blanks',
      'Automated trim-cut and end-remnant separation'
    ],
    specifications: [
      { parameter: 'Round Bar Capacity', value: 'Ø 20 mm – Ø 100 mm' },
      { parameter: 'Square Bar Capacity', value: '20 × 20 mm – 85 × 85 mm' },
      { parameter: 'Circular Saw Blade Dia', value: 'Ø 360 mm TCT / Cermet' },
      { parameter: 'Main Spindle Motor', value: '11.0 kW (15 HP) VFD' },
      { parameter: 'Net Machine Weight', value: '2,950 kg' }
    ],
    schematicType: 'circular-saw'
  }
];

export const VERIFIED_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    author: 'Vikramaditya Kulkarni',
    role: 'VP — Forging & Billet Shop Operations',
    company: 'Kalyani Auto Forgings Cluster',
    location: 'Pune, Maharashtra',
    rating: 5,
    date: 'October 2026',
    machineModel: 'ITL-CSNC-150 / 175',
    title: 'Cut cycle time on Ø130mm EN24 bars from 92 seconds down to 18 seconds',
    comment:
      'We replaced four conventional horizontal bandsaws in our closed-die forge shop with two ITL-CSNC-150 CNC Carbide Circular Saws. Billet weight tolerance is within ±8 grams and the cut face is mirror-square.',
    verifiedOutcome: '5.1x Higher Shift Output · ±0.05 mm Indexing Repeatability'
  },
  {
    id: 'rev-2',
    author: 'Sandeep Rajagopalan',
    role: 'Head of Plant Engineering',
    company: 'Southern Precision Alloys & Valves',
    location: 'Coimbatore, Tamil Nadu',
    rating: 5,
    date: 'September 2026',
    machineModel: 'ITL-210-LMGA',
    title: 'Unmatched double-column rigidity and 24-hour service support in Coimbatore',
    comment:
      'We have been running six ITL Double Column LMG bandsaws across 3 shifts for over 7 years. Whenever we need wear parts or TCT blades, ITL’s local service engineer and Indore dispatch team deliver within 24 hours.',
    verifiedOutcome: '99.2% Machine Uptime Across 3-Shift Operation'
  },
  {
    id: 'rev-3',
    author: 'Dr. R. K. Mahajan',
    role: 'Senior Principal Scientist — Metallurgy',
    company: 'Defense & Aerospace Alloy Division',
    location: 'Hyderabad, Telangana',
    rating: 5,
    date: 'August 2026',
    machineModel: 'ITL-560-LMGTV',
    title: 'Indigenous heavy bandsaw handling Titanium & Inconel superalloy blocks effortlessly',
    comment:
      'ITL’s R&D team customized our heavy double-column machine with variable VFD torque control and laser alignment for slicing high-nickel superalloy ingots. Proud to see world-class Make in Bharat heavy machinery.',
    verifiedOutcome: 'Zero Blade Deflection on 520 mm Superalloy Ingots'
  }
];

export interface ExhibitionEvent {
  id: string;
  title: string;
  dateRange: string;
  location: string;
  hallStall: string;
  status: 'Upcoming Registration Open' | 'Live Demo Showcase' | 'Video Showcase';
  image: string;
  youtubeId?: string;
  description: string;
  machinesOnDisplay: string[];
}

export const ITL_EXHIBITIONS: ExhibitionEvent[] = [
  {
    id: 'intec-2026',
    title: 'INTEC – 2026',
    dateRange: 'INTEC Date 04 – 08 June 2026',
    location: 'Place Coimbatore, India (CODISSIA Trade Fair Complex)',
    hallStall: 'ITL Heavy Machinery Pavilion',
    status: 'Upcoming Registration Open',
    image: '/assets/itl/event-intec.png',
    description:
      'Join ITL Industries Ltd. at INTEC 2026 in Coimbatore from 04 to 08 June 2026 for live high-speed cutting demonstrations of our CNC Carbide Circular Saws and Double Column Bandsaws.',
    machinesOnDisplay: ['ITL-CSNC-150 Carbide Saw', 'ITL-350-F CNC Bandsaw', 'Indore Saws TCT Cutters']
  },
  {
    id: 'mach-auto-2026',
    title: 'MACH AUTO EXPO – 2026',
    dateRange: '2026 Industrial Exhibition Showcase',
    location: 'Ludhiana Exhibition Centre, Punjab, India',
    hallStall: 'Metal Cutting & Automation Pavilion',
    status: 'Live Demo Showcase',
    image: '/assets/itl/event-mach-auto.png',
    description:
      'Showcasing high-productivity NC & CNC metal cutting machines, automated bar loaders, and low-kerf TCT tooling for automotive and forging manufacturers.',
    machinesOnDisplay: ['ITL-CNC-75 Circular Saw', 'ITL-210-LMGA Bandsaw', 'Rexroth Hydraulics']
  },
  {
    id: 'imtex-showcase',
    title: '01 ITL Industries Ltd. — IMTEX Exhibition Showcase',
    dateRange: 'IMTEX TV Live Coverage',
    location: 'BIEC Bengaluru · Flagship Exhibition',
    hallStall: 'Watch Official IMTEX Exhibition Video',
    status: 'Video Showcase',
    image: '/assets/itl/event-imtex.jpg',
    youtubeId: 'r-kZqssNNfg',
    description:
      'Watch our official IMTEX TV interview and live machine demonstration highlighting ITL’s indigenous Double Column Bandsaws and High-Speed Circular Sawing lines.',
    machinesOnDisplay: ['Live IMTEX Machine Walkthrough', 'CNC Circular Saw Demo', 'Indigenous R&D Interview']
  }
];

export interface GlobalRegionHub {
  id: string;
  region: string;
  hubTitle: string;
  countriesCovered: string[];
  installationsCount: string;
  leadTimeSupport: string;
  coordinates: { x: number; y: number };
  description: string;
}

export const GLOBAL_PRESENCE_HUBS: GlobalRegionHub[] = [
  {
    id: 'india-hq',
    region: 'India HQ & Pan-India Service Network',
    hubTitle: '111, Sector-B, Sanwer Road, Indore (M.P.) + All Major Cities',
    countriesCovered: [
      'Indore HQ',
      'Mumbai',
      'Pune',
      'Chennai',
      'Coimbatore',
      'Delhi NCR',
      'Ludhiana',
      'Jamshedpur',
      'Bengaluru',
      'Ahmedabad',
      'Hyderabad',
      'Kolkata'
    ],
    installationsCount: '2,250+ Active Machines',
    leadTimeSupport: 'Prompt Nationwide Service & Ready Spares Inventory',
    coordinates: { x: 68, y: 48 },
    description:
      'Servicing is a prime consideration for ITL Industries Ltd. We provide prompt after-sales service in all cities of the country through our qualified and trained service engineers and huge inventory of spares at our head office and branches.'
  },
  {
    id: 'north-america',
    region: 'USA Warehouse & North America',
    hubTitle: 'Dedicated USA Warehouse for Prompt Supply & Replacement',
    countriesCovered: ['United States (USA Warehouse)', 'Canada', 'Mexico'],
    installationsCount: '140+ Installations',
    leadTimeSupport: 'Local USA Warehouse Spares & Machine Stock',
    coordinates: { x: 22, y: 38 },
    description:
      'ITL holds a huge inventory of spares and components for prompt supply and replacement at its Head Office, domestic branches, and the dedicated USA Warehouse.'
  },
  {
    id: 'middle-east-africa',
    region: 'Middle East & Africa',
    hubTitle: 'GCC, Egypt, Kenya, Nigeria & South Africa Export Network',
    countriesCovered: ['UAE', 'Saudi Arabia', 'Oman', 'Qatar', 'Egypt', 'Kenya', 'Nigeria', 'South Africa', 'Tanzania'],
    installationsCount: '240+ Installations',
    leadTimeSupport: '48-Hour Air Freight Spares Support',
    coordinates: { x: 56, y: 52 },
    description:
      'Exporting high-capacity Double Column Bandsaws, Mitre Structural Saws, and CNC Circular Saws across 25+ countries in the Middle East and Africa.'
  },
  {
    id: 'europe-eurasia',
    region: 'Europe & UK',
    hubTitle: 'European Industrial & Forging Installations',
    countriesCovered: ['United Kingdom', 'Germany', 'Italy', 'Poland', 'Turkey'],
    installationsCount: '95+ Installations',
    leadTimeSupport: 'Remote PLC Diagnostics + Express Parts',
    coordinates: { x: 50, y: 30 },
    description:
      'Supplying precision NC/CNC sawing equipment and specialized hydraulic assemblies built to ISO 9001:2015 international quality standards.'
  },
  {
    id: 'apac-australia',
    region: 'Asia-Pacific & Australia',
    hubTitle: 'SE Asia, Far East & Australian Distribution',
    countriesCovered: ['Australia', 'Thailand', 'Vietnam', 'Indonesia', 'Malaysia', 'Sri Lanka', 'Nepal', 'Bangladesh'],
    installationsCount: '130+ Installations',
    leadTimeSupport: 'Regional Dealer & Technical Partners',
    coordinates: { x: 80, y: 62 },
    description:
      'Serving automotive component manufacturers, steel service centers, and heavy engineering plants across ASEAN, South Asia, and Australia.'
  }
];

export const CLIENT_LOGO_ITEMS = [
  { name: 'RRCAT (Dept. of Atomic Energy)', logo: '/assets/itl/client-01.png', tag: 'Atomic Energy Research' },
  { name: 'DRDO — Ministry of Defence', logo: '/assets/itl/client-02.png', tag: 'Defence R&D Organisation' },
  { name: 'ISRO — Indian Space Research', logo: '/assets/itl/client-03.png', tag: 'Space & Aerospace' },
  { name: 'MIDHANI (Mishra Dhatu Nigam)', logo: '/assets/itl/client-04.png', tag: 'Superalloys & Titanium PSU' },
  { name: 'ABB Industrial', logo: '/assets/itl/brand-001.png', tag: 'Global Power & Automation' },
  { name: 'Ford Motor Company', logo: '/assets/itl/brand-008.png', tag: 'Automotive OEM' },
  { name: 'FOMAS Group', logo: '/assets/itl/brand-005.png', tag: 'Global Forgings' },
  { name: 'Firth Steels', logo: '/assets/itl/brand-002.png', tag: 'Specialty Steel Engineering' },
  { name: 'Auto International', logo: '/assets/itl/partner-sandvik.png', tag: 'IATF 16949 Auto Engineering' }
];

export const TRADING_BRAND_PARTNERS = [
  { name: 'SANDVIK', role: 'Industrial Cutting Tools & Carbide Partner', badgeColor: 'bg-sky-700 text-white' },
  { name: 'TATA MOTORS', role: 'Prestigious Automotive OEM Customer', badgeColor: 'bg-blue-900 text-white' },
  { name: 'BOSCH REXROTH', role: 'Authorized Hydraulics & Automation Partner', badgeColor: 'bg-slate-900 text-white' },
  { name: 'ECHLIN', role: 'Precision Automotive Systems', badgeColor: 'bg-slate-800 text-white' },
  { name: 'HÄGGLUNDS', role: 'Heavy Industrial Drive Systems', badgeColor: 'bg-red-700 text-white' },
  { name: 'DANTAL HYDRAULICS', role: 'Total Solutions in Hydraulics', badgeColor: 'bg-blue-800 text-white' },
  { name: 'GENERAL MOTORS (GM)', role: 'Global Powertrain & Forging Line', badgeColor: 'bg-sky-800 text-white' },
  { name: 'ELGI EQUIPMENTS', role: 'Industrial Air & Engineering Partner', badgeColor: 'bg-red-800 text-white' }
];

export const OUR_STANDARDS_BADGES = [
  {
    id: 'std-40-years',
    title: 'An Inspiring Journey of 40 Years',
    subtitle: 'Since 1985 · Indigenous Engineering',
    image: '/assets/itl/logo-40-years.png'
  },
  {
    id: 'std-bse',
    title: 'A BSE Listed Company',
    subtitle: 'Publicly Listed on BSE Since 1993',
    image: '/assets/itl/std-bse.png'
  },
  {
    id: 'std-iso',
    title: 'ISO 9001:2015 Certified',
    subtitle: 'Certified Quality Management System',
    image: '/assets/itl/std-iso.png'
  },
  {
    id: 'std-trusted',
    title: 'Trusted Brand Worldwide',
    subtitle: '2,800+ National & Global Customers',
    image: '/assets/itl/std-trusted.png'
  },
  {
    id: 'std-make-in-india',
    title: 'Proudly Made in India',
    subtitle: '100% Indigenous R&D & Manufacturing',
    image: '/assets/itl/std-made-in-india.png'
  }
];
