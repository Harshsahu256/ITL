import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MachineCategory, AutomationGrade, MachineModel } from '../types';
import {
  SplitRevealHeading,
  TiltSpotlightCard,
  MagneticButton,
  UltraSection
} from './UltraMotion';
import {
  ArrowRight,
  ChevronRight,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  Table as TableIcon,
  Ruler,
  Crosshair,
  Zap,
  Clock,
  Scale,
  FileDown,
  Play,
  RotateCcw,
  Star,
  Check,
  Calculator,
  Wrench,
  Layers,
  Cpu,
  ShieldCheck,
  Factory
} from 'lucide-react';

interface ProductsPageProps {
  products: MachineModel[];
  initialCategory: 'ALL' | MachineCategory;
  compareIds: string[];
  onCategoryChange: (cat: 'ALL' | MachineCategory) => void;
  onBackHome: () => void;
  onInspectProduct: (productId: string) => void;
  onEnquireProduct: (productLabel: string) => void;
  onToggleCompare: (machineId: string) => void;
  onDownloadCatalog: () => void;
  onOpenVideo: () => void;
  onOpenSimulator: () => void;
}

interface DivisionMeta {
  value: 'ALL' | MachineCategory;
  label: string;
  shortDesc: string;
  capacitySpan: string;
  accentHex: string;
  topBorderClass: string;
  spotlight: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const DIVISION_META: DivisionMeta[] = [
  {
    value: 'ALL',
    label: 'All Machines',
    shortDesc: 'Complete ITL Range',
    capacitySpan: '15 – 3000 mm',
    accentHex: '#040B16',
    topBorderClass: 'border-t-[#040B16]',
    spotlight: 'rgba(0, 75, 149, 0.14)',
    Icon: Layers
  },
  {
    value: 'Bandsaw-Horizontal',
    label: 'Horizontal Bandsaws',
    shortDesc: 'Double Column LMG & NC',
    capacitySpan: '40 – 3000 mm',
    accentHex: '#004B95',
    topBorderClass: 'border-t-[#004B95]',
    spotlight: 'rgba(0, 75, 149, 0.16)',
    Icon: Factory
  },
  {
    value: 'Carbide Circular Saw',
    label: 'CNC Circular Saws',
    shortDesc: 'High-Speed Billet & Plate',
    capacitySpan: '15 – 2500 mm',
    accentHex: '#D97706',
    topBorderClass: 'border-t-[#FB940F]',
    spotlight: 'rgba(251, 148, 15, 0.16)',
    Icon: Cpu
  },
  {
    value: 'Bandsaw-Vertical',
    label: 'Vertical Bandsaws',
    shortDesc: 'Die Blocks & Plate Slitting',
    capacitySpan: '300 – 3000 mm',
    accentHex: '#BE123C',
    topBorderClass: 'border-t-[#BE123C]',
    spotlight: 'rgba(190, 18, 60, 0.14)',
    Icon: ShieldCheck
  },
  {
    value: 'Indore Saws & Tools',
    label: 'Blades & Cutters',
    shortDesc: 'TCT, Cermet & M42/M51',
    capacitySpan: 'Ø 250 – 630 mm',
    accentHex: '#0F766E',
    topBorderClass: 'border-t-[#0F766E]',
    spotlight: 'rgba(15, 118, 110, 0.16)',
    Icon: Wrench
  },
  {
    value: 'Trading',
    label: 'Hydraulics & Supply',
    shortDesc: 'Rexroth, Sandvik & OEM',
    capacitySpan: 'Up to 350 Bar',
    accentHex: '#334155',
    topBorderClass: 'border-t-[#334155]',
    spotlight: 'rgba(51, 65, 85, 0.15)',
    Icon: Zap
  }
];

function getCategoryAccent(category: MachineCategory) {
  switch (category) {
    case 'Bandsaw-Horizontal':
      return {
        borderTop: 'border-t-[#004B95]',
        text: 'text-[#004B95]',
        bar: 'bg-[#004B95]',
        spotlight: 'rgba(0, 75, 149, 0.15)'
      };
    case 'Carbide Circular Saw':
      return {
        borderTop: 'border-t-[#FB940F]',
        text: 'text-[#B45309]',
        bar: 'bg-[#FB940F]',
        spotlight: 'rgba(251, 148, 15, 0.16)'
      };
    case 'Bandsaw-Vertical':
      return {
        borderTop: 'border-t-[#BE123C]',
        text: 'text-[#BE123C]',
        bar: 'bg-[#BE123C]',
        spotlight: 'rgba(190, 18, 60, 0.14)'
      };
    case 'Indore Saws & Tools':
      return {
        borderTop: 'border-t-[#0F766E]',
        text: 'text-[#0F766E]',
        bar: 'bg-[#0F766E]',
        spotlight: 'rgba(15, 118, 110, 0.15)'
      };
    case 'Trading':
    default:
      return {
        borderTop: 'border-t-[#334155]',
        text: 'text-[#334155]',
        bar: 'bg-[#334155]',
        spotlight: 'rgba(51, 65, 85, 0.14)'
      };
  }
}

const SELECTION_GUIDES: {
  index: string;
  title: string;
  category: MachineCategory;
  capacityRange: string;
  accuracy: string;
  bestFor: string;
  summary: string;
  topBorder: string;
  badgeBg: string;
  spotlight: string;
}[] = [
  {
    index: '01',
    title: 'Double Column Horizontal Bandsaws',
    category: 'Bandsaw-Horizontal',
    capacityRange: 'Ø 40 mm – 3,000 mm',
    accuracy: '± 0.10 mm / 100 mm',
    bestFor: 'Forging ingots, bundled bars, structural I-beams & versatile shop floors',
    summary:
      'Pioneered in India by ITL. Pre-loaded Linear Motion Guideways (LMG) deliver rigid straight cuts across Semi-Automatic, Automatic, NC, Mitre, and Jumbo Gantry frames.',
    topBorder: 'border-t-[#004B95]',
    badgeBg: 'bg-[#004B95] text-white',
    spotlight: 'rgba(0, 75, 149, 0.15)'
  },
  {
    index: '02',
    title: 'CNC Carbide Circular Saws',
    category: 'Carbide Circular Saw',
    capacityRange: 'Ø 15 mm – 200 mm & 2,500 mm Plates',
    accuracy: '± 0.05 mm Servo Index',
    bestFor: 'High-volume automotive forging billets, EV shafts & bright bars',
    summary:
      'India’s first indigenous high-speed carbide circular saws—delivering up to 5× faster cycle times than conventional bandsaws with burr-free mirror cut faces.',
    topBorder: 'border-t-[#FB940F]',
    badgeBg: 'bg-[#D97706] text-white',
    spotlight: 'rgba(217, 119, 6, 0.15)'
  },
  {
    index: '03',
    title: 'Vertical Plate & Die Block Bandsaws',
    category: 'Bandsaw-Vertical',
    capacityRange: '300 mm – 1,600 mm Throat × 3,000 mm Stroke',
    accuracy: '± 0.12 mm / 200 mm',
    bestFor: 'Tool rooms, H13/D2 die steel blocks, mold bases & thick plate slitting',
    summary:
      'Heavy-duty hydraulic moving-table and traveling-head vertical bandsaws with integrated blade butt-welder, annealer, and precision carbide blade guides.',
    topBorder: 'border-t-[#BE123C]',
    badgeBg: 'bg-[#BE123C] text-white',
    spotlight: 'rgba(190, 18, 60, 0.14)'
  }
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  initialCategory,
  compareIds,
  onCategoryChange,
  onBackHome,
  onInspectProduct,
  onEnquireProduct,
  onToggleCompare,
  onDownloadCatalog,
  onOpenVideo,
  onOpenSimulator
}) => {
  const catalogRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [automationFilter, setAutomationFilter] = useState<'ALL' | AutomationGrade>('ALL');
  const [capacityBand, setCapacityBand] = useState<'ALL' | 'compact' | 'medium' | 'heavy'>('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'cap-desc' | 'cap-asc' | 'rating'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((m) => {
      if (initialCategory !== 'ALL' && m.category !== initialCategory) return false;
      if (automationFilter !== 'ALL' && m.automation !== automationFilter) return false;

      if (capacityBand === 'compact' && m.maxCapacityMm > 210) return false;
      if (capacityBand === 'medium' && (m.maxCapacityMm <= 210 || m.maxCapacityMm > 500))
        return false;
      if (capacityBand === 'heavy' && m.maxCapacityMm <= 500) return false;

      if (q) {
        const haystack = [
          m.modelCode,
          m.name,
          m.category,
          m.automation,
          m.capacityLabel,
          m.summary,
          ...m.applications
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'cap-desc') {
      return [...list].sort((a, b) => b.maxCapacityMm - a.maxCapacityMm);
    }
    if (sortBy === 'cap-asc') {
      return [...list].sort((a, b) => a.maxCapacityMm - b.maxCapacityMm);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return list;
  }, [products, initialCategory, automationFilter, capacityBand, searchQuery, sortBy]);

  const hasActiveFilters =
    initialCategory !== 'ALL' ||
    automationFilter !== 'ALL' ||
    capacityBand !== 'ALL' ||
    searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    onCategoryChange('ALL');
    setAutomationFilter('ALL');
    setCapacityBand('ALL');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleJumpToCategory = (category: 'ALL' | MachineCategory) => {
    onCategoryChange(category);
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex-1 bg-white">
      {/* =====================================================================
          1. SIGNATURE HIGH-CONTRAST DARK ARCHITECTURAL PRODUCTS HERO
         ===================================================================== */}
      <section className="relative itl-dark-gradient text-white border-b-[3px] border-[#FB940F] overflow-hidden">
        {/* Ambient Precision Glow Orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-28 right-12 w-96 h-96 rounded-full blur-3xl animate-aurora-drift pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, transparent 70%)'
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-8 w-80 h-80 rounded-full blur-3xl animate-aurora-drift pointer-events-none"
          style={{
            animationDelay: '2.2s',
            background:
              'radial-gradient(circle, rgba(251, 148, 15, 0.16) 0%, transparent 70%)'
          }}
        />

        {/* Glass Breadcrumb Strip */}
        <div className="relative z-10 border-b border-white/10 bg-[#040B16]/45 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-300"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="font-semibold text-slate-200 hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="font-mono-tech font-bold text-[#FB940F]">
                Products Catalog
              </span>
              {initialCategory !== 'ALL' && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-semibold text-white">{initialCategory}</span>
                </>
              )}
            </nav>

            <div className="text-[11px] font-mono-tech text-slate-300">
              ISO 9001:2015 Certified · BSE Listed · Made in India
            </div>
          </div>
        </div>

        {/* Hero Main Content Split */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="text-xs sm:text-sm font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
              ITL Industries Ltd. · Industrial Machine Catalog
            </div>

            <SplitRevealHeading
              as="h1"
              text="Engineered Metal Cutting Machinery"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.1] text-balance"
            />

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Explore ITL’s complete industrial portfolio — from Double Column Horizontal Bandsaws
              and Deep-Throat Vertical Plate Saws to India’s first indigenous High-Speed CNC
              Carbide Circular Saws, TCT Tooling, and OEM Hydraulic Systems.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={onDownloadCatalog}
                className="inline-flex items-center gap-2 px-6 py-3.5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Full Catalog</span>
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenVideo}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[6px] border border-white/25 hover:border-[#38BDF8] hover:bg-white/10 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#FB940F]" />
                <span>Watch Machine Demos</span>
              </button>
            </div>
          </motion.div>

          {/* Right 5 Cols: 4-Cell Executive Engineering Telemetry Grid */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-2 gap-3.5"
          >
            {[
              {
                value: '52+',
                label: 'Engineered Models',
                sub: 'Standard & Custom SPM'
              },
              {
                value: '15–3000',
                label: 'Capacity Span (mm)',
                sub: 'Bright Bars to Ingots'
              },
              {
                value: '±0.05 mm',
                label: 'Servo Accuracy',
                sub: 'CNC Ball-Screw Feed'
              },
              {
                value: '2,800+',
                label: 'Active Plants',
                sub: 'Across 25+ Countries'
              }
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-xl bg-[#040B16]/70 border border-white/12 backdrop-blur-sm space-y-1.5"
              >
                <div className="text-2xl sm:text-3xl font-display font-bold font-mono-tech text-[#FB940F]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-display font-bold text-white">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-300">{stat.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. COOL STEEL-SLATE INTERACTIVE DIVISION QUICK-JUMP RIBBON
         ===================================================================== */}
      <section className="py-8 sm:py-10 bg-[#EDF3FA] border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <div className="text-[11px] font-mono-tech font-bold uppercase tracking-[0.18em] text-[#004B95]">
                Browse by Machinery Division
              </div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-[#040B16] mt-0.5">
                Select a Product Series to Filter the Catalog
              </h2>
            </div>
            <div className="text-xs font-mono-tech text-slate-600">
              Showing <strong className="text-[#040B16]">{filteredProducts.length}</strong> of{' '}
              <strong className="text-[#040B16]">{products.length}</strong> featured series
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {DIVISION_META.map((div) => {
              const active = initialCategory === div.value;
              const DivIcon = div.Icon;
              const count = categoryCounts[div.value] || 0;

              return (
                <button
                  key={div.value}
                  type="button"
                  onClick={() => onCategoryChange(div.value)}
                  className={`relative text-left rounded-xl p-4 border border-t-[4px] ${div.topBorderClass} transition-all duration-180 cursor-pointer flex flex-col justify-between gap-3 ${
                    active
                      ? 'bg-[#040B16] text-white border-x-[#040B16] border-b-[#040B16] shadow-[0_18px_36px_-14px_rgba(4,11,22,0.55)] -translate-y-0.5'
                      : 'bg-white text-[#040B16] border-x-slate-200/90 border-b-slate-200/90 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        active ? 'bg-white/12 text-[#FB940F]' : 'bg-[#F3F7FC] text-[#004B95]'
                      }`}
                    >
                      <DivIcon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-xs font-mono-tech font-bold ${
                        active ? 'text-[#38BDF8]' : 'text-slate-400'
                      }`}
                    >
                      {String(count).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <div
                      className={`text-xs sm:text-sm font-display font-bold leading-snug ${
                        active ? 'text-white' : 'text-[#040B16]'
                      }`}
                    >
                      {div.label}
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 truncate ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {div.shortDesc}
                    </div>
                    <div
                      className={`text-[10px] font-mono-tech font-semibold mt-2 ${
                        active ? 'text-[#FB940F]' : 'text-[#004B95]'
                      }`}
                    >
                      {div.capacitySpan}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. EXECUTIVE FILTER WORKBENCH + MULTI-VIEW MACHINE CATALOG
         ===================================================================== */}
      <section ref={catalogRef} className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Structured Filter & Search Workbench */}
          <div className="bg-[#F3F7FC] border border-slate-200/90 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
              {/* Search Box */}
              <div className="lg:col-span-5 relative">
                <Search className="w-4 h-4 text-[#004B95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model code, capacity, alloy, or application..."
                  aria-label="Search ITL products catalog"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300/90 text-sm text-[#040B16] placeholder:text-slate-400 focus:outline-none focus:border-[#008DC9] focus:ring-2 focus:ring-[#008DC9]/15 transition-all"
                />
              </div>

              {/* Capacity Filter */}
              <div className="lg:col-span-3">
                <select
                  value={capacityBand}
                  onChange={(e) =>
                    setCapacityBand(e.target.value as 'ALL' | 'compact' | 'medium' | 'heavy')
                  }
                  aria-label="Filter by cutting capacity"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300/90 text-xs sm:text-sm font-medium text-[#040B16] focus:outline-none focus:border-[#008DC9] cursor-pointer"
                >
                  <option value="ALL">All Capacities (15 – 3000 mm)</option>
                  <option value="compact">Compact Range (Up to 210 mm)</option>
                  <option value="medium">Medium Production (210 – 500 mm)</option>
                  <option value="heavy">Heavy / Plate / Gantry (500 mm+)</option>
                </select>
              </div>

              {/* Sort Select */}
              <div className="lg:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as 'featured' | 'cap-desc' | 'cap-asc' | 'rating'
                    )
                  }
                  aria-label="Sort products"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300/90 text-xs sm:text-sm font-medium text-[#040B16] focus:outline-none focus:border-[#008DC9] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="cap-desc">Capacity: Largest</option>
                  <option value="cap-asc">Capacity: Compact</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* Grid / Spec Table Switcher */}
              <div className="lg:col-span-2 flex items-center justify-end gap-1.5">
                <div className="inline-flex items-center p-1 bg-white border border-slate-300/90 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-bold transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#040B16] text-white'
                        : 'text-slate-600 hover:text-[#040B16]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-bold transition-colors cursor-pointer ${
                      viewMode === 'table'
                        ? 'bg-[#040B16] text-white'
                        : 'text-slate-600 hover:text-[#040B16]'
                    }`}
                  >
                    <TableIcon className="w-3.5 h-3.5" />
                    <span>Specs</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Row: Automation Segmented Filter + Reset */}
            <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech font-bold uppercase tracking-wider text-slate-600 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#004B95]" />
                  <span>Automation:</span>
                </span>
                {(
                  [
                    { label: 'All Grades', value: 'ALL' },
                    { label: 'NC / CNC High-Speed', value: 'NC / CNC High-Speed' },
                    { label: 'Fully Automatic', value: 'Fully Automatic' },
                    { label: 'Manual / Semi-Auto', value: 'Manual / Semi-Auto' }
                  ] as const
                ).map((grade) => {
                  const active = automationFilter === grade.value;
                  return (
                    <button
                      key={grade.value}
                      type="button"
                      onClick={() => setAutomationFilter(grade.value)}
                      className={`px-3 py-1.5 rounded-[6px] text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#004B95] text-white shadow-xs'
                          : 'bg-white text-[#040B16] border border-slate-200 hover:border-[#008DC9] hover:text-[#004B95]'
                      }`}
                    >
                      {grade.label}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#BE123C] hover:text-[#040B16] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Empty Search/Filter Result State */}
          {filteredProducts.length === 0 ? (
            <div className="bg-[#F3F7FC] border border-slate-200 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-[#004B95] flex items-center justify-center mx-auto shadow-xs">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#040B16]">
                No Machines Match These Exact Filters
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing one of your capacity or automation filters, or contact our Indore
                R&amp;D desk for a custom Special Purpose Machine (SPM).
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider cursor-pointer"
                >
                  Clear All Filters
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onEnquireProduct('Custom Special Purpose Machine (SPM) Requirement')
                  }
                  className="px-5 py-2.5 rounded-[6px] border border-slate-300 hover:border-[#004B95] text-xs font-display font-bold uppercase tracking-wider text-[#040B16] cursor-pointer"
                >
                  Request Custom SPM
                </button>
              </div>
            </div>
          ) : viewMode === 'grid' ? (
            /* GRID MODE: 3-Column High-Contrast Architectural Machine Cards */
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((machine, idx) => {
                  const accent = getCategoryAccent(machine.category);
                  const isComparing = compareIds.includes(machine.id);

                  return (
                    <TiltSpotlightCard
                      key={machine.id}
                      delay={Math.min(idx * 0.04, 0.24)}
                      spotlightColor={accent.spotlight}
                      className={`group bg-white rounded-xl border border-slate-200/95 border-t-[4px] ${accent.borderTop} shadow-sm hover:shadow-[0_24px_48px_-16px_rgba(4,11,22,0.22)] transition-all duration-200 flex flex-col justify-between`}
                    >
                      <div>
                        {/* Lighted Studio Machine Pedestal */}
                        <div
                          onClick={() => onInspectProduct(machine.id)}
                          className="relative h-52 bg-[#F3F7FC] border-b border-slate-200/75 p-5 flex items-center justify-center overflow-hidden cursor-pointer"
                        >
                          <img
                            src={machine.image}
                            alt={machine.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-106"
                          />

                          {/* Compare Quick-Toggle Button in Top-Right */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleCompare(machine.id);
                            }}
                            aria-label={
                              isComparing
                                ? `Remove ${machine.modelCode} from comparison`
                                : `Add ${machine.modelCode} to comparison`
                            }
                            className={`absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[6px] text-[11px] font-display font-bold transition-colors cursor-pointer shadow-xs ${
                              isComparing
                                ? 'bg-[#0F766E] text-white'
                                : 'bg-white/95 text-[#040B16] border border-slate-200 hover:border-[#004B95] hover:text-[#004B95]'
                            }`}
                          >
                            {isComparing ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>Comparing</span>
                              </>
                            ) : (
                              <>
                                <Scale className="w-3 h-3" />
                                <span>Compare</span>
                              </>
                            )}
                          </button>

                          {/* Clean Corner Index */}
                          <div className="absolute bottom-2.5 left-3.5 text-[11px] font-mono-tech font-bold text-slate-400">
                            {String(idx + 1).padStart(2, '0')}
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 sm:p-6 space-y-3.5">
                          {/* Unboxed Quiet Metadata Row (Zero Pill Discipline) */}
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech">
                            <div className="flex items-center gap-1.5 truncate">
                              <span className={`font-bold uppercase ${accent.text}`}>
                                {machine.category}
                              </span>
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                              <span className="text-slate-500 truncate">{machine.automation}</span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-bold text-[#040B16] shrink-0">
                              <Star className="w-3 h-3 fill-[#FB940F] text-[#FB940F]" />
                              {machine.rating.toFixed(1)}
                            </span>
                          </div>

                          <div
                            onClick={() => onInspectProduct(machine.id)}
                            className="cursor-pointer space-y-1"
                          >
                            <h3 className="text-xl font-display font-bold text-[#040B16] group-hover:text-[#004B95] transition-colors leading-tight">
                              {machine.modelCode}
                            </h3>
                            <div className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug line-clamp-1">
                              {machine.name}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                            {machine.summary}
                          </p>

                          {/* Precision 2×2 Hairline Technical Spec Grid */}
                          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 text-xs">
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1 text-[10px] font-mono-tech uppercase text-slate-400">
                                <Ruler className="w-3 h-3 text-[#008DC9]" />
                                <span>Capacity</span>
                              </div>
                              <div className="font-mono-tech font-bold text-[#040B16] truncate">
                                {machine.capacityLabel}
                              </div>
                            </div>

                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1 text-[10px] font-mono-tech uppercase text-slate-400">
                                <Crosshair className="w-3 h-3 text-[#FB940F]" />
                                <span>Accuracy</span>
                              </div>
                              <div className="font-mono-tech font-bold text-[#040B16] truncate">
                                {machine.cuttingAccuracy}
                              </div>
                            </div>

                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1 text-[10px] font-mono-tech uppercase text-slate-400">
                                <Zap className="w-3 h-3 text-[#004B95]" />
                                <span>Drive Motor</span>
                              </div>
                              <div className="font-mono-tech font-semibold text-slate-700 truncate">
                                {machine.mainMotorKw}
                              </div>
                            </div>

                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1 text-[10px] font-mono-tech uppercase text-slate-400">
                                <Clock className="w-3 h-3 text-[#0F766E]" />
                                <span>Dispatch</span>
                              </div>
                              <div className="font-mono-tech font-semibold text-slate-700 truncate">
                                {machine.leadTime}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Action Footer */}
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(machine.id)}
                          className="flex-1 py-2.5 px-4 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <span>Inspect Machine</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onEnquireProduct(`${machine.modelCode} — ${machine.name}`)
                          }
                          className="py-2.5 px-3.5 rounded-[6px] border border-slate-300 hover:border-[#040B16] hover:bg-[#040B16] hover:text-white text-xs font-display font-bold uppercase tracking-wider text-[#040B16] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Quote
                        </button>
                      </div>
                    </TiltSpotlightCard>
                  );
                })}
              </div>
            </AnimatePresence>
          ) : (
            /* SPEC TABLE MODE: Executive B2B Engineering Specification Matrix */
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[920px]">
                  <thead>
                    <tr className="itl-dark-gradient text-white text-[11px] font-mono-tech uppercase tracking-wider">
                      <th className="py-3.5 px-4">Machine Model</th>
                      <th className="py-3.5 px-4">Division &amp; Grade</th>
                      <th className="py-3.5 px-4">Cutting Capacity</th>
                      <th className="py-3.5 px-4">Accuracy</th>
                      <th className="py-3.5 px-4">Main Drive</th>
                      <th className="py-3.5 px-4">Net Weight</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {filteredProducts.map((machine) => {
                      const isComparing = compareIds.includes(machine.id);
                      return (
                        <tr
                          key={machine.id}
                          className="hover:bg-[#F3F7FC] transition-colors"
                        >
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => onInspectProduct(machine.id)}
                              className="flex items-center gap-3 text-left group cursor-pointer"
                            >
                              <div className="w-14 h-11 rounded bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0">
                                <img
                                  src={machine.image}
                                  alt={machine.modelCode}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                              <div>
                                <div className="font-display font-bold text-sm text-[#040B16] group-hover:text-[#004B95]">
                                  {machine.modelCode}
                                </div>
                                <div className="text-[11px] text-slate-500 max-w-[210px] truncate">
                                  {machine.name}
                                </div>
                              </div>
                            </button>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-[#040B16]">{machine.category}</div>
                            <div className="text-[11px] font-mono-tech text-slate-500">
                              {machine.automation}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech font-bold text-[#004B95]">
                            {machine.capacityLabel}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech font-semibold text-[#040B16]">
                            {machine.cuttingAccuracy}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech text-slate-700">
                            {machine.mainMotorKw}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech text-slate-700">
                            {machine.weightKg}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onToggleCompare(machine.id)}
                                className={`px-2.5 py-1.5 rounded-[5px] text-[11px] font-display font-bold transition-colors cursor-pointer ${
                                  isComparing
                                    ? 'bg-[#0F766E] text-white'
                                    : 'border border-slate-300 text-[#040B16] hover:border-[#004B95]'
                                }`}
                              >
                                {isComparing ? 'Added' : 'Compare'}
                              </button>
                              <button
                                type="button"
                                onClick={() => onInspectProduct(machine.id)}
                                className="px-3 py-1.5 rounded-[5px] bg-[#004B95] hover:bg-[#040B16] text-white text-[11px] font-display font-bold transition-colors cursor-pointer"
                              >
                                Specs
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onEnquireProduct(`${machine.modelCode} — ${machine.name}`)
                                }
                                className="px-3 py-1.5 rounded-[5px] bg-[#FB940F] hover:bg-[#040B16] hover:text-white text-[#040B16] text-[11px] font-display font-bold transition-colors cursor-pointer"
                              >
                                Quote
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          4. WARM BRONZE-SANDSTONE BUYER'S ENGINEERING SELECTION GUIDE
         ===================================================================== */}
      <UltraSection className="py-14 sm:py-18 bg-[#E5DCCD] border-y-2 border-[#D2C5B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#BE123C] mb-2">
              Engineering Selection Matrix
            </div>
            <SplitRevealHeading
              as="h2"
              text="Choosing the Right Sawing Architecture"
              className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#040B16] text-balance"
            />
            <div className="mt-3 mx-auto w-24 h-[3.5px] bg-gradient-to-r from-[#004B95] via-[#FB940F] to-[#BE123C] rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTION_GUIDES.map((guide, idx) => (
              <TiltSpotlightCard
                key={guide.index}
                delay={idx * 0.05}
                spotlightColor={guide.spotlight}
                className={`bg-white rounded-xl border border-[#D2C5B0] border-t-[5px] ${guide.topBorder} p-6 sm:p-7 shadow-md flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md ${guide.badgeBg} text-xs font-mono-tech font-bold`}
                    >
                      {guide.index}
                    </span>
                    <span className="text-[11px] font-mono-tech font-bold text-[#040B16]">
                      {guide.accuracy}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-[#040B16] leading-snug">
                    {guide.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{guide.summary}</p>

                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono-tech uppercase text-slate-400 shrink-0">
                        Capacity
                      </span>
                      <span className="font-mono-tech font-bold text-[#040B16] text-right">
                        {guide.capacityRange}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono-tech uppercase text-slate-400 shrink-0">
                        Ideal For
                      </span>
                      <span className="font-medium text-slate-700 text-right">
                        {guide.bestFor}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleJumpToCategory(guide.category)}
                  className="w-full py-2.5 px-4 rounded-[6px] bg-[#F3F7FC] hover:bg-[#040B16] text-[#040B16] hover:text-white border border-slate-200 text-xs font-display font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Filter This Series</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </TiltSpotlightCard>
            ))}
          </div>
        </div>
      </UltraSection>

      {/* =====================================================================
          5. EXECUTIVE AMBER-GOLD BAND — LIVE CUTTING SIMULATOR LAUNCHER
         ===================================================================== */}
      <UltraSection className="itl-amber-contrast-band py-11 sm:py-13 border-b border-[#040B16]/12">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <div className="text-[11px] font-mono-tech font-bold uppercase tracking-[0.2em] text-[#040B16]/75">
              Cycle-Time &amp; ROI Benchmark Tool
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#040B16] text-balance">
              Calculate Exact Cut Time for Your Alloy &amp; Bar Diameter
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#040B16]/85 max-w-2xl">
              Compare ITL Carbide Circular Saws vs. Double Column Bandsaws on EN8, EN24, SS304,
              and D2 tool steels in seconds.
            </p>
          </div>

          <MagneticButton
            onClick={onOpenSimulator}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 indotech-btn-dark text-xs sm:text-sm font-display font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-[#FB940F]" />
            <span>Launch Cut-Time Simulator</span>
          </MagneticButton>
        </div>
      </UltraSection>

      {/* =====================================================================
          6. FORGED CARBON-GRAPHITE CUSTOM SPM & TURNKEY LINE BAND
         ===================================================================== */}
      <UltraSection className="itl-graphite-contrast-band py-12 sm:py-14 text-white border-t-[3px] border-[#FB940F]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-[11px] font-mono-tech font-bold uppercase tracking-[0.2em] text-[#FB940F]">
              DSIR-Recognized R&amp;D · Bespoke Heavy Machinery
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white text-balance">
              Need a Custom Gantry Saw or Automated Material Handling Line?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Our Indore engineering team designs custom Special Purpose Machines (SPM) up to
              3,000 × 3,000 mm capacity with powered roller beds, bundle loaders, and PLC lines.
            </p>
          </div>

          <MagneticButton
            onClick={() =>
              onEnquireProduct('Custom Special Purpose Machine (SPM) / Turnkey Sawing Line')
            }
            className="inline-flex items-center gap-2.5 px-7 py-3.5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Custom Engineering Quote</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </UltraSection>
    </div>
  );
};
