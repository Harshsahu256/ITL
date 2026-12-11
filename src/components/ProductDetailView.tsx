import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MachineModel, ProductReview } from '../types';
import { TiltSpotlightCard, MagneticButton } from './UltraMotion';
import {
  ChevronRight,
  ChevronLeft,
  Star,
  Check,
  ZoomIn,
  Maximize2,
  X,
  FileDown,
  MessageSquareQuote,
  Play,
  ArrowLeft,
  ArrowRight,
  Layers,
  Cpu,
  Package,
  ShieldCheck,
  AlertCircle,
  Gauge,
  Zap,
  Ruler,
  Crosshair
} from 'lucide-react';

interface ProductDetailViewProps {
  product: MachineModel | null;
  allProducts: MachineModel[];
  reviews: ProductReview[];
  isLoading?: boolean;
  onBackHome: () => void;
  onViewAllProducts?: () => void;
  onSelectCategory: (category: MachineModel['category']) => void;
  onSelectProduct: (productId: string) => void;
  onEnquireProduct: (productName: string) => void;
}

/** Convert YouTube watch/short URLs into clean embed URLs */
function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.includes('youtube.com/embed/')) {
    return trimmed;
  }
  const watchMatch = trimmed.match(/[?&]v=([^&#]+)/);
  if (watchMatch && watchMatch[1]) {
    return `https://www.youtube.com/embed/${watchMatch[1]}?rel=0`;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([^?&#]+)/);
  if (shortMatch && shortMatch[1]) {
    return `https://www.youtube.com/embed/${shortMatch[1]}?rel=0`;
  }
  return null;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  reviews,
  isLoading = false,
  onBackHome,
  onViewAllProducts,
  onSelectCategory,
  onSelectProduct,
  onEnquireProduct
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [activeTab, setActiveTab] = useState<
    'overview' | 'specifications' | 'usage' | 'packaging'
  >('overview');

  useEffect(() => {
    setActiveImageIndex(0);
    setIsZoomed(false);
    setLightboxOpen(false);
    setActiveTab('overview');
  }, [product?.id]);

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="itl-dark-gradient min-h-[70vh] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 h-[420px] bg-white/10 rounded-xl" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-6 w-40 bg-white/10 rounded" />
            <div className="h-10 w-3/4 bg-white/10 rounded" />
            <div className="h-28 w-full bg-white/10 rounded" />
            <div className="h-44 w-full bg-white/10 rounded" />
          </div>
        </div>
      </div>
    );
  }

  // 2. Product Not Found State
  if (!product) {
    return (
      <div className="bg-[#F3F7FC] py-24 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-xl border border-slate-200 p-10 text-center shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-xl bg-amber-50 text-[#FB940F] flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-[#040B16] font-display">
            Machine Specification Not Found
          </h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            The requested product could not be located. Return to the main catalog to browse
            available ITL Industries machines.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onViewAllProducts || onBackHome}
              className="px-6 py-3 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Products Catalog</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Build normalized gallery list
  const galleryList: { url: string; caption: string }[] =
    product.images && product.images.length > 0
      ? product.images.map((url, idx) => ({
          url,
          caption:
            product.galleryImages?.[idx]?.caption || `${product.name} — View ${idx + 1}`
        }))
      : product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [{ url: product.image, caption: product.name }];

  const currentImage = galleryList[activeImageIndex] || galleryList[0];

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  // Printable / Downloadable Datasheet Generator
  const handleDownloadPdfSpec = () => {
    const specRows = product.specifications
      .map(
        (s) =>
          `<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:600;">${s.parameter}</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">${s.value}</td></tr>`
      )
      .join('');

    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${product.modelCode} - Technical Specification Sheet</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; padding: 32px; line-height: 1.5; }
    h1 { margin: 4px 0 8px; font-size: 22px; color: #040B16; }
    .meta { color: #004B95; font-weight: bold; font-size: 12px; text-transform: uppercase; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
    .box { background: #f3f7fc; border: 1px solid #cbd5e1; padding: 14px; border-radius: 6px; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="meta">ITL Industries Ltd. · ISO 9001:2015 Certified · Official Technical Datasheet</div>
  <h1>${product.modelCode} — ${product.name}</h1>
  <p>${product.summary}</p>
  <div class="box">
    <strong>Category:</strong> ${product.category} &nbsp;|&nbsp;
    <strong>Capacity:</strong> ${product.capacityLabel} &nbsp;|&nbsp;
    <strong>Accuracy:</strong> ${product.cuttingAccuracy}
  </div>
  <h3>Technical Specifications</h3>
  <table>${specRows}</table>
  <p style="margin-top:24px;font-size:12px;color:#64748b;">
    ITL Industries Ltd., 111, Sector-B, Sanwer Road, Indore (M.P.) – 452015, India · Tel: +91 (731) 7104400 · Email: info@itl.co.in
  </p>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.modelCode.replace(/[^a-zA-Z0-9_-]/g, '_')}_Datasheet.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const relatedProducts = [
    ...allProducts.filter((p) => p.id !== product.id && p.category === product.category),
    ...allProducts.filter((p) => p.id !== product.id && p.category !== product.category)
  ].slice(0, 3);

  const youTubeEmbed = getYouTubeEmbedUrl(product.videoUrl);
  const hasVideo = Boolean(product.videoUrl && product.videoUrl.trim().length > 0);

  return (
    <div className="bg-[#F3F7FC] min-h-screen">
      {/* =====================================================================
          DARK OBSIDIAN STUDIO HERO (ULTRA-PREMIUM MACHINE VIEWPORT)
         ===================================================================== */}
      <div className="relative itl-dark-gradient text-white overflow-hidden pb-14">
        {/* Glass Breadcrumb Bar */}
        <div className="relative z-10 border-b border-white/10 bg-[#040B16]/45 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="font-semibold text-slate-200 hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <button
                type="button"
                onClick={onViewAllProducts || onBackHome}
                className="font-medium text-slate-200 hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                Products
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <button
                type="button"
                onClick={() => onSelectCategory(product.category)}
                className="font-medium text-slate-300 hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                {product.category}
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="font-mono-tech font-bold text-[#FB940F]">
                {product.modelCode}
              </span>
            </nav>

            <button
              type="button"
              onClick={onViewAllProducts || onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Products Catalog</span>
            </button>
          </div>
        </div>

        {/* Main Studio Split: Left 7 Cols Lighted Studio Stage + Right 5 Cols Dark Glass Telemetry */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT 7 COLUMNS: Studio Image Pedestal + Zoom Lens + Lightbox */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4"
            >
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)] border border-white/20">
                <div className="relative rounded-lg bg-[#F3F7FC] border border-slate-200/80 h-[340px] sm:h-[440px] flex items-center justify-center overflow-hidden">
                  <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-[#040B16]/90 text-white text-[11px] font-mono-tech">
                    {activeImageIndex + 1} / {galleryList.length}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen view"
                    className="absolute top-3 right-3 z-10 w-9 h-9 rounded bg-[#040B16]/85 hover:bg-[#008DC9] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <div
                    onMouseEnter={() => setIsZoomed(true)}
                    onMouseLeave={() => setIsZoomed(false)}
                    onMouseMove={handleImageMouseMove}
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="w-full h-full flex items-center justify-center p-6 sm:p-10 cursor-zoom-in"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImage.url}
                        src={currentImage.url}
                        alt={currentImage.caption}
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: isZoomed ? 1.7 : 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        style={
                          isZoomed
                            ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }
                            : undefined
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    </AnimatePresence>
                  </div>

                  {galleryList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex(
                            (prev) => (prev - 1 + galleryList.length) % galleryList.length
                          )
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[6px] bg-[#040B16]/85 hover:bg-[#008DC9] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex((prev) => (prev + 1) % galleryList.length)
                        }
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[6px] bg-[#040B16]/85 hover:bg-[#008DC9] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded bg-white/95 border border-slate-200 text-[11px] font-medium text-slate-700 truncate">
                      {currentImage.caption}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/95 border border-slate-200 text-[11px] text-slate-600 shrink-0">
                      <ZoomIn className="w-3.5 h-3.5 text-[#004B95]" />
                      <span>Hover to Zoom</span>
                    </span>
                  </div>
                </div>

                {/* Spring Thumbnail Strip */}
                {galleryList.length > 1 && (
                  <div className="mt-4 flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                    {galleryList.map((item, idx) => {
                      const active = idx === activeImageIndex;
                      return (
                        <motion.button
                          key={`${item.url}-${idx}`}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => {
                            setActiveImageIndex(idx);
                            setIsZoomed(false);
                          }}
                          className={`w-20 h-20 rounded-lg border-2 p-2 bg-[#F3F7FC] flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                            active
                              ? 'border-[#008DC9] shadow-md'
                              : 'border-slate-200 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={item.url}
                            alt={item.caption}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain"
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>

            {/* RIGHT 5 COLUMNS: Dark Obsidian Glass Engineering Specification Panel */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="bg-white/[0.05] backdrop-blur-md rounded-xl border border-white/12 p-6 sm:p-7 space-y-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
                    <span className="text-[#38BDF8] font-bold uppercase tracking-wider">
                      {product.category} · {product.modelCode}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-200 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-[#FB940F] text-[#FB940F]" />
                      {product.rating.toFixed(1)} ({product.reviewCount})
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-white font-display leading-tight text-balance">
                    {product.name}
                  </h1>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {product.summary}
                  </p>
                </div>

                {/* 4-Tile Dark Monospace Performance Telemetry */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Ruler, label: 'Cutting Capacity', value: product.capacityLabel },
                    { icon: Crosshair, label: 'Cutting Accuracy', value: product.cuttingAccuracy },
                    { icon: Zap, label: 'Main Drive Motor', value: product.mainMotorKw },
                    { icon: Gauge, label: 'Blade Speed', value: product.bladeSpeedMpm }
                  ].map((metric) => {
                    const MetricIcon = metric.icon;
                    return (
                      <div
                        key={metric.label}
                        className="p-3.5 rounded-lg bg-[#040B16]/75 border border-white/10"
                      >
                        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase text-[#38BDF8]">
                          <MetricIcon className="w-3.5 h-3.5 text-[#FB940F]" />
                          <span>{metric.label}</span>
                        </div>
                        <div className="mt-1.5 text-xs sm:text-sm font-mono-tech font-bold text-white leading-snug">
                          {metric.value}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Architecture & Delivery Details */}
                <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-start gap-2.5">
                    <Cpu className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400">Architecture: </span>
                      <span className="text-white font-medium">{product.composition}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Layers className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400">Configuration: </span>
                      <span className="text-white font-medium">{product.dosageForm}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400">Application: </span>
                      <span className="text-white font-medium">{product.therapeuticUse}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Package className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400">Dispatch: </span>
                      <span className="text-white font-medium">
                        {product.leadTime} · {product.warranty}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Magnetic CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <MagneticButton
                    onClick={() =>
                      onEnquireProduct(`${product.modelCode} — ${product.name}`)
                    }
                    className="flex-1 py-3.5 px-5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquareQuote className="w-4 h-4" />
                    <span>Request Quotation</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleDownloadPdfSpec}
                    className="py-3.5 px-5 rounded-[6px] border border-white/25 hover:border-[#38BDF8] hover:bg-white/10 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4 text-[#FB940F]" />
                    <span>Datasheet</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          LIGHT ENGINEERING TABS SECTION (FRAMER MOTION layoutId TAB UNDERLINE)
         ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="border-b border-slate-200 px-4 sm:px-6 pt-3 flex flex-wrap gap-1 bg-[#F3F7FC]">
            {(
              [
                { id: 'overview', label: 'Engineering Overview' },
                {
                  id: 'specifications',
                  label: `Technical Specs (${product.specifications.length})`
                },
                { id: 'usage', label: 'Usage & Applications' },
                { id: 'packaging', label: 'Packaging & Dispatch' }
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-3.5 text-xs sm:text-sm font-display font-bold transition-colors cursor-pointer ${
                    active ? 'text-[#004B95]' : 'text-slate-600 hover:text-[#040B16]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.div
                      layoutId="detailTabUnderline"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#004B95] via-[#008DC9] to-[#FB940F]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeTab === 'overview' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 space-y-4">
                      <h2 className="text-xl font-bold text-[#040B16] font-display">
                        Engineering Overview — {product.modelCode}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {product.detailedDescription}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {product.keyFeatures.map((feat) => (
                          <div
                            key={feat}
                            className="p-3.5 rounded-lg bg-[#F3F7FC] border border-slate-200/80 flex items-start gap-2.5"
                          >
                            <Check className="w-4 h-4 text-[#008DC9] shrink-0 mt-0.5" />
                            <span className="text-xs font-medium text-slate-800 leading-relaxed">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 itl-dark-gradient text-white rounded-xl p-6 space-y-4">
                      <h3 className="text-sm font-bold font-display text-[#38BDF8]">
                        Verified Industrial Feedback
                      </h3>
                      {reviews.slice(0, 2).map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-lg bg-white/[0.06] border border-white/10 space-y-1.5"
                        >
                          <div className="text-xs font-bold text-white">“{rev.title}”</div>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {rev.comment}
                          </p>
                          <div className="text-[11px] font-mono-tech text-[#FB940F] font-semibold pt-1">
                            — {rev.author}, {rev.company}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'specifications' && (
                  <div className="max-w-4xl">
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="itl-dark-gradient text-white text-xs font-mono-tech">
                            <th className="py-3.5 px-5">PARAMETER</th>
                            <th className="py-3.5 px-5">
                              SPECIFICATION ({product.modelCode})
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs sm:text-sm font-mono-tech">
                          {product.specifications.map((spec, idx) => (
                            <tr
                              key={spec.parameter}
                              className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F3F7FC]'}
                            >
                              <td className="py-3 px-5 font-semibold text-[#040B16]">
                                {spec.parameter}
                              </td>
                              <td className="py-3 px-5 text-slate-700">{spec.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'usage' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-[#040B16] font-display">
                        Primary Cutting &amp; Process Indications
                      </h3>
                      <ul className="space-y-2.5">
                        {product.usageIndications.map((item) => (
                          <li
                            key={item}
                            className="p-3.5 rounded-lg bg-[#F3F7FC] border border-slate-200/80 text-xs sm:text-sm text-slate-700 flex items-start gap-2.5"
                          >
                            <Check className="w-4 h-4 text-[#008DC9] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-[#040B16] font-display">
                        Target Industrial Sectors
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.applications.map((app) => (
                          <div
                            key={app}
                            className="p-3.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#040B16]"
                          >
                            {app}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'packaging' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {product.packagingDetails.map((pkg) => (
                      <div
                        key={pkg.label}
                        className="p-5 rounded-lg bg-[#F3F7FC] border border-slate-200 space-y-1.5"
                      >
                        <div className="text-xs font-mono-tech font-bold text-[#004B95] uppercase">
                          {pkg.label}
                        </div>
                        <div className="text-sm text-slate-800 leading-relaxed">
                          {pkg.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* DARK VIDEO DEMONSTRATION THEATER */}
        {hasVideo && (
          <section className="itl-dark-gradient text-white rounded-xl border border-white/10 p-6 sm:p-8 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#38BDF8] font-semibold uppercase tracking-wider">
                  <Play className="w-3.5 h-3.5 fill-[#FB940F] text-[#FB940F]" />
                  <span>Live Machine Demonstration</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-display">
                  Watch {product.modelCode} in Production
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  See live cutting accuracy, automated bar indexing, and twin-column structural
                  rigidity recorded at ITL Industries Ltd.’s Indore works.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-black border border-white/15">
                  {youTubeEmbed ? (
                    <iframe
                      src={youTubeEmbed}
                      title={`${product.name} Video Demonstration`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={product.videoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* RELATED MACHINES 3D-TILT GALLERY */}
        {relatedProducts.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-[#008DC9]">
                  Compare Similar Systems
                </div>
                <h2 className="text-2xl font-display font-bold text-[#040B16]">
                  Related ITL Machines
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel, idx) => (
                <TiltSpotlightCard
                  key={rel.id}
                  delay={idx * 0.05}
                  onClick={() => onSelectProduct(rel.id)}
                  className="bg-white rounded-xl border border-slate-200 hover:border-[#008DC9] p-5 shadow-sm hover:shadow-xl cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-44 rounded-lg bg-[#F3F7FC] p-4 flex items-center justify-center overflow-hidden mb-4">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain transition-transform duration-250 group-hover:scale-110"
                      />
                    </div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[#008DC9]">
                      {rel.category} · {rel.capacityLabel}
                    </div>
                    <h3 className="text-lg font-display font-bold text-[#040B16] mt-1 group-hover:text-[#004B95] transition-colors">
                      {rel.modelCode}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">{rel.name}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-display font-bold text-[#004B95]">
                    <span>Inspect Specs</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#FB940F]" />
                  </div>
                </TiltSpotlightCard>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* FULLSCREEN STUDIO LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#040B16]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen view"
              className="absolute top-5 right-5 w-11 h-11 rounded-lg bg-white/10 hover:bg-[#FB940F] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full bg-white rounded-xl p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <div className="h-[60vh] sm:h-[70vh] flex items-center justify-center bg-[#F3F7FC] rounded-lg p-6">
                <img
                  src={currentImage.url}
                  alt={currentImage.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm text-slate-700 font-medium">
                <span>{currentImage.caption}</span>
                <span className="font-mono-tech text-[#004B95]">
                  {activeImageIndex + 1} / {galleryList.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
