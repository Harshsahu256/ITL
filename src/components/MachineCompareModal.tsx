import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MachineModel } from '../types';
import { MagneticButton } from './UltraMotion';
import {
  X,
  Scale,
  ArrowRight,
  Trash2,
  Ruler,
  Crosshair,
  Zap,
  Gauge,
  Cpu,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface MachineCompareModalProps {
  selectedMachines: MachineModel[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemoveMachine: (id: string) => void;
  onClearAll: () => void;
  onInspectProduct: (id: string) => void;
  onEnquireProduct: (label: string) => void;
}

export const MachineCompareModal: React.FC<MachineCompareModalProps> = ({
  selectedMachines,
  isOpen,
  onOpen,
  onClose,
  onRemoveMachine,
  onClearAll,
  onInspectProduct,
  onEnquireProduct
}) => {
  return (
    <>
      {/* FLOATING GLASS COMPARISON TRAY (BOTTOM CENTER WHEN 1-3 MACHINES SELECTED) */}
      <AnimatePresence>
        {selectedMachines.length > 0 && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-2xl itl-dark-gradient text-white rounded-xl border border-[#38BDF8]/40 border-t-[3px] border-t-[#FB940F] shadow-[0_24px_60px_-10px_rgba(4,11,22,0.8)] px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#FB940F] text-[#040B16] flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {selectedMachines.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-md pl-1.5 pr-2 py-1 shrink-0"
                  >
                    <img
                      src={m.image}
                      alt={m.modelCode}
                      referrerPolicy="no-referrer"
                      className="w-7 h-6 object-contain bg-white rounded-xs p-0.5"
                    />
                    <span className="text-[11px] font-mono-tech font-bold text-white whitespace-nowrap">
                      {m.modelCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveMachine(m.id)}
                      aria-label={`Remove ${m.modelCode} from comparison`}
                      className="text-slate-300 hover:text-[#FB940F] cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <button
                type="button"
                onClick={onClearAll}
                title="Clear comparison"
                className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpen}
                className="px-4 py-2 indotech-btn text-xs font-display font-bold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <span>Compare ({selectedMachines.length}/3)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDE-BY-SIDE DARK OBSIDIAN COMPARISON MODAL */}
      <AnimatePresence>
        {isOpen && selectedMachines.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#040B16]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-[0_32px_90px_-15px_rgba(0,0,0,0.75)] border border-slate-200 max-h-[90vh] flex flex-col"
            >
              {/* Modal Dark Header */}
              <div className="itl-dark-gradient text-white px-6 py-5 flex items-center justify-between gap-4 border-b-[3px] border-[#FB940F]">
                <div>
                  <div className="text-[11px] font-mono-tech font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                    Engineering Specification Comparison
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                    Side-by-Side Machine Comparison ({selectedMachines.length} Selected)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close comparison modal"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FB940F] hover:text-[#040B16] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Comparison Matrix */}
              <div className="overflow-auto p-5 sm:p-6">
                <div className="min-w-[680px]">
                  {/* Machine Visual Header Row */}
                  <div
                    className="grid gap-4 pb-5 border-b border-slate-200"
                    style={{
                      gridTemplateColumns: `200px repeat(${selectedMachines.length}, minmax(0, 1fr))`
                    }}
                  >
                    <div className="flex flex-col justify-end text-xs font-mono-tech uppercase tracking-wider text-slate-500 font-bold pb-2">
                      Machine Overview
                    </div>

                    {selectedMachines.map((machine) => (
                      <div
                        key={machine.id}
                        className="bg-[#F3F7FC] rounded-xl border border-slate-200 p-4 flex flex-col justify-between relative"
                      >
                        <button
                          type="button"
                          onClick={() => onRemoveMachine(machine.id)}
                          aria-label={`Remove ${machine.modelCode}`}
                          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-md bg-white border border-slate-200 hover:bg-[#BE123C] hover:text-white text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        <div className="h-32 bg-white rounded-lg p-3 flex items-center justify-center mb-3 border border-slate-200/80">
                          <img
                            src={machine.image}
                            alt={machine.name}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="text-[11px] font-mono-tech font-bold text-[#0F766E] uppercase">
                          {machine.category}
                        </div>
                        <div className="text-lg font-display font-bold text-[#040B16] mt-0.5">
                          {machine.modelCode}
                        </div>
                        <div className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                          {machine.name}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Spec Rows */}
                  {(
                    [
                      {
                        label: 'Cutting Capacity',
                        Icon: Ruler,
                        getValue: (m: MachineModel) => m.capacityLabel
                      },
                      {
                        label: 'Cutting Accuracy',
                        Icon: Crosshair,
                        getValue: (m: MachineModel) => m.cuttingAccuracy
                      },
                      {
                        label: 'Main Drive Motor',
                        Icon: Zap,
                        getValue: (m: MachineModel) => m.mainMotorKw
                      },
                      {
                        label: 'Blade Speed',
                        Icon: Gauge,
                        getValue: (m: MachineModel) => m.bladeSpeedMpm
                      },
                      {
                        label: 'Automation Grade',
                        Icon: Cpu,
                        getValue: (m: MachineModel) => m.automation
                      },
                      {
                        label: 'Dispatch Lead Time',
                        Icon: Clock,
                        getValue: (m: MachineModel) => m.leadTime
                      },
                      {
                        label: 'Standard Warranty',
                        Icon: ShieldCheck,
                        getValue: (m: MachineModel) => m.warranty
                      }
                    ] as const
                  ).map((row, rIdx) => {
                    const RowIcon = row.Icon;
                    return (
                      <div
                        key={row.label}
                        className={`grid gap-4 py-3.5 px-2 items-center border-b border-slate-100 ${
                          rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                        }`}
                        style={{
                          gridTemplateColumns: `200px repeat(${selectedMachines.length}, minmax(0, 1fr))`
                        }}
                      >
                        <div className="flex items-center gap-2 text-xs font-mono-tech font-bold text-[#040B16]">
                          <RowIcon className="w-4 h-4 text-[#004B95] shrink-0" />
                          <span>{row.label}</span>
                        </div>
                        {selectedMachines.map((machine) => (
                          <div
                            key={`${row.label}-${machine.id}`}
                            className="text-xs sm:text-sm font-mono-tech font-semibold text-slate-800 px-2"
                          >
                            {row.getValue(machine)}
                          </div>
                        ))}
                      </div>
                    );
                  })}

                  {/* Action Row */}
                  <div
                    className="grid gap-4 pt-5 items-center"
                    style={{
                      gridTemplateColumns: `200px repeat(${selectedMachines.length}, minmax(0, 1fr))`
                    }}
                  >
                    <div className="text-xs font-mono-tech text-slate-500">
                      Next Steps
                    </div>
                    {selectedMachines.map((machine) => (
                      <div key={`act-${machine.id}`} className="flex flex-col gap-2">
                        <MagneticButton
                          onClick={() => {
                            onClose();
                            onEnquireProduct(`${machine.modelCode} — ${machine.name}`);
                          }}
                          className="w-full py-2.5 px-3 indotech-btn-blue text-xs font-display font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Request Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </MagneticButton>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectProduct(machine.id);
                          }}
                          className="w-full py-2 px-3 rounded-[6px] border border-slate-300 hover:border-[#004B95] text-xs font-display font-bold text-[#040B16] hover:text-[#004B95] transition-colors cursor-pointer"
                        >
                          Full Specifications
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
