import React, { useState } from 'react';
import { MachineModel } from '../data/itlData';
import { MachineSchematic } from './MachineSchematic';
import { X, Check, ArrowRight, Printer } from 'lucide-react';

interface MachineSpecModalProps {
  machine: MachineModel | null;
  onClose: () => void;
  onSelectForQuote: (modelCode: string, notes: string) => void;
}

export const MachineSpecModal: React.FC<MachineSpecModalProps> = ({
  machine,
  onClose,
  onSelectForQuote
}) => {
  const [viewMode, setViewMode] = useState<'photo' | 'cad'>('photo');

  if (!machine) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${machine.modelCode} Technical Specification Sheet`}
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-3 text-xs font-mono-tech">
            <span className="text-sky-400 font-semibold">{machine.modelCode}</span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300">{machine.category}</span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300">{machine.automation}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close datasheet"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono-tech text-slate-500">
                  VISUAL INSPECTION
                </span>
                <div className="flex gap-1 bg-slate-100 p-1 rounded-md">
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                      viewMode === 'photo'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Machine Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('cad')}
                    className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                      viewMode === 'cad'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    CAD Schematic
                  </button>
                </div>
              </div>

              <div className="h-64 rounded-lg overflow-hidden border border-slate-200 bg-white flex items-center justify-center p-4">
                {viewMode === 'photo' ? (
                  <img
                    src={machine.image}
                    alt={machine.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <MachineSchematic
                    type={machine.schematicType}
                    modelCode={machine.modelCode}
                    capacityLabel={machine.capacityLabel}
                  />
                )}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 font-mono-tech text-xs">
              <div className="text-slate-500 font-semibold">
                PRIMARY ENGINEERING TELEMETRY
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Cutting Capacity:</span>
                <span className="text-slate-900 font-semibold">{machine.capacityLabel}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Cutting Speed:</span>
                <span className="text-slate-900 font-semibold">{machine.bladeSpeedMpm}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Main Drive Rating:</span>
                <span className="text-slate-900 font-semibold">{machine.mainMotorKw}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Index / Cut Accuracy:</span>
                <span className="text-slate-900 font-semibold">{machine.cuttingAccuracy}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Approx. Net Mass:</span>
                <span className="text-slate-900 font-semibold">{machine.weightKg}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 font-display">
                {machine.name}
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {machine.summary}
              </p>

              <div className="mt-6">
                <div className="text-xs font-mono-tech text-slate-500 mb-3">
                  STANDARD DESIGN & AUTOMATION FEATURES
                </div>
                <ul className="space-y-2">
                  {machine.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <div className="text-xs font-mono-tech text-slate-500 mb-2">
                  TARGET INDUSTRIAL APPLICATIONS
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-700">
                  {machine.applications.map((app, i) => (
                    <React.Fragment key={app}>
                      <span>{app}</span>
                      {i < machine.applications.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                <span>Print Technical Spec Sheet</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectForQuote(
                    machine.modelCode,
                    `Requesting budgetary offer & GA drawing for ${machine.modelCode} (${machine.name})`
                  );
                }}
                className="px-5 py-2.5 bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold rounded-lg flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Request Price & Delivery Lead Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
