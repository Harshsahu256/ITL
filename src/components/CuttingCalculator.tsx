import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MachineModel } from '../types';
import { SplitRevealHeading, MagneticButton } from './UltraMotion';
import {
  ArrowRight,
  Calculator,
  Sliders,
  Zap,
  Clock,
  CheckCircle2,
  Gauge
} from 'lucide-react';

interface CuttingCalculatorProps {
  products: MachineModel[];
  onInspectProduct: (productId: string) => void;
  onSelectModelForQuote: (modelLabel: string, notes: string) => void;
}

interface MaterialPreset {
  id: string;
  name: string;
  shortTag: string;
  hardnessBhn: string;
  cuttingRateCm2PerMinCarbide: number;
  cuttingRateCm2PerMinBandsaw: number;
  accentHex: string;
}

const MATERIALS: MaterialPreset[] = [
  {
    id: 'en8',
    name: 'Medium Carbon Steel (EN8 / C45)',
    shortTag: 'EN8 / C45',
    hardnessBhn: '180 – 210 HB',
    cuttingRateCm2PerMinCarbide: 420,
    cuttingRateCm2PerMinBandsaw: 85,
    accentHex: '#004B95'
  },
  {
    id: 'en24',
    name: 'Alloy Forging Steel (EN24 / 42CrMo4)',
    shortTag: 'EN24 ALLOY',
    hardnessBhn: '240 – 280 HB',
    cuttingRateCm2PerMinCarbide: 310,
    cuttingRateCm2PerMinBandsaw: 62,
    accentHex: '#0F766E'
  },
  {
    id: 'ss304',
    name: 'Stainless Steel (SS 304 / 316)',
    shortTag: 'SS 304 / 316',
    hardnessBhn: '190 – 230 HB',
    cuttingRateCm2PerMinCarbide: 240,
    cuttingRateCm2PerMinBandsaw: 45,
    accentHex: '#D97706'
  },
  {
    id: 'd2',
    name: 'Die & Tool Steel (D2 / H13)',
    shortTag: 'D2 / H13 DIE',
    hardnessBhn: '250 – 300 HB',
    cuttingRateCm2PerMinCarbide: 210,
    cuttingRateCm2PerMinBandsaw: 38,
    accentHex: '#BE123C'
  }
];

export const CuttingCalculator: React.FC<CuttingCalculatorProps> = ({
  products,
  onInspectProduct,
  onSelectModelForQuote
}) => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('en8');
  const [diameterMm, setDiameterMm] = useState<number>(130);
  const [monthlyCuts, setMonthlyCuts] = useState<number>(10000);

  const selectedMaterial = useMemo(
    () => MATERIALS.find((m) => m.id === selectedMaterialId) || MATERIALS[0],
    [selectedMaterialId]
  );

  const metrics = useMemo(() => {
    const radiusCm = diameterMm / 20;
    const areaCm2 = Math.PI * radiusCm * radiusCm;
    const canUseCarbideSaw = diameterMm <= 200;

    const cycleSecondsCarbide = Math.max(
      8,
      Math.round((areaCm2 / selectedMaterial.cuttingRateCm2PerMinCarbide) * 60 + 4)
    );
    const cycleSecondsBandsaw = Math.max(
      24,
      Math.round((areaCm2 / selectedMaterial.cuttingRateCm2PerMinBandsaw) * 60 + 8)
    );

    // Match an actual catalog product so photo + spec link are live
    const targetProductId =
      diameterMm <= 75
        ? 'itl-cnc-75'
        : diameterMm <= 200
        ? 'itl-csnc-150'
        : diameterMm <= 360
        ? 'itl-210-lmga'
        : 'itl-560-lmgtv';

    const matchedProduct =
      products.find((p) => p.id === targetProductId) || products[0];

    const recommendedModel =
      diameterMm <= 75
        ? 'ITL-CNC-75'
        : diameterMm <= 200
        ? 'ITL-CSNC-150 / 175'
        : diameterMm <= 420
        ? 'ITL-210-LMGA / 450 NC'
        : 'ITL-560-LMGTV / JUMBO';

    const recommendedCategory = canUseCarbideSaw
      ? 'High-Speed CNC Carbide Circular Saw'
      : 'Double Column CNC Horizontal Bandsaw';

    const activeCycleSec = canUseCarbideSaw
      ? cycleSecondsCarbide
      : cycleSecondsBandsaw;

    const shiftHoursSavedPerMonth = Math.max(
      14,
      Math.round(((cycleSecondsBandsaw * 1.35 - activeCycleSec) * monthlyCuts) / 3600)
    );

    const speedupFactor = (cycleSecondsBandsaw / activeCycleSec).toFixed(1);
    const carbideBarPct = Math.max(
      16,
      Math.min(100, Math.round((activeCycleSec / cycleSecondsBandsaw) * 100))
    );

    return {
      areaCm2: areaCm2.toFixed(1),
      canUseCarbideSaw,
      cycleSecondsCarbide,
      cycleSecondsBandsaw,
      activeCycleSec,
      recommendedModel,
      recommendedCategory,
      shiftHoursSavedPerMonth,
      speedupFactor,
      carbideBarPct,
      matchedProduct
    };
  }, [diameterMm, monthlyCuts, selectedMaterial, products]);

  return (
    <section
      id="selector"
      className="py-16 sm:py-20 bg-white border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0F766E] mb-2">
              Interactive Production &amp; Cycle-Time Simulator
            </div>
            <SplitRevealHeading
              as="h2"
              text="Find Your Ideal Machine & Cut Time"
              className="text-3xl sm:text-4xl font-display font-bold text-[#040B16] text-balance"
            />
            <div className="mt-3 w-24 h-[3.5px] bg-gradient-to-r from-[#004B95] via-[#0F766E] to-[#FB940F] rounded-full" />
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
            Adjust alloy grade, bar diameter, and monthly batch volume to benchmark ITL’s
            Carbide Circular Saws (50–200 mm) and Double Column Bandsaws (100–3000 mm).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 7 COLUMNS: Clean Light Architectural Control Console */}
          <div className="lg:col-span-7 bg-[#F3F7FC] border border-slate-200/90 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div className="space-y-7">
              {/* Step 1: Alloy Grade */}
              <div>
                <div className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#040B16] mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#004B95] text-white inline-flex items-center justify-center text-[10px]">
                    1
                  </span>
                  <span>Select Workpiece Alloy Grade</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MATERIALS.map((mat) => {
                    const active = mat.id === selectedMaterialId;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => setSelectedMaterialId(mat.id)}
                        style={
                          active
                            ? {
                                borderColor: mat.accentHex,
                                borderTopColor: mat.accentHex
                              }
                            : undefined
                        }
                        className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-white border-t-[4px] shadow-md'
                            : 'bg-white/75 border-slate-200 hover:bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-mono-tech font-bold uppercase tracking-wider"
                            style={{ color: mat.accentHex }}
                          >
                            {mat.shortTag}
                          </span>
                          {active && (
                            <CheckCircle2
                              className="w-4 h-4 shrink-0"
                              style={{ color: mat.accentHex }}
                            />
                          )}
                        </div>
                        <div className="text-sm font-display font-bold text-[#040B16] mt-1">
                          {mat.name}
                        </div>
                        <div className="text-[11px] font-mono-tech text-slate-500 mt-1">
                          Hardness: {mat.hardnessBhn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Bar Diameter Slider */}
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label
                    htmlFor="diameter-slider"
                    className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#040B16] flex items-center gap-2"
                  >
                    <Sliders className="w-3.5 h-3.5 text-[#004B95]" />
                    <span>2. Bar / Billet Diameter</span>
                  </label>
                  <span className="text-lg font-mono-tech font-bold text-[#004B95]">
                    Ø {diameterMm} mm{' '}
                    <span className="text-xs text-slate-500 font-medium">
                      ({metrics.areaCm2} cm²)
                    </span>
                  </span>
                </div>

                <input
                  id="diameter-slider"
                  type="range"
                  min={50}
                  max={800}
                  step={10}
                  value={diameterMm}
                  onChange={(e) => setDiameterMm(Number(e.target.value))}
                  className="w-full accent-[#004B95] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />

                <div className="flex justify-between text-[11px] font-mono-tech text-slate-500 mt-2">
                  <span>50 mm</span>
                  <span className="text-[#0F766E] font-semibold">200 mm Carbide Max</span>
                  <span>450 mm</span>
                  <span>800 mm Heavy</span>
                </div>
              </div>

              {/* Step 3: Monthly Production Volume */}
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label
                    htmlFor="volume-slider"
                    className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#040B16] flex items-center gap-2"
                  >
                    <Gauge className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>3. Monthly Production Volume</span>
                  </label>
                  <span className="text-lg font-mono-tech font-bold text-[#D97706]">
                    {monthlyCuts.toLocaleString()} cuts/mo
                  </span>
                </div>

                <input
                  id="volume-slider"
                  type="range"
                  min={1000}
                  max={30000}
                  step={1000}
                  value={monthlyCuts}
                  onChange={(e) => setMonthlyCuts(Number(e.target.value))}
                  className="w-full accent-[#FB940F] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />

                <div className="flex justify-between text-[11px] font-mono-tech text-slate-500 mt-2">
                  <span>1,000 pcs/mo</span>
                  <span>15,000 pcs/mo</span>
                  <span>30,000 pcs/mo</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>Empirical cutting benchmarks from ITL R&amp;D Center, Indore.</span>
              <span className="font-mono-tech font-semibold text-[#040B16]">
                Accuracy: ±0.05 mm to ±0.10 mm
              </span>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: Signature Dark-Blue Gradient Live Telemetry Output */}
          <div className="lg:col-span-5 itl-dark-gradient text-white rounded-xl border border-[#0D2545] border-t-[4px] border-t-[#FB940F] p-6 sm:p-7 flex flex-col justify-between shadow-[0_26px_60px_-18px_rgba(4,11,22,0.58)]">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-[11px] font-mono-tech border-b border-white/15 pb-3">
                <span className="text-[#38BDF8] font-bold uppercase tracking-wider">
                  Recommended ITL System
                </span>
                <span className="text-[#FB940F] font-bold">
                  {metrics.canUseCarbideSaw ? `${metrics.speedupFactor}× FASTER` : 'HEAVY LMG'}
                </span>
              </div>

              {/* Matched Live Machine Preview Card */}
              <div className="flex items-center gap-4 bg-white/[0.06] border border-white/12 rounded-xl p-3.5">
                <div className="w-24 h-20 bg-white rounded-lg p-2 flex items-center justify-center shrink-0 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={metrics.matchedProduct.id}
                      src={metrics.matchedProduct.image}
                      alt={metrics.recommendedModel}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.22 }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </AnimatePresence>
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tech text-[#38BDF8] truncate">
                    {metrics.recommendedCategory}
                  </div>
                  <div className="text-xl font-display font-bold text-white leading-tight mt-0.5">
                    {metrics.recommendedModel}
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(metrics.matchedProduct.id)}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-mono-tech font-semibold text-[#FB940F] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Inspect Full Specs</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Dual Live Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#040B16]/75 border border-white/12">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-[#FB940F]" />
                    <span>Est. Time / Cut</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono-tech text-[#FB940F] mt-1">
                    {metrics.activeCycleSec}s
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {metrics.canUseCarbideSaw
                      ? `vs ${metrics.cycleSecondsBandsaw}s bandsaw`
                      : 'Twin-column LMG feed'}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#040B16]/75 border border-white/12">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-slate-300">
                    <Zap className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Time Saved</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono-tech text-[#10B981] mt-1">
                    +{metrics.shiftHoursSavedPerMonth}h
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Per month saved
                  </div>
                </div>
              </div>

              {/* Animated Visual Speed Benchmark Bar */}
              <div className="space-y-2.5 bg-[#040B16]/60 border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between text-[11px] font-mono-tech">
                  <span className="text-slate-300">Recommended ITL Cycle</span>
                  <span className="text-[#FB940F] font-bold">{metrics.activeCycleSec} sec</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${metrics.carbideBarPct}%` }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    className="h-full bg-gradient-to-r from-[#10B981] via-[#38BDF8] to-[#FB940F] rounded-full"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono-tech pt-1">
                  <span className="text-slate-400">Conventional Manual / Std Saw</span>
                  <span className="text-slate-300">{metrics.cycleSecondsBandsaw} sec</span>
                </div>
                <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-slate-500/70 rounded-full" />
                </div>
              </div>

              <div className="space-y-2 text-xs font-mono-tech text-slate-300 pt-1">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Recommended Tooling:</span>
                  <span className="text-white text-right">
                    {metrics.canUseCarbideSaw
                      ? 'Indore Saws Cermet / TCT Blade'
                      : 'Indore Saws M42 / Carbide Bandsaw'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15">
              <MagneticButton
                onClick={() =>
                  onSelectModelForQuote(
                    `${metrics.matchedProduct.modelCode} — ${metrics.matchedProduct.name}`,
                    `Simulated Cut: Ø${diameterMm}mm ${selectedMaterial.name} (${monthlyCuts.toLocaleString()} cuts/month, Est. ${metrics.activeCycleSec}s/cut). Please share proposal for ${metrics.recommendedModel}.`
                  )
                }
                className="w-full py-3.5 px-5 indotech-btn text-xs sm:text-sm font-display font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                <span>Request Proposal for {metrics.recommendedModel}</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
