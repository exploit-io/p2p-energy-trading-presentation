/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, FileText, Maximize2, Minimize2 } from 'lucide-react';
import { SLIDES_DATA } from './data/slidesData';
import { SLIDES_DATA_FA } from './data/slidesDataFa';
import {
  TOTAL_SLIDES,
  clampSlideIndex,
  getDeckProgressPercent,
  getSectionForSlide,
} from './utils/presentationLogic';
import { SECTION_LABELS_FA, TOP_NAV_LABELS, UI_STRINGS, useLanguage } from './utils/i18n';
import { SlideCanvas } from './components/SlideCanvas';
import { SlideOverviewGrid } from './components/SlideOverviewGrid';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { DockerDownloadModal } from './components/DockerDownloadModal';
import { PrintDeckView, type PrintMode } from './components/PrintDeckView';

const TOP_NAV_SECTIONS = [
  { id: 'intro', targetIndex: 0 },
  { id: 'architecture', targetIndex: 5 },
  { id: 'stages', targetIndex: 10 },
  { id: 'apol', targetIndex: 14 },
  { id: 'results', targetIndex: 16 },
] as const;

function getPrintMode(): PrintMode | null {
  if (typeof window === 'undefined') return null;
  const mode = new URLSearchParams(window.location.search).get('print');
  if (mode === 'slides' || mode === 'doc') return mode;
  return null;
}

export default function App() {
  const { lang, isRtl, setLang, toggleLang } = useLanguage();
  const printMode = getPrintMode();
  const ui = UI_STRINGS[lang];
  const slides = lang === 'fa' ? SLIDES_DATA_FA : SLIDES_DATA;

  const [slideIndex, setSlideIndex] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const match = window.location.hash.match(/^#slide-(\d+)$/);
      if (match) {
        return clampSlideIndex(Number(match[1]) - 1);
      }
    }
    return 0;
  });
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [isOverviewOpen, setIsOverviewOpen] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showDockerModal, setShowDockerModal] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const currentSlide = slides[clampSlideIndex(slideIndex)];
  const activeSection = getSectionForSlide(slideIndex);
  const activeSectionLabel =
    lang === 'fa' ? (SECTION_LABELS_FA[activeSection.id]?.label ?? activeSection.label) : activeSection.label;
  const progressPct = getDeckProgressPercent(slideIndex);

  useEffect(() => {
    if (typeof window === 'undefined' || printMode) return;
    const targetHash = `#slide-${slideIndex + 1}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [slideIndex, printMode]);

  const goNext = useCallback(() => {
    setSlideDirection('next');
    setSlideIndex((prev) => clampSlideIndex(prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setSlideDirection('prev');
    setSlideIndex((prev) => clampSlideIndex(prev - 1));
  }, []);

  const jumpToSlide = useCallback((idx: number) => {
    setSlideIndex((prev) => {
      const clamped = clampSlideIndex(idx);
      setSlideDirection(clamped >= prev ? 'next' : 'prev');
      return clamped;
    });
    setIsOverviewOpen(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showDockerModal) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowRight' || (e.key === ' ' && !isOverviewOpen)) {
        if (target?.tagName === 'BUTTON' && e.key === ' ') return;
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToSlide(TOTAL_SLIDES - 1);
      } else if (e.key.toLowerCase() === 'g') {
        setIsOverviewOpen((v) => !v);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'l') {
        toggleLang();
      } else if (e.key === 'Escape' && isOverviewOpen) {
        setIsOverviewOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, jumpToSlide, isOverviewOpen, showDockerModal, toggleFullscreen, toggleLang]);

  if (printMode) {
    return <PrintDeckView mode={printMode} />;
  }

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`flex flex-col bg-[#F6F7F9] text-slate-900 ${
        isOverviewOpen ? 'min-h-screen' : 'min-h-dvh md:h-dvh md:overflow-hidden'
      }`}
    >
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shrink-0">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => jumpToSlide(0)}
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-800 transition-colors"
          >
            {ui.brand}
          </button>

          {/* Zone 2: 5 Concise Single-Line Section Links */}
          <nav aria-label="Presentation sections" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {TOP_NAV_SECTIONS.map((sec) => {
              const isActive =
                !isOverviewOpen &&
                (activeSection.id === sec.id ||
                  (sec.id === 'intro' && activeSection.id === 'problem') ||
                  (sec.id === 'architecture' && activeSection.id === 'settlement') ||
                  (sec.id === 'results' && activeSection.id === 'conclusion'));
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => jumpToSlide(sec.targetIndex)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {TOP_NAV_LABELS[lang][sec.id]}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsOverviewOpen((v) => !v)}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {isOverviewOpen ? ui.backToSlide : ui.slideOverview}
            </button>
          </div>
        </div>

        {/* Hairline Reading Progress Bar */}
        <div className="h-[2px] w-full bg-slate-100">
          <div
            className="h-full bg-sky-700 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
            role="progressbar"
            aria-label="Presentation progress"
            aria-valuenow={slideIndex + 1}
            aria-valuemin={1}
            aria-valuemax={TOTAL_SLIDES}
          />
        </div>
      </header>

      {/* Main Content Stage */}
      <main className={`flex-1 flex flex-col ${isOverviewOpen ? '' : 'min-h-0'}`}>
        {isOverviewOpen ? (
          <SlideOverviewGrid
            currentSlideIndex={slideIndex}
            onSelectSlide={jumpToSlide}
            onClose={() => setIsOverviewOpen(false)}
          />
        ) : (
          <>
            <SlideCanvas slide={currentSlide} direction={slideDirection} onNavigateSlide={jumpToSlide} />
            {showNotes && (
              <SpeakerNotesDrawer slide={currentSlide} onClose={() => setShowNotes(false)} />
            )}
          </>
        )}
      </main>

      {/* Clean Presentation Control Footer */}
      {!isOverviewOpen && (
        <footer className="bg-white border-t border-slate-200 shrink-0">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
            {/* Start: Slide Navigation Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                disabled={slideIndex === 0}
                aria-label={lang === 'fa' ? 'اسلاید قبلی' : 'Previous slide'}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap"
              >
                {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>{ui.previous}</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={slideIndex === TOTAL_SLIDES - 1}
                aria-label={lang === 'fa' ? 'اسلاید بعدی' : 'Next slide'}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap"
              >
                <span>{ui.next}</span>
                {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Center: Current Section & Tabular Counter */}
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 min-w-0">
              <span dir="ltr" className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                {String(slideIndex + 1).padStart(2, '0')} / {TOTAL_SLIDES}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[230px]">{activeSectionLabel}</span>
              <span aria-hidden="true" className="hidden xl:inline">·</span>
              <span className="hidden xl:inline text-slate-400 whitespace-nowrap">{ui.keysHint}</span>
            </div>

            {/* End: Language Toggle, Download Files, Speaker Notes & Fullscreen */}
            <div className="flex items-center gap-2 shrink-0">
              <div
                className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
                role="group"
                aria-label={ui.languageToggleAria}
                data-testid="language-switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('fa')}
                  aria-pressed={lang === 'fa'}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    lang === 'fa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  فارسی
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowDockerModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-[0.97] transition-all whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{ui.downloadFiles}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                aria-expanded={showNotes}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  showNotes
                    ? 'bg-sky-50 text-sky-900 border-sky-300'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{ui.speakerNotes}</span>
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? ui.exitFullscreen : ui.enterFullscreen}
                className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </footer>
      )}

      {showDockerModal && <DockerDownloadModal onClose={() => setShowDockerModal(false)} />}
    </div>
  );
}
