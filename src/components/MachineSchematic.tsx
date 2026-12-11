import React from 'react';
import { MachineModel } from '../data/itlData';

interface MachineSchematicProps {
  type: MachineModel['schematicType'];
  modelCode: string;
  capacityLabel: string;
  interactive?: boolean;
  dark?: boolean;
}

export const MachineSchematic: React.FC<MachineSchematicProps> = ({
  type,
  modelCode,
  capacityLabel,
  dark = false
}) => {
  const strokeMain = dark ? '#38bdf8' : '#0284c7';
  const strokeSecondary = dark ? '#94a3b8' : '#475569';
  const surfaceFill = dark ? '#1e293b' : '#f1f5f9';
  const accentFill = dark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.10)';

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between p-5 select-none overflow-hidden ${
        dark
          ? 'bg-slate-900/90 text-slate-100 blueprint-grid-dark'
          : 'bg-slate-100/80 text-slate-900 blueprint-grid'
      }`}
    >
      {/* Top Technical Callout Row */}
      <div className="flex items-center justify-between gap-4 z-10 text-xs font-mono-tech">
        <span className={dark ? 'text-sky-400 font-semibold' : 'text-sky-700 font-semibold'}>
          CAD // {modelCode}
        </span>
        <span className={dark ? 'text-slate-400' : 'text-slate-600'}>
          {capacityLabel}
        </span>
      </div>

      {/* Central SVG Engineering Schematic */}
      <div className="my-auto flex items-center justify-center py-3 z-10">
        {type === 'circular-saw' && (
          <svg viewBox="0 0 420 220" className="w-full max-h-52">
            {/* Base CNC Enclosure Frame */}
            <rect x="45" y="145" width="330" height="50" rx="3" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="2" />
            <rect x="70" y="35" width="215" height="110" rx="4" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="2" />
            {/* Viewing Window */}
            <rect x="95" y="55" width="110" height="65" rx="2" fill={accentFill} stroke={strokeMain} strokeWidth="1.5" />
            {/* TCT Carbide Circular Saw Blade & Hub */}
            <circle cx="240" cy="92" r="44" fill={accentFill} stroke={strokeMain} strokeWidth="2" strokeDasharray="5 3" />
            <circle cx="240" cy="92" r="14" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            <circle cx="240" cy="92" r="4" fill={strokeMain} />
            {/* Steel Billet Cross-Section Being Cut */}
            <circle cx="202" cy="112" r="16" fill={dark ? '#334155' : '#cbd5e1'} stroke={strokeMain} strokeWidth="2" />
            <line x1="192" y1="102" x2="212" y2="122" stroke={strokeMain} strokeWidth="1.5" />
            {/* CNC Pendant Control Arm */}
            <line x1="285" y1="60" x2="345" y2="60" stroke={strokeSecondary} strokeWidth="3" />
            <line x1="345" y1="60" x2="345" y2="80" stroke={strokeSecondary} strokeWidth="3" />
            <rect x="320" y="80" width="52" height="42" rx="3" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            <rect x="327" y="87" width="38" height="20" fill={accentFill} />
            {/* Dimension Line */}
            <line x1="45" y1="208" x2="375" y2="208" stroke={strokeMain} strokeWidth="1" />
            <text x="210" y="204" textAnchor="middle" fill={strokeMain} fontSize="10" fontFamily="monospace">
              HIGH-SPEED CNC CARBIDE SAW ARCHITECTURE
            </text>
          </svg>
        )}

        {type === 'horizontal-bandsaw' && (
          <svg viewBox="0 0 420 220" className="w-full max-h-52">
            {/* Machine Bed */}
            <rect x="50" y="140" width="320" height="52" rx="3" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="2" />
            {/* Twin Hard-Chrome Vertical Columns */}
            <rect x="88" y="28" width="18" height="114" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            <rect x="314" y="28" width="18" height="114" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            {/* Horizontal Saw Bow Bridge */}
            <rect x="68" y="54" width="284" height="54" rx="6" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
            {/* Band Wheels */}
            <circle cx="115" cy="81" r="20" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="2" />
            <circle cx="305" cy="81" r="20" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="2" />
            {/* Exposed Bandsaw Blade Spanning Center */}
            <line x1="135" y1="108" x2="285" y2="108" stroke={strokeMain} strokeWidth="2.5" />
            {/* Hydraulic Vise & Round Bar Bundle */}
            <rect x="165" y="112" width="16" height="28" fill={strokeSecondary} />
            <rect x="239" y="112" width="16" height="28" fill={strokeSecondary} />
            <circle cx="195" cy="126" r="12" fill={dark ? '#334155' : '#cbd5e1'} stroke={strokeMain} strokeWidth="2" />
            <circle cx="220" cy="126" r="12" fill={dark ? '#334155' : '#cbd5e1'} stroke={strokeMain} strokeWidth="2" />
            <circle cx="207" cy="108" r="12" fill={dark ? '#334155' : '#cbd5e1'} stroke={strokeMain} strokeWidth="2" />
            <text x="210" y="206" textAnchor="middle" fill={strokeMain} fontSize="10" fontFamily="monospace">
              RIGID TWIN-COLUMN HORIZONTAL BANDSAW
            </text>
          </svg>
        )}

        {type === 'vertical-bandsaw' && (
          <svg viewBox="0 0 420 220" className="w-full max-h-52">
            {/* Heavy C-Frame Vertical Throat */}
            <path
              d="M95 30 H270 V78 H155 V148 H295 V190 H95 Z"
              fill={surfaceFill}
              stroke={strokeSecondary}
              strokeWidth="2"
            />
            {/* Upper & Lower Blade Housing */}
            <rect x="225" y="24" width="68" height="52" rx="4" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
            {/* Vertical Blade Line */}
            <line x1="258" y1="76" x2="258" y2="148" stroke={strokeMain} strokeWidth="2.5" strokeDasharray="4 2" />
            {/* Die Steel Block on T-Slot Table */}
            <rect x="218" y="116" width="76" height="32" fill={dark ? '#334155' : '#cbd5e1'} stroke={strokeMain} strokeWidth="2" />
            {/* Dimension Throat Depth Indicator */}
            <line x1="158" y1="102" x2="256" y2="102" stroke={strokeMain} strokeWidth="1.5" />
            <text x="207" y="96" textAnchor="middle" fill={strokeMain} fontSize="9" fontFamily="monospace">
              1200mm THROAT
            </text>
            <text x="210" y="208" textAnchor="middle" fill={strokeMain} fontSize="10" fontFamily="monospace">
              VERTICAL PLATE & DIE BLOCK BANDSAW
            </text>
          </svg>
        )}

        {type === 'gantry-bandsaw' && (
          <svg viewBox="0 0 420 220" className="w-full max-h-52">
            {/* Gantry Floor Rails */}
            <line x1="35" y1="186" x2="385" y2="186" stroke={strokeSecondary} strokeWidth="4" />
            {/* Massive Gantry Columns */}
            <rect x="65" y="24" width="26" height="162" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            <rect x="329" y="24" width="26" height="162" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            {/* Crosshead Bow */}
            <rect x="55" y="42" width="310" height="44" rx="4" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
            {/* Giant Forged Ingot Block (3000mm Scale) */}
            <rect x="135" y="102" width="150" height="72" rx="4" fill={dark ? '#334155' : '#cbd5e1'} stroke={strokeMain} strokeWidth="2" />
            <line x1="91" y1="86" x2="329" y2="86" stroke={strokeMain} strokeWidth="2.5" />
            <text x="210" y="142" textAnchor="middle" fill={strokeMain} fontSize="11" fontFamily="monospace" fontWeight="bold">
              3000 × 3000 MM CAPACITY
            </text>
            <text x="210" y="206" textAnchor="middle" fill={strokeMain} fontSize="10" fontFamily="monospace">
              ULTRA-HEAVY MOVING GANTRY ARCHITECTURE
            </text>
          </svg>
        )}

        {type === 'tct-blade' && (
          <svg viewBox="0 0 420 220" className="w-full max-h-52">
            {/* Outer Saw Ring */}
            <circle cx="210" cy="105" r="76" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" strokeDasharray="8 4" />
            <circle cx="210" cy="105" r="62" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="1.5" />
            {/* Center Bore & Pin Holes */}
            <circle cx="210" cy="105" r="18" fill={dark ? '#0f172a' : '#ffffff'} stroke={strokeMain} strokeWidth="2" />
            <circle cx="210" cy="75" r="4" fill={strokeMain} />
            <circle cx="210" cy="135" r="4" fill={strokeMain} />
            <circle cx="180" cy="105" r="4" fill={strokeMain} />
            <circle cx="240" cy="105" r="4" fill={strokeMain} />
            {/* Expansion Laser Slots */}
            <line x1="210" y1="29" x2="210" y2="48" stroke={strokeMain} strokeWidth="2" />
            <line x1="210" y1="162" x2="210" y2="181" stroke={strokeMain} strokeWidth="2" />
            <line x1="134" y1="105" x2="153" y2="105" stroke={strokeMain} strokeWidth="2" />
            <line x1="267" y1="105" x2="286" y2="105" stroke={strokeMain} strokeWidth="2" />
            <text x="210" y="204" textAnchor="middle" fill={strokeMain} fontSize="10" fontFamily="monospace">
              INDORE SAWS & TOOLS — TCT & BI-METAL GEOMETRY
            </text>
          </svg>
        )}

        {type === 'hydraulics' && (
          <svg viewBox="0 0 420 220" className="w-full max-h-52">
            {/* Hydraulic Power Pack Tank */}
            <rect x="65" y="105" width="160" height="75" rx="4" fill={surfaceFill} stroke={strokeSecondary} strokeWidth="2" />
            {/* Proportional Manifold Block & Cylinders */}
            <rect x="95" y="52" width="100" height="53" rx="3" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
            <rect x="255" y="65" width="95" height="36" rx="3" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
            <line x1="350" y1="83" x2="385" y2="83" stroke={strokeMain} strokeWidth="6" />
            {/* High-Pressure Lines */}
            <path d="M195 72 H255 M195 90 H255" stroke={strokeMain} strokeWidth="2" />
            <circle cx="145" cy="142" r="18" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
            <text x="210" y="204" textAnchor="middle" fill={strokeMain} fontSize="10" fontFamily="monospace">
              BOSCH REXROTH & OEM HYDRAULIC MANIFOLD SYSTEMS
            </text>
          </svg>
        )}
      </div>

      {/* Bottom Precision Tolerance Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono-tech pt-2 border-t border-slate-300/50 dark:border-slate-700/60 z-10">
        <span className={dark ? 'text-slate-400' : 'text-slate-500'}>ISO 9001:2015 CERTIFIED</span>
        <span className={dark ? 'text-slate-300' : 'text-slate-700'}>INDORE, BHARAT</span>
      </div>
    </div>
  );
};
