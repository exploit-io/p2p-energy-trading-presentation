/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, FileText, Maximize2, Minimize2 } from 'lucide-react';
import { SLIDES_DATA } from './data/slidesData';
import {
  TOTAL_SLIDES,
  clampSlideIndex,
  getDeckProgressPercent,
  getSectionForSlide,
} from './utils/presentationLogic';
import { SlideCanvas } from './components/SlideCanvas';
import { SlideOverviewGrid } from './components/SlideOverviewGrid';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { DockerDownloadModal } from './components/DockerDownloadModal';

const TOP_NAV_SECTIONS = [
  { id: 'intro', label: 'Overview', targetIndex: 0 },
  { id: 'architecture', label: 'Architecture', targetIndex: 5 },
  { id: 'stages', label: '4 Stages', targetIndex: 10 },
  { id: 'apol', label: 'A-PoL', targetIndex: 14 },
  { id: 'results', label: 'Results', targetIndex: 16 },
] as const;

export default function App() {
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

  const currentSlide = SLIDES_DATA[clampSlideIndex(slideIndex)];
  const activeSection = getSectionForSlide(slideIndex);
  const progressPct = getDeckProgressPercent(slideIndex);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash = `#slide-${slideIndex + 1}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [slideIndex]);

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
      } else if (e.key === 'Escape' && isOverviewOpen) {
        setIsOverviewOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, jumpToSlide, isOverviewOpen, showDockerModal, toggleFullscreen]);

  return (
    <div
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
            P2P Energy Deck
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
                  {sec.label}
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
              {isOverviewOpen ? 'Back to Slide' : 'Slide Overview'}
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
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            {/* Left: Slide Navigation Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={slideIndex === 0}
                aria-label="Previous slide"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={slideIndex === TOTAL_SLIDES - 1}
                aria-label="Next slide"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Center: Current Section & Tabular Counter */}
            <div className="hidden sm:flex items-center gap-2.5 text-xs text-slate-500">
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {String(slideIndex + 1).padStart(2, '0')} / {TOTAL_SLIDES}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[280px]">{activeSection.label}</span>
              <span aria-hidden="true" className="hidden lg:inline">·</span>
              <span className="hidden lg:inline text-slate-400">Keys: ← → arrows, G grid, N notes</span>
            </div>

            {/* Right: Docker Download, Speaker Notes & Fullscreen */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDockerModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-[0.97] transition-all whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Files</span>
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
                <span>Speaker Notes</span>
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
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
