import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Film } from 'lucide-react';

export interface VideoClipItem {
  id: string;
  title: string;
  subtitle: string;
  youtubeId: string;
  duration: string;
  category: string;
  highlights: string[];
  parameters: { label: string; value: string }[];
}

export const ITL_VIDEO_LIBRARY: VideoClipItem[] = [
  {
    id: 'corporate-film',
    title: 'ITL Industries Ltd. Corporate Film Clipping',
    subtitle: 'ITL Industries Limited Indore — A BSE Listed, ISO 9001:2015 Certified Company',
    youtubeId: 'Ydtl5oV4yxY',
    duration: '04:35',
    category: 'Corporate Film',
    highlights: [
      'Pioneering India’s first indigenous Double Column Bandsaw & Carbide Circular Saw',
      '52+ Horizontal & Vertical Bandsaw models from 100 MM to 3000 MM capacity',
      '7 NC/CNC Carbide Circular Saw Metal Cutting models from 50 MM to 200 MM dia bar'
    ],
    parameters: [
      { label: 'Established', value: 'Since 1985 (BSE Listed 1993)' },
      { label: 'Bandsaw Range', value: '52 Models (100 – 3000 MM)' },
      { label: 'Circular Saw Range', value: '7 NC Models (50 – 200 MM)' },
      { label: 'Customer Base', value: '2,800+ Global Installations' }
    ]
  },
  {
    id: 'imtex-showcase',
    title: '01 ITL Industries Ltd — IMTEX Exhibition Showcase (IMTEX TV)',
    subtitle: 'Live Demonstration of ITL High-Speed CNC Metal Cutting & Bandsaw Machines',
    youtubeId: 'r-kZqssNNfg',
    duration: '05:12',
    category: 'IMTEX Exhibition',
    highlights: [
      'Live walkthrough of ITL’s Double Column Horizontal Bandsaws & CNC Circular Saws',
      'Engineered at Sanwer Road Industrial Area, Indore (M.P.) for 25+ export countries',
      'Backed by nationwide service engineers and dedicated USA spares warehouse'
    ],
    parameters: [
      { label: 'Event', value: 'IMTEX Flagship Exhibition' },
      { label: 'Featured Line', value: 'ITL-CSNC & LMG Bandsaws' },
      { label: 'R&D Projects', value: '40+ Custom Completed' },
      { label: 'Export Reach', value: '25+ Countries Worldwide' }
    ]
  }
];

interface VideoDemoModalProps {
  isOpen: boolean;
  initialVideoId?: string;
  onClose: () => void;
  onRequestQuote: (subject: string) => void;
}

export const VideoDemoModal: React.FC<VideoDemoModalProps> = ({
  isOpen,
  initialVideoId = 'corporate-film',
  onClose,
  onRequestQuote
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialVideoId);

  if (!isOpen) return null;

  const currentClip =
    ITL_VIDEO_LIBRARY.find((c) => c.id === selectedId) || ITL_VIDEO_LIBRARY[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="ITL Industries Corporate and Machine Demonstration Video Player"
    >
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-3 text-xs font-mono-tech text-slate-300">
            <Film className="w-4 h-4 text-sky-400" />
            <span className="text-sky-400 font-semibold">{currentClip.category}</span>
            <span>·</span>
            <span>{currentClip.title}</span>
          </div>

          <div className="flex items-center gap-2">
            {ITL_VIDEO_LIBRARY.map((clip) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => setSelectedId(clip.id)}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  clip.id === currentClip.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {clip.category}
              </button>
            ))}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-2"
              aria-label="Close video player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded Official YouTube Video from itl.co.in */}
        <div className="relative bg-black aspect-[16/9] w-full border-b border-slate-800">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${currentClip.youtubeId}?autoplay=1&rel=0`}
            title={currentClip.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Highlights & Direct Action */}
        <div className="p-6 bg-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="text-xs font-mono-tech text-sky-400 font-semibold">
              {currentClip.subtitle}
            </div>
            <ul className="space-y-1">
              {currentClip.highlights.map((item) => (
                <li key={item} className="text-xs text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(currentClip.title);
            }}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold rounded-lg flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Enquire About Featured Machines</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
