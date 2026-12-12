import React from 'react';
import { X } from 'lucide-react';
import type { SlideMeta } from '../data/slidesData';
import { UI_STRINGS, useLanguage } from '../utils/i18n';

interface SpeakerNotesDrawerProps {
  slide: SlideMeta;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({ slide, onClose }) => {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  return (
    <aside
      aria-label="Speaker presentation notes"
      className="w-full shrink-0 border-t border-slate-200 bg-white/95 animate-drawer-in"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 max-h-[172px] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-2 mb-2.5">
          <div>
            <p className="text-xs font-mono font-semibold text-sky-700">
              {ui.presenterPoints} · {ui.slideLabel} {String(slide.number).padStart(2, '0')}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{slide.figureCaption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeNotes}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-sm">
          <div className="lg:col-span-7">
            <p className="text-slate-700 leading-relaxed">{slide.speakerNotes}</p>
          </div>
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-s border-slate-100 pt-3 lg:pt-0 lg:ps-5">
            <p className="text-xs font-semibold text-slate-500 mb-2">{ui.keyTakeaways}</p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {slide.summaryPoints.map((pt) => (
                <li key={pt} className="leading-relaxed">
                  • {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
};
