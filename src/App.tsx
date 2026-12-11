import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';
import {
  HERO_SLIDES,
  ITL_MACHINES,
  VERIFIED_REVIEWS,
  CLIENT_LOGO_ITEMS,
  OUR_STANDARDS_BADGES
} from './data/companyData';
import { MachineCategory, MachineModel } from './types';
import { HeroSlider } from './components/HeroSlider';
import { ProductsPage } from './components/ProductsPage';
import { ProductDetailView } from './components/ProductDetailView';
import { AdminPanel } from './components/AdminPanel';
import { VideoDemoModal } from './components/VideoDemoModal';
import { CuttingCalculator } from './components/CuttingCalculator';
import { MachineCompareModal } from './components/MachineCompareModal';
import {
  SplitRevealHeading,
  TiltSpotlightCard,
  AnimatedCounter,
  MagneticButton,
  UltraSection
} from './components/UltraMotion';
import {
  ArrowRight,
  ArrowUp,
  Play,
  Pause,
  Search,
  Check,
  Phone,
  Mail,
  MapPin,
  X,
  Globe,
  Menu,
  ChevronLeft,
  ChevronRight,
  Send,
  FileDown,
  Settings,
  Factory,
  Cog,
  ShieldCheck,
  Wrench,
  Layers,
  HardHat,
  Flame,
  Cpu,
  Gauge,
  Zap,
  Ruler,
  Crosshair,
  Scale
} from 'lucide-react';

/** Parse current pathname to determine active route */
function parseRouteFromPath(pathname: string): {
  view: 'home' | 'products' | 'product';
  productId: string | null;
} {
  if (/^\/products\/?$/.test(pathname)) {
    return { view: 'products', productId: null };
  }
  const match = pathname.match(/^\/product\/([^/]+)\/?$/);
  if (match && match[1]) {
    return { view: 'product', productId: decodeURIComponent(match[1]) };
  }
  return { view: 'home', productId: null };
}

/** Compute normalized gauge fill ratios for animated telemetry bars */
function getMachineGaugeLevels(machine: MachineModel) {
  const capRatio = Math.min(1, Math.max(0.28, machine.maxCapacityMm / 1000));
  const kwMatch = machine.mainMotorKw.match(/[\d.]+/);
  const kwNum = kwMatch ? parseFloat(kwMatch[0]) : 5.5;
  const motorRatio = Math.min(1, Math.max(0.32, kwNum / 18));
  const accRatio = machine.cuttingAccuracy.includes('0.05')
    ? 0.96
    : machine.cuttingAccuracy.includes('0.10')
    ? 0.88
    : 0.82;
  const autoRatio =
    machine.automation === 'NC / CNC High-Speed'
      ? 0.98
      : machine.automation === 'Fully Automatic'
      ? 0.84
      : 0.65;

  return { capRatio, motorRatio, accRatio, autoRatio };
}

/** 6 Interactive Expanding Solution Blades */
const SOLUTION_CATEGORIES: {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  capacity: string;
  image: string;
  category: MachineCategory;
  accentColor: string;
}[] = [
  {
    id: 'sol-horizontal',
    index: '01',
    title: 'Horizontal Bandsaw Series',
    shortTitle: 'Horizontal Saws',
    subtitle: 'Double Column LMG · Semi-Auto, Fully Automatic & NC Production Models',
    capacity: '100 mm – 3000 mm',
    image: '/assets/itl/prod-horizontal-saw.jpg',
    category: 'Bandsaw-Horizontal',
    accentColor: '#38BDF8'
  },
  {
    id: 'sol-circular',
    index: '02',
    title: 'CNC Carbide Circular Saws',
    shortTitle: 'Carbide Circular',
    subtitle: 'India’s First Indigenous High-Speed Billet Saws with ±0.05 mm Servo Indexing',
    capacity: 'Ø 40 mm – 200 mm',
    image: '/assets/itl/prod-carbide-circular.png',
    category: 'Carbide Circular Saw',
    accentColor: '#FB940F'
  },
  {
    id: 'sol-miter',
    index: '03',
    title: 'Miter & Angular Bandsaws',
    shortTitle: 'Miter & Angular',
    subtitle: 'Heavy Structural Steel 45°–60° Swivel Frame Angular Cutting Machines',
    capacity: '250 mm – 650 mm',
    image: '/assets/itl/prod-mitre-440.jpg',
    category: 'Bandsaw-Horizontal',
    accentColor: '#10B981'
  },
  {
    id: 'sol-vertical',
    index: '04',
    title: 'Vertical Bandsaw Series',
    shortTitle: 'Vertical Saws',
    subtitle: 'Die Blocks, Heavy Alloy Plate Slitting & Precision Contour Sawing',
    capacity: '300 mm – 3000 mm',
    image: '/assets/itl/prod-vertical-saw.jpg',
    category: 'Bandsaw-Vertical',
    accentColor: '#F43F5E'
  },
  {
    id: 'sol-spm',
    index: '05',
    title: 'Special Purpose & Turnkey',
    shortTitle: 'Turnkey & SPM',
    subtitle: 'Custom Tube Mills, Plate Saws & Automated Material Handling Lines',
    capacity: 'Custom Engineered',
    image: '/assets/itl/prod-plate-saw.jpg',
    category: 'Trading',
    accentColor: '#FB940F'
  },
  {
    id: 'sol-blades',
    index: '06',
    title: 'Blades & Cutters',
    shortTitle: 'Blades & Cutters',
    subtitle: 'Indore Saws & Tools · TCT Circular Cutters, Cermet & M42/M51 Coils',
    capacity: 'Ø 250 mm – 630 mm',
    image: '/assets/itl/prod-blade-cutter.png',
    category: 'Indore Saws & Tools',
    accentColor: '#14B8A6'
  }
];

/** 4 Engineering Quality Pillars with High-Contrast Industrial Color Signatures */
const QUALITY_PILLARS = [
  {
    num: '01',
    title: 'Discover ITL Quality',
    description:
      'ISO 9001:2015 certified metal cutting bandsaws and carbide circular saws built for rigid, straight cuts and maximum blade life.',
    Icon: ShieldCheck,
    topBorder: 'border-t-[#004B95]',
    iconBg: 'bg-[#004B95]',
    numColor: 'text-[#004B95]',
    barBg: 'bg-[#004B95]',
    spotlight: 'rgba(0, 75, 149, 0.16)'
  },
  {
    num: '02',
    title: 'Count on ITL Support',
    description:
      'Vertically integrated in-house machining at our Indore works ensures rapid dispatch of genuine spares, tooling, and technical support.',
    Icon: Wrench,
    topBorder: 'border-t-[#0F766E]',
    iconBg: 'bg-[#0F766E]',
    numColor: 'text-[#0F766E]',
    barBg: 'bg-[#0F766E]',
    spotlight: 'rgba(15, 118, 110, 0.16)'
  },
  {
    num: '03',
    title: 'Rely on ITL Dependability',
    description:
      'Proven across 2,800+ plants in 25+ countries since 1985, our twin-column LMG machines sustain continuous 24/7 production.',
    Icon: Cog,
    topBorder: 'border-t-[#D97706]',
    iconBg: 'bg-[#D97706]',
    numColor: 'text-[#D97706]',
    barBg: 'bg-[#FB940F]',
    spotlight: 'rgba(217, 119, 6, 0.16)'
  },
  {
    num: '04',
    title: 'Experience Top-Notch Service',
    description:
      'Direct access to seasoned sawing application engineers for blade selection, trial cuts, and nationwide on-site commissioning.',
    Icon: Factory,
    topBorder: 'border-t-[#BE123C]',
    iconBg: 'bg-[#BE123C]',
    numColor: 'text-[#BE123C]',
    barBg: 'bg-[#BE123C]',
    spotlight: 'rgba(190, 18, 60, 0.14)'
  }
];

/** 8 Industrial Sectors */
const INDUSTRIAL_SECTORS = [
  { name: 'Automobile & Auto Ancillaries', Icon: Cog },
  { name: 'Steel Plants & Service Centers', Icon: Layers },
  { name: 'Government & Defence Organisations', Icon: ShieldCheck },
  { name: 'Non-Ferrous & Aerospace Alloys', Icon: Cpu },
  { name: 'Precision General Engineering', Icon: Wrench },
  { name: 'Forging & Bright Bar Plants', Icon: Flame },
  { name: 'Construction & Heavy Fabrication', Icon: HardHat },
  { name: 'Refineries, Oil & Gas Pipelines', Icon: Factory }
];

/** 3 Advancing Industry Standards Pillars with Color-Coded Architectural Crowns */
const ADVANCING_PILLARS = [
  {
    index: '01',
    title: 'Innovative Technology',
    description:
      'Backed by our DSIR-recognized R&D wing in Indore, ITL integrates AC servo ball-screw feeding, PLC/CNC touch controls, and rigid modular frames for unmatched accuracy.',
    topBorder: 'border-t-[#004B95]',
    badgeBg: 'bg-[#004B95] text-white',
    spotlight: 'rgba(0, 75, 149, 0.15)'
  },
  {
    index: '02',
    title: 'Leading Machinery',
    description:
      'As pioneers of Double Column Bandsaws and India’s first indigenous CNC Carbide Circular Saws, our 52+ machine models deliver maximum throughput at lowest cost-per-cut.',
    topBorder: 'border-t-[#0F766E]',
    badgeBg: 'bg-[#0F766E] text-white',
    spotlight: 'rgba(15, 118, 110, 0.15)'
  },
  {
    index: '03',
    title: 'Serving Key Sectors',
    description:
      'From automotive forging lines and steel service centers to aerospace, defense, oil & gas, and heavy die-block tool rooms, ITL systems guarantee repeatability and safety.',
    topBorder: 'border-t-[#BE123C]',
    badgeBg: 'bg-[#BE123C] text-white',
    spotlight: 'rgba(190, 18, 60, 0.14)'
  }
];

/** Parallax Dark R&D Section with Scroll-Linked Background Depth */
const ParallaxWorkshopSection: React.FC<{
  onDownloadCatalog: () => void;
  onOpenVideo: () => void;
}> = ({ onDownloadCatalog, onOpenVideo }) => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#040B16] text-white overflow-hidden"
    >
      {/* Crisp Downward V-Arrow Shape Divider */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden leading-none pointer-events-none relative z-20"
      >
        <svg
          viewBox="0 0 1200 52"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-11 fill-[#DCE6F4]"
        >
          <polygon points="0,0 1200,0 600,52" />
        </svg>
      </div>

      <motion.img
        src="/assets/itl/hero-slide-1.jpg"
        alt="ITL Industries Indore Precision Manufacturing Workshop"
        referrerPolicy="no-referrer"
        style={{ y: bgY }}
        className="absolute -inset-y-12 inset-x-0 w-full h-[125%] object-cover opacity-20 pointer-events-none will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 industrial-grid-bg opacity-65 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 86% 22%, rgba(56, 189, 248, 0.34), transparent 46%), radial-gradient(circle at 14% 86%, rgba(251, 148, 15, 0.14), transparent 40%), linear-gradient(115deg, rgba(2, 7, 18, 0.96) 18%, rgba(0, 79, 168, 0.86) 62%, rgba(0, 153, 229, 0.78) 100%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center space-y-6"
      >
        <div className="text-xs sm:text-sm font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
          DSIR-Recognized R&amp;D · Vertical Integration · Indore Works
        </div>

        <SplitRevealHeading
          as="h2"
          text="Engineering Precision Backed by 40+ Years of Indigenous Innovation"
          className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white leading-tight text-balance"
        />

        <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-4xl mx-auto">
          Our deep domain expertise streamlines our clients’ metal cutting workflows for
          uninterrupted shop-floor accuracy. Supported by our in-house R&amp;D center, high
          vertical integration, and ISO 9001:2015 performance validation on every casting,
          gearbox, and hydraulic circuit, ITL delivers bespoke sawing and turnkey solutions
          globally.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            onClick={onDownloadCatalog}
            className="inline-flex items-center gap-2 px-6 py-3.5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Catalog</span>
          </MagneticButton>
          <button
            type="button"
            onClick={onOpenVideo}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[6px] border border-white/30 hover:border-[#38BDF8] hover:bg-white/10 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white transition-all duration-150 cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#FB940F]" />
            <span>Plant Tour Video</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default function App() {
  // Product Catalog State (persisted in localStorage, seamlessly merging any new catalog models)
  const [products, setProducts] = useState<MachineModel[]>(() => {
    try {
      const saved = localStorage.getItem('itl_catalog_products_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(parsed.map((item: MachineModel) => item.id));
          const missingDefaults = ITL_MACHINES.filter((m) => !existingIds.has(m.id));
          return [...parsed, ...missingDefaults];
        }
      }
    } catch {
      // ignore storage errors
    }
    return ITL_MACHINES;
  });

  // URL-Backed Routing State (/, /products, and /product/:id)
  const [route, setRoute] = useState<{
    view: 'home' | 'products' | 'product';
    productId: string | null;
  }>(() => parseRouteFromPath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Framer Motion Spring Scroll Reading Progress Bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001
  });

  // Navigation & Search State
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [navSearchQuery, setNavSearchQuery] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Admin Panel, Video Modal & Side-by-Side Compare State
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [videoModalOpen, setVideoModalOpen] = useState<boolean>(false);
  const [activeVideoId, setActiveVideoId] = useState<string>('corporate-film');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState<boolean>(false);

  const toggleCompareMachine = useCallback((machineId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(machineId)) {
        return prev.filter((id) => id !== machineId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), machineId];
      }
      return [...prev, machineId];
    });
  }, []);

  const selectedCompareMachines = useMemo(
    () =>
      compareIds
        .map((id) => products.find((p) => p.id === id))
        .filter((m): m is MachineModel => Boolean(m)),
    [compareIds, products]
  );

  // Compact Single-Viewport Machine Showroom State
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | MachineCategory>('ALL');
  const [showroomIdx, setShowroomIdx] = useState<number>(0);
  const [showroomDir, setShowroomDir] = useState<number>(1);
  const [showroomAutoPlay, setShowroomAutoPlay] = useState<boolean>(true);
  const [showroomHovered, setShowroomHovered] = useState<boolean>(false);

  const filteredMachines = useMemo(() => {
    if (selectedCategory === 'ALL') return products;
    return products.filter((m) => m.category === selectedCategory);
  }, [products, selectedCategory]);

  // Reset showroom index cleanly when category filter changes
  useEffect(() => {
    setShowroomIdx(0);
    setShowroomDir(1);
  }, [selectedCategory]);

  // Smooth auto-cycle in showroom unless paused or hovered
  useEffect(() => {
    if (
      route.view !== 'home' ||
      !showroomAutoPlay ||
      showroomHovered ||
      filteredMachines.length <= 1
    ) {
      return;
    }
    const timer = setInterval(() => {
      setShowroomDir(1);
      setShowroomIdx((prev) => (prev + 1) % filteredMachines.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [route.view, showroomAutoPlay, showroomHovered, filteredMachines.length]);

  const activeShowroomMachine =
    filteredMachines[showroomIdx % Math.max(1, filteredMachines.length)] || products[0];

  // Interactive Expanding Accordion Blade State (#solutions)
  const [activeSolutionIdx, setActiveSolutionIdx] = useState<number>(0);

  // "Best In Class Bandsaws" Auto-Fade Machine Carousel (2.0s cycle)
  const [showcaseIdx, setShowcaseIdx] = useState<number>(0);
  const [showcasePaused, setShowcasePaused] = useState<boolean>(false);

  useEffect(() => {
    if (route.view !== 'home' || showcasePaused || products.length === 0) return;
    const timer = setInterval(() => {
      setShowcaseIdx((prev) => (prev + 1) % Math.min(products.length, 6));
    }, 2000);
    return () => clearInterval(timer);
  }, [route.view, showcasePaused, products.length]);

  // Contact Us / Request a Quote Form State
  const [selectedProductForEnquiry, setSelectedProductForEnquiry] = useState<string>(
    `${ITL_MACHINES[0].modelCode} — ${ITL_MACHINES[0].name}`
  );
  const [fullName, setFullName] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [technicalNotes, setTechnicalNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedTicket, setSubmittedTicket] = useState<{
    referenceId: string;
    product: string;
  } | null>(null);

  // Footer Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const navigateToHome = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setRoute({ view: 'home', productId: null });
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToProducts = useCallback((category?: 'ALL' | MachineCategory) => {
    if (category) {
      setSelectedCategory(category);
    }
    if (window.location.pathname !== '/products') {
      window.history.pushState({ view: 'products' }, '', '/products');
    }
    setRoute({ view: 'products', productId: null });
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToProduct = useCallback((productId: string) => {
    const targetPath = `/product/${encodeURIComponent(productId)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ productId }, '', targetPath);
    }
    setRoute({ view: 'product', productId });
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback((sectionId: string) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setRoute({ view: 'home', productId: null });
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }, []);

  const handleEnquireProduct = useCallback(
    (productLabel: string) => {
      setSelectedProductForEnquiry(productLabel);
      setTechnicalNotes(
        `Please share technical quotation, delivery schedule, and specifications for ${productLabel}.`
      );
      setSubmittedTicket(null);
      navigateToHomeSection('contact');
    },
    [navigateToHomeSection]
  );

  const handleSaveAdminProduct = (updatedProduct: MachineModel) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === updatedProduct.id);
      const next = exists
        ? prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
        : [updatedProduct, ...prev];
      try {
        localStorage.setItem('itl_catalog_products_v1', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleDownloadCatalogPdf = () => {
    const rows = products
      .map(
        (p) =>
          `<tr>
            <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${p.modelCode}</td>
            <td style="padding:8px 12px;border:1px solid #cbd5e1;">${p.name}</td>
            <td style="padding:8px 12px;border:1px solid #cbd5e1;">${p.category}</td>
            <td style="padding:8px 12px;border:1px solid #cbd5e1;">${p.capacityLabel}</td>
          </tr>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>ITL Industries Ltd. — Complete Product Catalog</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; padding: 32px; }
    h1 { font-size: 22px; color: #040B16; margin-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
    th { background: #004B95; color: #fff; text-align: left; padding: 10px 12px; }
  </style>
</head>
<body>
  <h1>ITL Industries Ltd. (BSE Listed · ISO 9001:2015 Certified)</h1>
  <p>111, Sector-B, Sanwer Road, Indore (M.P.) – 452015 · Tel: +91 (731) 7104400 · info@itl.co.in</p>
  <table>
    <thead><tr><th>Model Code</th><th>Product Name</th><th>Category</th><th>Capacity</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ITL_Industries_Product_Catalog.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const navSearchResults = useMemo(() => {
    if (!navSearchQuery.trim()) return products.slice(0, 4);
    const q = navSearchQuery.toLowerCase();
    return products
      .filter(
        (m) =>
          m.modelCode.toLowerCase().includes(q) ||
          m.name.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.capacityLabel.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [products, navSearchQuery]);

  const activeProduct = useMemo(() => {
    if (route.view !== 'product' || !route.productId) return null;
    return products.find((p) => p.id === route.productId) || null;
  }, [products, route]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !companyName.trim()) {
      setFormError('Please enter your name and company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }

    const refId = `ITL-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      referenceId: refId,
      product: selectedProductForEnquiry
    });
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  const showcaseMachines = products.slice(0, 6);
  const currentShowcaseMachine =
    showcaseMachines[showcaseIdx % showcaseMachines.length] || products[0];

  const gaugeLevels = getMachineGaugeLevels(activeShowroomMachine);

  return (
    <div className="min-h-screen bg-[#040B16] text-[#0f172a] flex flex-col">
      {/* =====================================================================
          CRISP ARCHITECTURAL WHITE HEADER (CLEAN CONTRAST ABOVE DARK HERO BANNER)
         ===================================================================== */}
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b-2 border-[#004B95]/20 transition-shadow duration-200 ${
          isScrolled
            ? 'shadow-[0_12px_32px_-10px_rgba(4,11,22,0.22)]'
            : 'shadow-[0_4px_20px_-6px_rgba(4,11,22,0.12)]'
        }`}
      >
        {/* Spring-Physics Scroll Reading Progress Indicator */}
        <div className="h-[3px] w-full bg-slate-200/80 overflow-hidden">
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#004B95] via-[#008DC9] to-[#FB940F]"
          />
        </div>

        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8 transition-all duration-200 ${
            isScrolled ? 'h-16' : 'h-[74px]'
          }`}
        >
          {/* Zone 1: Brand Mark (Native Seamless Integration on Crisp White Header) */}
          <button
            type="button"
            onClick={navigateToHome}
            className="flex items-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008DC9] rounded-[6px]"
            aria-label="ITL Industries Ltd. Home"
          >
            <img
              src="/assets/itl/itl-header-logo.png"
              alt="ITL Industries Ltd."
              referrerPolicy="no-referrer"
              className={`w-auto object-contain transition-all duration-200 ${
                isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'
              }`}
            />
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#071426]"
          >
            <button
              type="button"
              onClick={navigateToHome}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:bg-[#FB940F] after:transition-all after:duration-200 ${
                route.view === 'home'
                  ? 'text-[#004B95] font-bold after:w-full'
                  : 'text-[#071426] hover:text-[#004B95] after:w-0 hover:after:w-full'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateToProducts('ALL')}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:transition-all after:duration-200 ${
                route.view === 'products' || route.view === 'product'
                  ? 'text-[#004B95] font-bold after:w-full after:bg-[#FB940F]'
                  : 'text-[#071426] hover:text-[#004B95] after:w-0 hover:after:w-full after:bg-[#008DC9]'
              }`}
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => navigateToHomeSection('solutions')}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#071426] hover:text-[#004B95] transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 hover:after:w-full after:bg-[#008DC9] after:transition-all after:duration-200"
            >
              Solutions
            </button>
            <button
              type="button"
              onClick={() => navigateToHomeSection('selector')}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#071426] hover:text-[#0F766E] transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 hover:after:w-full after:bg-[#0F766E] after:transition-all after:duration-200"
            >
              Simulator
            </button>
            <button
              type="button"
              onClick={() => navigateToHomeSection('why-us')}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#071426] hover:text-[#004B95] transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 hover:after:w-full after:bg-[#008DC9] after:transition-all after:duration-200"
            >
              Why Us
            </button>
            <button
              type="button"
              onClick={() => navigateToHomeSection('sectors')}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#071426] hover:text-[#004B95] transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 hover:after:w-full after:bg-[#008DC9] after:transition-all after:duration-200"
            >
              Clientele
            </button>
          </nav>

          {/* Zone 3: Quick Search + Primary Cobalt Magnetic CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search machine catalog"
                className="w-10 h-10 rounded-[6px] border border-slate-200 hover:border-[#008DC9] text-[#071426] hover:text-white bg-[#F3F7FC] hover:bg-[#004B95] flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-lg border border-slate-200 shadow-2xl p-4 z-50"
                  >
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                      <Search className="w-4 h-4 text-[#004B95]" />
                      <input
                        type="text"
                        value={navSearchQuery}
                        onChange={(e) => setNavSearchQuery(e.target.value)}
                        placeholder="Search model code, bandsaw, circular saw..."
                        autoFocus
                        className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        aria-label="Close search"
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 divide-y divide-slate-100 max-h-64 overflow-y-auto">
                      {navSearchResults.length === 0 ? (
                        <div className="py-4 text-xs text-slate-500 text-center">
                          No matching machines found.
                        </div>
                      ) : (
                        navSearchResults.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => navigateToProduct(m.id)}
                            className="w-full py-2.5 flex items-center gap-3 hover:bg-[#F3F7FC] px-2 rounded text-left transition-colors duration-150 cursor-pointer"
                          >
                            <img
                              src={m.image}
                              alt={m.modelCode}
                              referrerPolicy="no-referrer"
                              className="w-12 h-9 object-contain bg-white border border-slate-200 rounded p-0.5 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#040B16] truncate">
                                {m.modelCode}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {m.category} · {m.capacityLabel}
                              </div>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <MagneticButton
              onClick={() => navigateToHomeSection('contact')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request A Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-[6px] bg-[#F3F7FC] text-[#071426] border border-slate-200 hover:border-[#008DC9] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1.5 shadow-2xl"
            >
              {[
                { label: 'Home', action: navigateToHome },
                { label: 'Products Catalog', action: () => navigateToProducts('ALL') },
                { label: 'Solutions', action: () => navigateToHomeSection('solutions') },
                { label: 'Cut-Time Simulator', action: () => navigateToHomeSection('selector') },
                { label: 'Why Choose ITL', action: () => navigateToHomeSection('why-us') },
                { label: 'Sectors & Clientele', action: () => navigateToHomeSection('sectors') },
                { label: 'Download Catalog', action: handleDownloadCatalogPdf }
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="w-full text-left px-4 py-2.5 rounded-[6px] text-sm font-semibold text-[#071426] hover:bg-[#F3F7FC] hover:text-[#004B95] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigateToHomeSection('contact')}
                className="w-full mt-2 py-3 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider text-center cursor-pointer"
              >
                Request A Quote
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          ROUTE SWITCHER: PRODUCTS CATALOG (/products), DETAIL (/product/:id) & HOME
         ===================================================================== */}
      {route.view === 'products' ? (
        <ProductsPage
          products={products}
          initialCategory={selectedCategory}
          compareIds={compareIds}
          onCategoryChange={setSelectedCategory}
          onBackHome={navigateToHome}
          onInspectProduct={navigateToProduct}
          onEnquireProduct={handleEnquireProduct}
          onToggleCompare={toggleCompareMachine}
          onDownloadCatalog={handleDownloadCatalogPdf}
          onOpenVideo={() => {
            setActiveVideoId('corporate-film');
            setVideoModalOpen(true);
          }}
          onOpenSimulator={() => navigateToHomeSection('selector')}
        />
      ) : route.view === 'product' ? (
        <ProductDetailView
          product={activeProduct}
          allProducts={products}
          reviews={VERIFIED_REVIEWS}
          onBackHome={navigateToHome}
          onViewAllProducts={() => navigateToProducts('ALL')}
          onSelectCategory={(category) => navigateToProducts(category)}
          onSelectProduct={(productId) => navigateToProduct(productId)}
          onEnquireProduct={handleEnquireProduct}
        />
      ) : (
        <main className="flex-1">
          {/* =================================================================
              1. DARK CINEMATIC HERO SLIDER (2 USER BANNERS · SPRING SLIDE)
             ================================================================= */}
          <HeroSlider
            slides={HERO_SLIDES}
            products={products}
            onNavigateProduct={navigateToProduct}
            onEnquireProduct={handleEnquireProduct}
            onOpenVideoModal={() => {
              setActiveVideoId('corporate-film');
              setVideoModalOpen(true);
            }}
          />

          {/* =================================================================
              2. COMPACT SINGLE-VIEWPORT INTERACTIVE MACHINE SHOWROOM
                 (ZERO 4-ROW CARD WALL · LEFT KINETIC RAIL + RIGHT 3D OBSIDIAN THEATER)
             ================================================================= */}
          <UltraSection
            id="trending-products"
            className="py-12 sm:py-16 bg-[#EDF3FA] border-b border-slate-200/90"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
              {/* Compact Header + Spring layoutId Category Switcher */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#004B95] mb-1.5">
                    Interactive 3D Machine Showroom
                  </div>
                  <SplitRevealHeading
                    as="h1"
                    text="Trending Bandsaws & Saws"
                    className="text-3xl sm:text-4xl font-display font-bold text-[#040B16] tracking-tight"
                  />
                </div>

                {/* Spring Sliding Segmented Filter Bar */}
                <div className="flex flex-wrap items-center gap-1 bg-white p-1.5 rounded-lg border border-slate-300/80 shadow-xs">
                  {(
                    [
                      { label: 'All', value: 'ALL' },
                      { label: 'Horizontal', value: 'Bandsaw-Horizontal' },
                      { label: 'Vertical', value: 'Bandsaw-Vertical' },
                      { label: 'Circular Saw', value: 'Carbide Circular Saw' },
                      { label: 'Blades & Tools', value: 'Indore Saws & Tools' },
                      { label: 'Turnkey', value: 'Trading' }
                    ] as const
                  ).map((tab) => {
                    const active = selectedCategory === tab.value;
                    return (
                      <button
                        key={tab.value}
                        type="button"
                        onClick={() => setSelectedCategory(tab.value)}
                        className={`relative px-3.5 py-2 rounded-[6px] text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-[#040B16] hover:text-[#004B95]'
                        }`}
                      >
                        {active && (
                          <motion.div
                            layoutId="activeCatalogTab"
                            transition={{ type: 'spring', stiffness: 480, damping: 32 }}
                            className="absolute inset-0 bg-[#040B16] rounded-[6px] shadow-sm border-b-2 border-[#FB940F]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* MASTER-DETAIL SINGLE-SCREEN INTERACTIVE SHOWROOM */}
              <div
                onMouseEnter={() => setShowroomHovered(true)}
                onMouseLeave={() => setShowroomHovered(false)}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
              >
                {/* LEFT 4 COLUMNS: Crisp Pure-White Interactive Machine Index Rail */}
                <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/90 shadow-md p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between px-2.5 pb-2.5 mb-2 border-b border-slate-200 text-xs font-mono-tech">
                    <span className="font-bold text-[#040B16] uppercase tracking-wider">
                      Select Model ({filteredMachines.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowroomAutoPlay((p) => !p)}
                      className="inline-flex items-center gap-1 text-[#004B95] hover:text-[#FB940F] font-semibold transition-colors cursor-pointer"
                    >
                      {showroomAutoPlay ? (
                        <>
                          <Pause className="w-3 h-3" />
                          <span>Auto</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3" />
                          <span>Paused</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Scrollable Compact Machine List (Never Balloons Vertical Page Height!) */}
                  <div className="space-y-1.5 max-h-[430px] overflow-y-auto showroom-rail-scroll pr-1">
                    {filteredMachines.map((machine, idx) => {
                      const active = machine.id === activeShowroomMachine.id;
                      return (
                        <button
                          key={machine.id}
                          type="button"
                          onMouseEnter={() => {
                            setShowroomDir(idx >= showroomIdx ? 1 : -1);
                            setShowroomIdx(idx);
                          }}
                          onClick={() => {
                            setShowroomDir(idx >= showroomIdx ? 1 : -1);
                            setShowroomIdx(idx);
                          }}
                          className={`relative w-full text-left p-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer ${
                            active ? 'text-white' : 'text-[#040B16] hover:bg-white'
                          }`}
                        >
                          {active && (
                            <motion.div
                              layoutId="activeShowroomRail"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 bg-gradient-to-r from-[#040B16] via-[#081D3B] to-[#004B95] rounded-lg shadow-lg"
                            />
                          )}

                          <div className="relative z-10 w-14 h-11 rounded-[5px] bg-white p-1 flex items-center justify-center shrink-0 border border-slate-200/70">
                            <img
                              src={machine.image}
                              alt={machine.modelCode}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>

                          <div className="relative z-10 min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-xs font-display font-bold truncate ${
                                  active ? 'text-white' : 'text-[#040B16]'
                                }`}
                              >
                                {machine.modelCode}
                              </span>
                              <span
                                className={`text-[10px] font-mono-tech font-bold shrink-0 ${
                                  active ? 'text-[#FB940F]' : 'text-slate-400'
                                }`}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                            </div>
                            <div
                              className={`text-[11px] truncate mt-0.5 ${
                                active ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {machine.capacityLabel}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Rail Footer Controls */}
                  <div className="pt-3 mt-2 border-t border-slate-200/80 px-2 flex items-center justify-between">
                    <span className="text-[11px] font-mono-tech text-slate-500">
                      Model{' '}
                      <strong className="text-[#040B16]">
                        {String((showroomIdx % Math.max(1, filteredMachines.length)) + 1).padStart(
                          2,
                          '0'
                        )}
                      </strong>{' '}
                      / {String(filteredMachines.length).padStart(2, '0')}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setShowroomDir(-1);
                          setShowroomIdx(
                            (prev) =>
                              (prev - 1 + filteredMachines.length) % filteredMachines.length
                          );
                        }}
                        aria-label="Previous machine"
                        className="w-8 h-8 rounded-[5px] bg-white border border-slate-200 hover:border-[#008DC9] hover:bg-[#040B16] hover:text-white text-[#040B16] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowroomDir(1);
                          setShowroomIdx((prev) => (prev + 1) % filteredMachines.length);
                        }}
                        aria-label="Next machine"
                        className="w-8 h-8 rounded-[5px] bg-white border border-slate-200 hover:border-[#008DC9] hover:bg-[#040B16] hover:text-white text-[#040B16] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToProducts(selectedCategory)}
                        className="ml-1 px-2.5 h-8 rounded-[5px] bg-[#004B95] hover:bg-[#040B16] text-white text-[11px] font-display font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>All</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* RIGHT 8 COLUMNS: SIGNATURE DARK GRADIENT 3D KINETIC THEATER STAGE */}
                <div className="lg:col-span-8 relative rounded-xl itl-dark-gradient text-white overflow-hidden border border-[#0D2545] shadow-[0_28px_70px_-18px_rgba(4,11,22,0.65)] flex flex-col justify-between">
                  {/* Live Auto-Cycle Top Progress Beam */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 z-30">
                    {showroomAutoPlay && !showroomHovered && filteredMachines.length > 1 && (
                      <div
                        key={activeShowroomMachine.id}
                        className="h-full w-full bg-gradient-to-r from-[#008DC9] via-[#38BDF8] to-[#FB940F] animate-showroom-progress"
                      />
                    )}
                  </div>

                  {/* Subtle Drifting Cyan Aurora */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-24 -left-16 w-80 h-80 rounded-full blur-3xl animate-aurora-drift pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(0, 141, 201, 0.38) 0%, transparent 70%)'
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-24 -right-12 w-72 h-72 rounded-full blur-3xl animate-aurora-drift pointer-events-none"
                    style={{
                      animationDelay: '2.5s',
                      background:
                        'radial-gradient(circle, rgba(251, 148, 15, 0.22) 0%, transparent 70%)'
                    }}
                  />

                  <AnimatePresence mode="wait" custom={showroomDir}>
                    <motion.div
                      key={activeShowroomMachine.id}
                      custom={showroomDir}
                      initial={{ opacity: 0, x: showroomDir > 0 ? 34 : -34 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: showroomDir > 0 ? -24 : 24 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full gap-6"
                    >
                      {/* Top Row: Visual 3D Orbital Stage + Machine Headline */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        {/* Left 6 Cols: Orbital Rings + Floating Studio Pedestal + Laser Scan */}
                        <div
                          onClick={() => navigateToProduct(activeShowroomMachine.id)}
                          className="md:col-span-6 relative flex items-center justify-center py-4 cursor-pointer group"
                        >
                          {/* Dual Counter-Rotating Precision Engineering Rings */}
                          <div
                            aria-hidden="true"
                            className="absolute w-60 h-60 sm:w-64 sm:h-64 rounded-full border border-dashed border-[#38BDF8]/35 animate-orbit-slow pointer-events-none"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute w-52 h-52 sm:w-56 sm:h-56 rounded-full border border-[#FB940F]/25 animate-orbit-reverse pointer-events-none"
                          />

                          {/* Floating Pure-White Lighted Pedestal */}
                          <motion.div
                            initial={{
                              opacity: 0,
                              scale: 0.88,
                              rotateY: showroomDir > 0 ? -16 : 16,
                              filter: 'blur(6px)'
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              rotateY: 0,
                              filter: 'blur(0px)'
                            }}
                            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                            style={{ transformPerspective: 900 }}
                            className="relative z-10 w-full max-w-[300px] h-56 sm:h-60 bg-white rounded-xl p-5 shadow-[0_24px_60px_-12px_rgba(0,141,201,0.45)] flex items-center justify-center overflow-hidden"
                          >
                            {/* Subtle Cyan Precision Scan Line */}
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#008DC9]/0 via-[#38BDF8]/25 to-[#008DC9]/0 animate-laser-scan pointer-events-none"
                            />
                            <img
                              src={activeShowroomMachine.image}
                              alt={activeShowroomMachine.name}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain animate-levitate transition-transform duration-300 group-hover:scale-108"
                            />
                          </motion.div>
                        </div>

                        {/* Right 6 Cols: Machine Identity & Quick Highlights */}
                        <div className="md:col-span-6 space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech">
                            <span className="text-[#38BDF8] font-bold uppercase tracking-wider">
                              {activeShowroomMachine.category}
                            </span>
                            <span aria-hidden="true" className="text-slate-500">
                              ·
                            </span>
                            <span className="text-[#FB940F] font-semibold">
                              {activeShowroomMachine.automation}
                            </span>
                          </div>

                          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                            {activeShowroomMachine.modelCode}
                          </h2>

                          <div className="text-sm font-semibold text-slate-200 leading-snug">
                            {activeShowroomMachine.name}
                          </div>

                          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                            {activeShowroomMachine.summary}
                          </p>

                          <div className="pt-2 flex flex-wrap items-center gap-3">
                            <MagneticButton
                              onClick={() => navigateToProduct(activeShowroomMachine.id)}
                              className="inline-flex items-center gap-2 px-5 py-3 indotech-btn text-xs font-display font-bold uppercase tracking-wider cursor-pointer"
                            >
                              <span>Inspect Full Machine</span>
                              <ArrowRight className="w-4 h-4" />
                            </MagneticButton>

                            <button
                              type="button"
                              onClick={() =>
                                handleEnquireProduct(
                                  `${activeShowroomMachine.modelCode} — ${activeShowroomMachine.name}`
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-[6px] border border-white/25 hover:border-[#38BDF8] hover:bg-white/10 text-xs font-display font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
                            >
                              <span>Get Quote</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleCompareMachine(activeShowroomMachine.id)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-3 rounded-[6px] border text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                                compareIds.includes(activeShowroomMachine.id)
                                  ? 'bg-[#0F766E] border-[#14B8A6] text-white'
                                  : 'border-white/25 hover:border-[#FB940F] hover:bg-white/10 text-slate-200 hover:text-white'
                              }`}
                            >
                              <Scale className="w-3.5 h-3.5" />
                              <span>
                                {compareIds.includes(activeShowroomMachine.id)
                                  ? 'Comparing'
                                  : '+ Compare'}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Row: 4 Physically Animated Spring Spec Telemetry Gauges */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                        {[
                          {
                            icon: Ruler,
                            label: 'Cutting Capacity',
                            value: activeShowroomMachine.capacityLabel,
                            ratio: gaugeLevels.capRatio
                          },
                          {
                            icon: Crosshair,
                            label: 'Accuracy',
                            value: activeShowroomMachine.cuttingAccuracy,
                            ratio: gaugeLevels.accRatio
                          },
                          {
                            icon: Zap,
                            label: 'Main Motor',
                            value: activeShowroomMachine.mainMotorKw,
                            ratio: gaugeLevels.motorRatio
                          },
                          {
                            icon: Gauge,
                            label: 'Blade Speed',
                            value: activeShowroomMachine.bladeSpeedMpm,
                            ratio: gaugeLevels.autoRatio
                          }
                        ].map((metric, mIdx) => {
                          const MetricIcon = metric.icon;
                          return (
                            <div
                              key={metric.label}
                              className="p-3 rounded-lg bg-white/[0.05] border border-white/10 space-y-1.5"
                            >
                              <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase text-[#38BDF8]">
                                <MetricIcon className="w-3.5 h-3.5 text-[#FB940F]" />
                                <span>{metric.label}</span>
                              </div>
                              <div className="text-xs font-mono-tech font-bold text-white line-clamp-1">
                                {metric.value}
                              </div>
                              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  animate={{ scaleX: metric.ratio }}
                                  transition={{
                                    duration: 0.55,
                                    delay: 0.08 + mIdx * 0.06,
                                    ease: [0.16, 1, 0.3, 1]
                                  }}
                                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#008DC9] via-[#38BDF8] to-[#FB940F]"
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </UltraSection>

          {/* =================================================================
              3. DARK OBSIDIAN SECTION — "A NEW DIMENSION OF PERFORMANCE"
                 (Animated Counters + 2.0s Auto-Fade Flagship Stage)
             ================================================================= */}
          <UltraSection
            id="performance"
            className="relative py-16 sm:py-20 bg-[#040B16] text-white overflow-hidden"
          >
            <img
              src="/assets/itl/hero-slide-2.jpg"
              alt="ITL Industries Manufacturing Hall"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 industrial-grid-bg pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 88% 18%, rgba(56, 189, 248, 0.34), transparent 46%), radial-gradient(circle at 12% 88%, rgba(251, 148, 15, 0.14), transparent 40%), linear-gradient(115deg, rgba(2, 7, 18, 0.97) 18%, rgba(0, 79, 168, 0.88) 62%, rgba(0, 153, 229, 0.80) 100%)'
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 6 Cols: Narrative + Animated Counters */}
              <motion.div
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="text-xs sm:text-sm font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                  High Quality · High Rigidity · High Efficiency
                </div>

                <SplitRevealHeading
                  as="h2"
                  text="A New Dimension of Performance"
                  className="text-3xl sm:text-4xl lg:text-[42px] font-display font-bold leading-[1.12] text-white text-balance"
                />

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  ITL Industries Ltd. builds India’s benchmark range of Double Column Horizontal
                  Bandsaws, Vertical Plate Saws, High-Speed CNC Carbide Circular Saws, and Turnkey
                  Material Handling Systems — engineered in Indore for 24/7 industrial precision
                  since 1985.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/15">
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-bold text-[#FB940F] font-mono-tech">
                      <AnimatedCounter target={1985} />
                    </div>
                    <div className="text-xs text-slate-300">Established</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-bold text-[#FB940F] font-mono-tech">
                      <AnimatedCounter target={2800} suffix="+" formatCommas />
                    </div>
                    <div className="text-xs text-slate-300">Active Plants</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-bold text-[#FB940F] font-mono-tech">
                      <AnimatedCounter target={52} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-300">Machine Models</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-bold text-[#FB940F] font-mono-tech">
                      <AnimatedCounter target={25} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-300">Export Nations</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton
                    onClick={() => navigateToProducts('ALL')}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <span>See All Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveVideoId('corporate-film');
                      setVideoModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[6px] border border-white/25 hover:border-[#38BDF8] hover:bg-white/10 text-xs sm:text-sm font-display font-semibold text-white transition-all duration-150 cursor-pointer"
                  >
                    <Play className="w-4 h-4 text-[#FB940F]" />
                    <span>Watch Corporate Film</span>
                  </button>
                </div>
              </motion.div>

              {/* Right 6 Cols: 2.0s Auto-Fade Flagship Stage */}
              <motion.div
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
                onMouseEnter={() => setShowcasePaused(true)}
                onMouseLeave={() => setShowcasePaused(false)}
              >
                <div className="flex items-end justify-between mb-3.5">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                      Best In Class Bandsaws
                    </h3>
                    <div className="mt-1 w-14 h-[3px] bg-[#FB940F] rounded-full" />
                  </div>
                  <div className="text-xs font-mono-tech text-[#38BDF8]">
                    0{(showcaseIdx % showcaseMachines.length) + 1} / 0{showcaseMachines.length}
                  </div>
                </div>

                <div
                  onClick={() => navigateToProduct(currentShowcaseMachine.id)}
                  className="bg-white rounded-xl p-6 sm:p-7 shadow-[0_28px_65px_-16px_rgba(0,0,0,0.55)] cursor-pointer group overflow-hidden relative"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100">
                    {!showcasePaused && (
                      <div
                        key={currentShowcaseMachine.id}
                        className="h-full w-full bg-gradient-to-r from-[#004B95] via-[#008DC9] to-[#FB940F] animate-showcase-progress"
                      />
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentShowcaseMachine.id}
                      initial={{ opacity: 0, x: 20, scale: 0.96, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -20, scale: 0.96, filter: 'blur(4px)' }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="h-52 sm:h-60 w-full flex items-center justify-center bg-[#F3F7FC] rounded-lg p-4 overflow-hidden">
                        <img
                          src={currentShowcaseMachine.image}
                          alt={currentShowcaseMachine.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain transition-transform duration-250 group-hover:scale-106"
                        />
                      </div>

                      <div className="mt-4 space-y-1">
                        <div className="text-xs font-mono-tech font-semibold text-[#008DC9]">
                          {currentShowcaseMachine.category} · {currentShowcaseMachine.capacityLabel}
                        </div>
                        <h4 className="text-xl sm:text-2xl font-display font-bold text-[#040B16] group-hover:text-[#004B95] transition-colors">
                          {currentShowcaseMachine.modelCode}
                        </h4>
                        <p className="text-sm text-slate-600 line-clamp-1">
                          {currentShowcaseMachine.name}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-1.5">
                      {showcaseMachines.map((m, idx) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setShowcaseIdx(idx)}
                          aria-label={`View ${m.modelCode}`}
                          className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                            idx === showcaseIdx % showcaseMachines.length
                              ? 'w-7 bg-[#040B16]'
                              : 'w-2 bg-slate-300 hover:bg-[#008DC9]'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setShowcaseIdx(
                            (prev) =>
                              (prev - 1 + showcaseMachines.length) %
                              showcaseMachines.length
                          )
                        }
                        aria-label="Previous featured machine"
                        className="w-8 h-8 rounded-[5px] border border-slate-200 hover:border-[#008DC9] text-[#040B16] hover:bg-[#008DC9] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setShowcaseIdx((prev) => (prev + 1) % showcaseMachines.length)
                        }
                        aria-label="Next featured machine"
                        className="w-8 h-8 rounded-[5px] border border-slate-200 hover:border-[#008DC9] text-[#040B16] hover:bg-[#008DC9] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </UltraSection>

          {/* =================================================================
              4. LIGHT SECTION — ULTRA INTERACTIVE EXPANDING BLADES DECK
                 ("Solution for Every Need" · Hover/Click Any Blade to Expand!)
             ================================================================= */}
          <UltraSection id="solutions" className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <div className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0F766E] mb-2">
                    Interactive Division Showcase
                  </div>
                  <SplitRevealHeading
                    as="h2"
                    text="Solution for Every Need"
                    className="text-3xl sm:text-4xl font-display font-bold text-[#040B16]"
                  />
                  <div className="mt-3 w-20 h-[3.5px] bg-gradient-to-r from-[#004B95] via-[#0F766E] to-[#FB940F] rounded-full" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
                  Hover or click any division panel to expand its full machine architecture and
                  jump directly to its catalog range.
                </p>
              </div>

              {/* DESKTOP: Interactive Expanding Horizontal Obsidian Blades with Color-Coded Crowns */}
              <div className="hidden lg:flex h-[440px] gap-3">
                {SOLUTION_CATEGORIES.map((item, idx) => {
                  const isActive = idx === activeSolutionIdx;
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      onMouseEnter={() => setActiveSolutionIdx(idx)}
                      onClick={() => {
                        if (isActive) {
                          navigateToProducts(item.category);
                        } else {
                          setActiveSolutionIdx(idx);
                        }
                      }}
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      style={{ borderTopColor: item.accentColor }}
                      className={`relative rounded-xl overflow-hidden cursor-pointer border border-t-[4px] transition-colors duration-250 itl-dark-gradient ${
                        isActive
                          ? 'flex-[3.6] border-x-[#38BDF8]/70 border-b-[#38BDF8]/70 shadow-[0_26px_64px_-18px_rgba(4,11,22,0.62)]'
                          : 'flex-[0.68] border-x-white/12 border-b-white/12 hover:border-x-white/30 opacity-95 hover:opacity-100'
                      }`}
                    >
                      {/* Active Expanded Content */}
                      {isActive ? (
                        <motion.div
                          key={`${item.id}-expanded`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.25 }}
                          className="relative z-10 h-full p-7 grid grid-cols-12 gap-6 items-center text-white"
                        >
                          <div className="col-span-6 h-full bg-white rounded-lg p-5 flex items-center justify-center shadow-xl overflow-hidden">
                            <motion.img
                              src={item.image}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                              className="max-h-64 w-auto object-contain animate-levitate"
                            />
                          </div>

                          <div className="col-span-6 flex flex-col justify-between h-full py-2">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between text-xs font-mono-tech">
                                <span
                                  className="font-bold"
                                  style={{ color: item.accentColor }}
                                >
                                  DIVISION {item.index}
                                </span>
                                <span className="text-slate-200 font-semibold">{item.capacity}</span>
                              </div>

                              <h3 className="text-2xl xl:text-3xl font-display font-bold text-white leading-tight">
                                {item.title}
                              </h3>

                              <p className="text-sm text-slate-300 leading-relaxed">
                                {item.subtitle}
                              </p>
                            </div>

                            <div className="pt-4">
                              <MagneticButton
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigateToProducts(item.category);
                                }}
                                className="inline-flex items-center gap-2 px-6 py-3 indotech-btn text-xs font-display font-bold uppercase tracking-wider cursor-pointer"
                              >
                                <span>Explore Series</span>
                                <ArrowRight className="w-4 h-4" />
                              </MagneticButton>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        /* Collapsed Sleek Vertical Architectural Blade */
                        <div className="relative z-10 h-full py-6 px-3 flex flex-col items-center justify-between text-white">
                          <span
                            className="text-sm font-mono-tech font-bold"
                            style={{ color: item.accentColor }}
                          >
                            {item.index}
                          </span>

                          <div
                            className="text-sm font-display font-bold tracking-wider uppercase text-slate-100 whitespace-nowrap"
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                          >
                            {item.shortTitle}
                          </div>

                          <div
                            className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center"
                            style={{ color: item.accentColor }}
                          >
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* MOBILE / TABLET: Clean Interactive Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
                {SOLUTION_CATEGORIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToProducts(item.category)}
                    className="itl-dark-gradient text-white rounded-xl p-5 text-left border border-[#0B213E] space-y-4 cursor-pointer"
                  >
                    <div className="h-40 bg-white rounded-lg p-3 flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-mono-tech text-[#FB940F] font-bold">
                        {item.index} · {item.capacity}
                      </div>
                      <h3 className="text-lg font-display font-bold mt-1">{item.title}</h3>
                      <p className="text-xs text-slate-300 mt-1">{item.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </UltraSection>

          {/* =================================================================
              5. EXECUTIVE AMBER/GOLD CONTRAST STRIP — "FIND THE RIGHT MACHINE"
             ================================================================= */}
          <UltraSection className="itl-amber-contrast-band py-12 sm:py-14 border-y border-[#040B16]/12">
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono-tech font-bold uppercase tracking-[0.2em] text-[#040B16]/75">
                  Precision Selection · 52+ Engineered Models
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#040B16] text-balance">
                  Find the Right Machine for Your Requirements
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#040B16]/85 max-w-2xl">
                  Compare 52+ Horizontal, Vertical, and CNC Carbide Circular Sawing models tailored
                  to your cutting capacity.
                </p>
              </div>

              <MagneticButton
                onClick={() => navigateToProducts('ALL')}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 indotech-btn-dark text-xs sm:text-sm font-display font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See Products</span>
                <ArrowRight className="w-4 h-4 text-[#FB940F]" />
              </MagneticButton>
            </div>
          </UltraSection>

          {/* =================================================================
              6. DEEPER STEEL-SLATE HIGH-CONTRAST SECTION — "WHY CHOOSE ITL"
                 (4 Color-Coded Industrial Engineering Pillars)
             ================================================================= */}
          <UltraSection id="why-us" className="py-16 sm:py-20 bg-[#DCE6F4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#004B95] mb-2">
                  The ITL Engineering Advantage
                </div>
                <SplitRevealHeading
                  as="h2"
                  text="We Are Looking Forward to Solve Your Sawing Tasks"
                  className="text-3xl sm:text-4xl font-display font-bold text-[#040B16] text-balance"
                />
                <div className="mt-3 mx-auto w-24 h-[3.5px] bg-gradient-to-r from-[#004B95] via-[#0F766E] via-60% to-[#BE123C] rounded-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {QUALITY_PILLARS.map((pillar, idx) => {
                  const IconComponent = pillar.Icon;
                  return (
                    <TiltSpotlightCard
                      key={pillar.num}
                      delay={idx * 0.05}
                      spotlightColor={pillar.spotlight}
                      className={`group bg-white rounded-xl border border-slate-200/90 border-t-[5px] ${pillar.topBorder} p-6 shadow-md hover:shadow-[0_24px_44px_-14px_rgba(4,11,22,0.25)] transition-all duration-200 flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className={`w-11 h-11 rounded-lg ${pillar.iconBg} text-white flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-108`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <span
                            className={`text-2xl font-display font-extrabold ${pillar.numColor} opacity-35 group-hover:opacity-100 font-mono-tech transition-opacity duration-180`}
                          >
                            {pillar.num}
                          </span>
                        </div>

                        <h3 className="text-lg font-display font-bold text-[#040B16] mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>

                      <div
                        className={`mt-5 h-[3.5px] w-12 group-hover:w-full ${pillar.barBg} rounded-full transition-all duration-250`}
                      />
                    </TiltSpotlightCard>
                  );
                })}
              </div>
            </div>
          </UltraSection>

          {/* =================================================================
              7. DARK PARALLAX SECTION — V-ARROW DIVIDER + R&D WORKSHOP
             ================================================================= */}
          <ParallaxWorkshopSection
            onDownloadCatalog={handleDownloadCatalogPdf}
            onOpenVideo={() => {
              setActiveVideoId('corporate-film');
              setVideoModalOpen(true);
            }}
          />

          {/* =================================================================
              8. FORGED CARBON-GRAPHITE CONTRAST BAND — "SEEKING GUIDANCE?"
             ================================================================= */}
          <UltraSection className="itl-graphite-contrast-band py-12 sm:py-14 text-white border-y-[3px] border-[#FB940F]">
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="md:border-l-4 md:border-[#FB940F] md:pl-5 space-y-1">
                <div className="text-[11px] font-mono-tech font-bold uppercase tracking-[0.2em] text-[#FB940F]">
                  Direct Application Engineering Desk
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Seeking Guidance? Let’s Connect Now!
                </h2>
                <p className="text-sm sm:text-base text-slate-300">
                  Speak directly with our Indore application engineers for machine selection,
                  cycle-time estimates, or turnkey line layouts.
                </p>
              </div>

              <MagneticButton
                onClick={() => navigateToHomeSection('contact')}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </UltraSection>

          {/* =================================================================
              8B. INTERACTIVE CUTTING CYCLE-TIME SIMULATOR & MACHINE FINDER
             ================================================================= */}
          <CuttingCalculator
            products={products}
            onInspectProduct={navigateToProduct}
            onSelectModelForQuote={(modelLabel, notes) => {
              setSelectedProductForEnquiry(modelLabel);
              setTechnicalNotes(notes);
              setSubmittedTicket(null);
              navigateToHomeSection('contact');
            }}
          />

          {/* =================================================================
              9. DARK OBSIDIAN SECTION — DUAL-ROW OPPOSING KINETIC MARQUEES
             ================================================================= */}
          <UltraSection
            id="sectors"
            className="relative itl-dark-gradient py-16 text-white overflow-hidden space-y-12"
          >

            <div className="relative z-10 space-y-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                <div className="text-xs font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#38BDF8] mb-1.5">
                  Cross-Industry Installations
                </div>
                <SplitRevealHeading
                  as="h2"
                  text="Sectors We Serve & Esteemed Clientele"
                  className="text-2xl sm:text-3xl font-display font-bold text-white"
                />
                <div className="mt-2.5 mx-auto w-16 h-[3px] bg-[#FB940F] rounded-full" />
              </div>

              <div className="overflow-hidden">
                <div className="itl-marquee-left gap-4 px-3">
                  {[...INDUSTRIAL_SECTORS, ...INDUSTRIAL_SECTORS].map((sector, idx) => {
                    const SectorIcon = sector.Icon;
                    return (
                      <div
                        key={`${sector.name}-${idx}`}
                        className="w-64 shrink-0 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-xs border border-white/15 hover:border-[#38BDF8] rounded-lg px-5 py-4 flex items-center gap-3.5 transition-colors duration-150"
                      >
                        <div className="w-10 h-10 rounded-md bg-[#FB940F] text-[#040B16] flex items-center justify-center shrink-0">
                          <SectorIcon className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-display font-semibold text-white leading-snug">
                          {sector.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="relative z-10 overflow-hidden">
              <div className="itl-marquee-right gap-4 px-3">
                {[...CLIENT_LOGO_ITEMS, ...CLIENT_LOGO_ITEMS].map((client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    title={client.name}
                    className="w-40 h-20 shrink-0 bg-white rounded-lg p-3 flex items-center justify-center shadow-md transition-transform duration-150 hover:scale-105"
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-12 max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </UltraSection>

          {/* =================================================================
              10. WARM BRONZE-SANDSTONE HIGH-CONTRAST SECTION — "ADVANCING STANDARDS"
             ================================================================= */}
          <UltraSection className="py-16 sm:py-20 bg-[#E5DCCD] border-y-2 border-[#D2C5B0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#BE123C] mb-2">
                  Certified Benchmarks
                </div>
                <SplitRevealHeading
                  as="h2"
                  text="Advancing Industry Standards"
                  className="text-3xl sm:text-4xl font-display font-bold text-[#040B16]"
                />
                <div className="mt-3 mx-auto w-24 h-[3.5px] bg-gradient-to-r from-[#004B95] via-[#0F766E] to-[#BE123C] rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ADVANCING_PILLARS.map((item, idx) => (
                  <TiltSpotlightCard
                    key={item.index}
                    delay={idx * 0.05}
                    spotlightColor={item.spotlight}
                    className={`group bg-white rounded-xl border border-[#D2C5B0] border-t-[5px] ${item.topBorder} p-7 shadow-md hover:shadow-[0_24px_44px_-14px_rgba(4,11,22,0.22)] transition-all duration-200`}
                  >
                    <div
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md ${item.badgeBg} text-xs font-mono-tech font-bold mb-4 shadow-xs`}
                    >
                      {item.index}
                    </div>
                    <h3 className="text-xl font-display font-bold text-[#040B16] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </TiltSpotlightCard>
                ))}
              </div>

              <div className="mt-10 bg-white rounded-xl border border-[#D2C5B0] shadow-md px-6 py-6 grid grid-cols-2 sm:grid-cols-5 gap-6 items-center">
                {OUR_STANDARDS_BADGES.map((badge) => (
                  <motion.div
                    key={badge.id}
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="flex flex-col items-center text-center"
                  >
                    <img
                      src={badge.image}
                      alt={badge.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-14 w-auto object-contain"
                    />
                    <span className="text-xs font-semibold text-[#040B16] mt-2">
                      {badge.title}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </UltraSection>

          {/* =================================================================
              11. COOL ARCHITECTURAL SLATE SECTION — SPLIT DARK+LIGHT CONTACT
             ================================================================= */}
          <UltraSection id="contact" className="py-16 sm:py-20 bg-[#E8F0FA]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#FB940F] overflow-hidden shadow-[0_24px_54px_-16px_rgba(4,11,22,0.28)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 itl-dark-gradient text-white p-8 sm:p-10 flex flex-col justify-between space-y-6 relative overflow-hidden">
                    <div className="relative z-10 space-y-3">
                      <div className="text-xs font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#FB940F]">
                        Enquire Now · Request A Quote
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-bold leading-tight text-white">
                        Contact ITL Industries Ltd.
                      </h2>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        Request a formal quotation, technical specification sheet, or turnkey
                        sawing consultation directly from our Indore headquarters.
                      </p>
                    </div>

                    <div className="relative z-10 space-y-4 text-sm text-slate-100 pt-2">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#FB940F] shrink-0 mt-1" />
                        <span>
                          111, Sector-B, Sanwer Road, Industrial Area, Indore (M.P.) – 452 015,
                          India
                        </span>
                      </div>
                      <div className="flex items-center gap-3 font-mono-tech">
                        <Phone className="w-4 h-4 text-[#FB940F] shrink-0" />
                        <span>+91 (731) 7104400 / +91-9300091251</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono-tech">
                        <Mail className="w-4 h-4 text-[#FB940F] shrink-0" />
                        <span>info@itl.co.in</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono-tech">
                        <Globe className="w-4 h-4 text-[#FB940F] shrink-0" />
                        <span>www.itl.co.in</span>
                      </div>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-white/15 text-xs text-slate-300">
                      BSE Listed · ISO 9001:2015 Certified · Nationwide Service Support
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-8 sm:p-10 bg-white">
                    {submittedTicket ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4"
                      >
                        <div className="w-14 h-14 rounded-full bg-[#008DC9]/15 text-[#004B95] flex items-center justify-center">
                          <Check className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-display font-bold text-[#040B16]">
                          Enquiry Received Successfully
                        </h3>
                        <p className="text-sm text-slate-600 max-w-md">
                          Thank you for contacting ITL Industries Ltd. Our application engineering
                          team will respond with a formal technical quotation within 24 business
                          hours.
                        </p>
                        <div className="px-4 py-2.5 rounded-lg bg-[#F3F7FC] border border-slate-200 text-xs font-mono-tech text-[#040B16]">
                          Reference: <strong>{submittedTicket.referenceId}</strong> ·{' '}
                          {submittedTicket.product}
                        </div>
                        <MagneticButton
                          onClick={() => setSubmittedTicket(null)}
                          className="mt-2 px-6 py-2.5 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Submit Another Enquiry
                        </MagneticButton>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                        <div>
                          <label
                            htmlFor="enquiry-product"
                            className="block text-xs font-bold text-[#040B16] uppercase tracking-wide mb-1.5"
                          >
                            Selected Machine / Product
                          </label>
                          <select
                            id="enquiry-product"
                            value={selectedProductForEnquiry}
                            onChange={(e) => setSelectedProductForEnquiry(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-[6px] border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#008DC9]"
                          >
                            {products.map((p) => {
                              const label = `${p.modelCode} — ${p.name}`;
                              return (
                                <option key={p.id} value={label}>
                                  {label}
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="enquiry-name"
                              className="block text-xs font-bold text-[#040B16] uppercase tracking-wide mb-1.5"
                            >
                              Full Name *
                            </label>
                            <input
                              id="enquiry-name"
                              type="text"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="Rajesh Sharma"
                              className="w-full px-3.5 py-2.5 rounded-[6px] border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#008DC9]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="enquiry-company"
                              className="block text-xs font-bold text-[#040B16] uppercase tracking-wide mb-1.5"
                            >
                              Company Name *
                            </label>
                            <input
                              id="enquiry-company"
                              type="text"
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              placeholder="Apex Forgings Pvt. Ltd."
                              className="w-full px-3.5 py-2.5 rounded-[6px] border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#008DC9]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="enquiry-email"
                              className="block text-xs font-bold text-[#040B16] uppercase tracking-wide mb-1.5"
                            >
                              Work Email *
                            </label>
                            <input
                              id="enquiry-email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="procurement@company.com"
                              className="w-full px-3.5 py-2.5 rounded-[6px] border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#008DC9]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="enquiry-phone"
                              className="block text-xs font-bold text-[#040B16] uppercase tracking-wide mb-1.5"
                            >
                              Phone Number *
                            </label>
                            <input
                              id="enquiry-phone"
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 98260 00000"
                              className="w-full px-3.5 py-2.5 rounded-[6px] border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#008DC9]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-notes"
                            className="block text-xs font-bold text-[#040B16] uppercase tracking-wide mb-1.5"
                          >
                            Cutting Capacity &amp; Material Requirements
                          </label>
                          <textarea
                            id="enquiry-notes"
                            rows={3}
                            value={technicalNotes}
                            onChange={(e) => setTechnicalNotes(e.target.value)}
                            placeholder="Material grade (EN8, SS304, Alloy Steel), max diameter/section size, and daily shift output..."
                            className="w-full px-3.5 py-2.5 rounded-[6px] border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#008DC9]"
                          />
                        </div>

                        {formError && (
                          <div className="p-3 rounded-[6px] bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                            {formError}
                          </div>
                        )}

                        <MagneticButton
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 indotech-btn-blue text-xs sm:text-sm font-display font-bold uppercase tracking-wider cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>Submit Quotation Request</span>
                        </MagneticButton>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </UltraSection>
        </main>
      )}

      {/* =====================================================================
          12. OBSIDIAN CORPORATE FOOTER (#030914) + PURE BLACK (#000000) BAR
         ===================================================================== */}
      <footer className="itl-dark-gradient text-white border-t-[3px] border-[#FB940F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-1 space-y-4">
            <img
              src="/assets/itl/itl-header-logo.png"
              alt="ITL Industries Ltd."
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain bg-white rounded-[6px] p-1.5"
            />
            <h3 className="text-base font-display font-bold text-[#38BDF8]">
              Best In-Class Metal Cutting Solutions
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Pioneers of Double Column Bandsaw Machines and CNC Carbide Circular Saws in India
              since 1985. BSE Listed &amp; ISO 9001:2015 Certified.
            </p>
          </div>

          <div>
            <h3 className="text-base font-display font-bold text-[#38BDF8] mb-4">
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { label: 'Home', action: navigateToHome },
                { label: 'Products Catalog', action: () => navigateToProducts('ALL') },
                { label: 'Solutions', action: () => navigateToHomeSection('solutions') },
                { label: 'Why Choose Us', action: () => navigateToHomeSection('why-us') },
                { label: 'Clientele & Sectors', action: () => navigateToHomeSection('sectors') },
                { label: 'Contact Us', action: () => navigateToHomeSection('contact') },
                { label: 'Admin Catalog Editor', action: () => setAdminOpen(true) }
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={link.action}
                    className="hover:text-[#FB940F] transition-colors duration-150 cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-display font-bold text-[#38BDF8] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SOLUTION_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigateToProducts(cat.category)}
                    className="hover:text-[#FB940F] transition-colors duration-150 cursor-pointer text-left"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-display font-bold text-[#38BDF8] mb-4">
              Contact Us
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FB940F] shrink-0 mt-1" />
                <span>111, Sector-B, Sanwer Road, Indore (M.P.) – 452 015, India</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono-tech">
                <Phone className="w-4 h-4 text-[#FB940F] shrink-0" />
                <span>+91 (731) 7104400</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono-tech">
                <Mail className="w-4 h-4 text-[#FB940F] shrink-0" />
                <span>info@itl.co.in</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono-tech">
                <Globe className="w-4 h-4 text-[#FB940F] shrink-0" />
                <span>www.itl.co.in</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base font-display font-bold text-[#38BDF8] mb-4">
              Subscribe Now
            </h3>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Receive product brochures, exhibition schedules, and metal-cutting updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5" noValidate>
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                }}
                placeholder="Enter work email"
                aria-label="Email address for newsletter"
                className="w-full px-3.5 py-2.5 rounded-[6px] bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FB940F]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-[6px] bg-[#008DC9] hover:bg-[#FB940F] hover:text-[#040B16] text-white text-xs font-display font-bold uppercase tracking-wider transition-colors duration-150 cursor-pointer"
              >
                Subscribe
              </button>
              {newsletterStatus === 'error' && (
                <p className="text-[11px] text-amber-300">Please enter a valid email address.</p>
              )}
              {newsletterStatus === 'subscribed' && (
                <p className="text-[11px] text-emerald-300">
                  Subscribed to ITL technical updates.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Pure Black (#000000) Copyright Bar */}
        <div className="bg-black py-4 text-slate-400 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              © {new Date().getFullYear()} ITL Industries Ltd. All Rights Reserved. BSE Listed ·
              ISO 9001:2015 Certified.
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleDownloadCatalogPdf}
                className="hover:text-[#FB940F] transition-colors duration-150 cursor-pointer"
              >
                Catalog
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => navigateToHomeSection('contact')}
                className="hover:text-[#FB940F] transition-colors duration-150 cursor-pointer"
              >
                Request A Quote
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-1 hover:text-[#FB940F] transition-colors duration-150 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button & Scroll-to-Top */}
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        href="https://wa.me/919300091251"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat with ITL Industries Ltd. on WhatsApp"
        className="fixed bottom-5 left-5 z-30 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-xl cursor-pointer"
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.564-1.722a12.74 12.74 0 0 0 6.24 1.63h.006c7.066 0 12.79-5.732 12.79-12.8 0-3.42-1.332-6.636-3.75-9.054A12.714 12.714 0 0 0 16.004 3.2zm0 23.35h-.004a10.58 10.58 0 0 1-5.394-1.478l-.386-.23-3.896 1.022 1.04-3.798-.252-.4a10.556 10.556 0 0 1-1.628-5.66c0-5.846 4.756-10.602 10.606-10.602 2.832 0 5.494 1.104 7.496 3.108a10.535 10.535 0 0 1 3.104 7.498c0 5.85-4.756 10.54-10.686 10.54zm5.818-7.938c-.318-.16-1.886-.93-2.178-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.158-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.522-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654 0 1.566 1.14 3.08 1.3 3.292.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.886-.77 2.152-1.514.266-.744.266-1.38.186-1.514-.08-.132-.292-.212-.61-.37z" />
        </svg>
      </motion.a>

      <motion.button
        whileHover={{ y: -2, scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-[6px] bg-[#040B16] hover:bg-[#FB940F] hover:text-[#040B16] border border-white/15 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" />
      </motion.button>

      {/* Product Catalog Admin Panel */}
      <AdminPanel
        isOpen={adminOpen}
        products={products}
        onClose={() => setAdminOpen(false)}
        onSaveProduct={handleSaveAdminProduct}
      />

      {/* Official Corporate Film Modal */}
      <VideoDemoModal
        isOpen={videoModalOpen}
        initialVideoId={activeVideoId}
        onClose={() => setVideoModalOpen(false)}
        onRequestQuote={() => navigateToHomeSection('contact')}
      />

      {/* Side-by-Side Machine Compare Tray & Modal */}
      <MachineCompareModal
        selectedMachines={selectedCompareMachines}
        isOpen={compareModalOpen}
        onOpen={() => setCompareModalOpen(true)}
        onClose={() => setCompareModalOpen(false)}
        onRemoveMachine={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onClearAll={() => {
          setCompareIds([]);
          setCompareModalOpen(false);
        }}
        onInspectProduct={navigateToProduct}
        onEnquireProduct={handleEnquireProduct}
      />
    </div>
  );
}
