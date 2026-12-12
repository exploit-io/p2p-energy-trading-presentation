import React, { useState } from 'react';
import { SLIDES_DATA } from '../data/slidesData';
import { SLIDES_DATA_FA } from '../data/slidesDataFa';
import { PAPER_SECTIONS } from '../utils/presentationLogic';
import { SECTION_LABELS_FA, UI_STRINGS, useLanguage } from '../utils/i18n';

interface SlideOverviewGridProps {
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewGrid: React.FC<SlideOverviewGridProps> = ({
  currentSlideIndex,
  onSelectSlide,
  onClose,
}) => {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];
  const slides = lang === 'fa' ? SLIDES_DATA_FA : SLIDES_DATA;
  const [selectedSection, setSelectedSection] = useState<string>('all');

  const visibleSlides =
    selectedSection === 'all'
      ? slides
      : slides.filter((s) => s.sectionId === selectedSection);

  return (
    <section
      aria-label="Slide overview directory"
      className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-sky-700 mb-1">
            {ui.overviewKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
            {ui.overviewTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
        >
          {ui.returnToSlide} {String(currentSlideIndex + 1).padStart(2, '0')}
        </button>
      </div>

      {/* Section Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg mb-6"
        role="tablist"
        aria-label="Filter slides by research section"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedSection === 'all'}
          onClick={() => setSelectedSection('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            selectedSection === 'all'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {ui.allSlides}
        </button>
        {PAPER_SECTIONS.map((sec) => {
          const shortLabel = lang === 'fa' ? (SECTION_LABELS_FA[sec.id]?.shortLabel ?? sec.shortLabel) : sec.shortLabel;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={selectedSection === sec.id}
              onClick={() => setSelectedSection(sec.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedSection === sec.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sec.number}. {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Grid of Slide Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" data-testid="overview-slide-grid">
        {visibleSlides.map((slide) => {
          const idx = slide.number - 1;
          const isCurrent = idx === currentSlideIndex;
          return (
            <button
              key={slide.number}
              type="button"
              onClick={() => {
                onSelectSlide(idx);
                onClose();
              }}
              className={`interactive-card text-start rounded-xl p-4 border flex flex-col justify-between min-h-[164px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                isCurrent
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono tabular-nums text-xs font-semibold ${
                      isCurrent ? 'text-emerald-300' : 'text-sky-700'
                    }`}
                  >
                    {ui.slideLabel} {String(slide.number).padStart(2, '0')}
                  </span>
                  <span className={`text-[11px] truncate ${isCurrent ? 'text-slate-300' : 'text-slate-500'}`}>
                    {slide.sectionLabel.split('·')[0].trim()}
                  </span>
                </div>
                <h3 className="font-display text-sm font-semibold leading-snug line-clamp-2 mb-1.5">
                  {slide.title}
                </h3>
                <p className={`text-xs leading-relaxed line-clamp-2 ${isCurrent ? 'text-slate-300' : 'text-slate-600'}`}>
                  {slide.subtitle}
                </p>
              </div>

              <div className={`mt-3 pt-2.5 border-t text-[11px] ${isCurrent ? 'border-slate-700 text-slate-300' : 'border-slate-100 text-slate-500'}`}>
                {isCurrent ? ui.currentlyViewing : ui.openSlide}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
