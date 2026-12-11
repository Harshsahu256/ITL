import React, { useState } from 'react';
import { GLOBAL_PRESENCE_HUBS, GlobalRegionHub } from '../data/itlData';
import { Globe, MapPin, ArrowUpRight } from 'lucide-react';

interface GlobalPresenceSectionProps {
  onEnquireRegion: (regionName: string) => void;
}

export const GlobalPresenceSection: React.FC<GlobalPresenceSectionProps> = ({
  onEnquireRegion
}) => {
  const [activeHub, setActiveHub] = useState<GlobalRegionHub>(GLOBAL_PRESENCE_HUBS[0]);

  return (
    <section id="presence" className="py-20 bg-[#f7f6f2] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono-tech text-amber-700 font-semibold tracking-wider uppercase mb-2">
              OUR PRESENCE ALL OVER THE WORLD
            </div>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-zinc-950 font-display [text-wrap:balance]">
              Make in Bharat Engineering · Exporting to 25+ Countries Worldwide
            </h2>
            <p className="mt-3 text-zinc-600 text-base leading-relaxed">
              Backed by our Indore head office, nationwide resident service engineers across all
              cities of India, and a dedicated USA warehouse for prompt spare parts supply.
            </p>
          </div>

          {/* Interactive Region Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-white rounded-2xl border border-zinc-200 shadow-2xs">
            {GLOBAL_PRESENCE_HUBS.map((hub) => {
              const isSelected = hub.id === activeHub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setActiveHub(hub)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-zinc-950 text-white shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {hub.region.split('&')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Authentic ITL Global Presence World Map with Indian Flag */}
          <div className="lg:col-span-7 bg-zinc-950 rounded-3xl border border-zinc-800 p-5 md:p-7 flex flex-col justify-between overflow-hidden shadow-lg">
            <div className="flex items-center justify-between text-xs font-mono-tech text-zinc-300 mb-4">
              <span>ITL INDUSTRIES LTD. · GLOBAL EXPORT MAP</span>
              <span className="text-amber-400 font-semibold">
                HQ: INDORE (M.P.) · USA WAREHOUSE
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
              <img
                src="/assets/itl/world-map-flag.gif"
                alt="ITL Industries Ltd. Our Presence All Over The World Map"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-zinc-800 text-xs font-mono-tech">
              <div>
                <div className="text-zinc-400">Head Office</div>
                <div className="text-white font-semibold mt-0.5">Indore, Bharat</div>
              </div>
              <div>
                <div className="text-zinc-400">Domestic Reach</div>
                <div className="text-white font-semibold mt-0.5">All Major Cities</div>
              </div>
              <div>
                <div className="text-zinc-400">Overseas Hub</div>
                <div className="text-amber-400 font-semibold mt-0.5">USA Warehouse</div>
              </div>
              <div>
                <div className="text-zinc-400">Export Footprint</div>
                <div className="text-white font-semibold mt-0.5">25+ Countries</div>
              </div>
            </div>
          </div>

          {/* Selected Region Details Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-zinc-200/90 p-6 md:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-tech text-zinc-500 pb-4 border-b border-zinc-100">
                <span className="flex items-center gap-1.5 text-amber-700 font-semibold">
                  <Globe className="w-4 h-4" />
                  {activeHub.region}
                </span>
                <span className="font-semibold text-zinc-900">
                  {activeHub.installationsCount}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-zinc-950 mt-5 font-display">
                {activeHub.hubTitle}
              </h3>
              <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                {activeHub.description}
              </p>

              <div className="mt-6 pt-5 border-t border-zinc-100">
                <div className="text-xs font-mono-tech text-zinc-500 mb-2">
                  AFTER-SALES SERVICE & SPARES COMMITMENT
                </div>
                <div className="text-sm font-semibold text-zinc-950">
                  {activeHub.leadTimeSupport}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs font-mono-tech text-zinc-500 mb-2.5">
                  KEY INDUSTRIAL CLUSTERS & COUNTRIES SERVED
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-zinc-700 font-medium">
                  {activeHub.countriesCovered.map((place, idx) => (
                    <React.Fragment key={place}>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-amber-600 shrink-0" />
                        {place}
                      </span>
                      {idx < activeHub.countriesCovered.length - 1 && (
                        <span aria-hidden="true" className="text-zinc-300">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => onEnquireRegion(activeHub.region)}
                className="w-full py-3.5 px-4 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Connect with {activeHub.region.split('&')[0].trim()} Team</span>
                <ArrowUpRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
