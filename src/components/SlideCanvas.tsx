import React, { useEffect, useRef, useState } from 'react';
import type { SlideMeta } from '../data/slidesData';
import {
  BASE_SLIDE_HEIGHT,
  BASE_SLIDE_WIDTH,
  computeSlideFitScale,
} from '../utils/presentationLogic';
import { UI_STRINGS, useLanguage } from '../utils/i18n';
import { IntroProblemSlides } from './slides/IntroProblemSlides';
import { ArchitectureOptimizationSlides } from './slides/ArchitectureOptimizationSlides';
import { FourStagesSlides } from './slides/FourStagesSlides';
import { ApolResultsConclusionSlides } from './slides/ApolResultsConclusionSlides';

interface SlideCanvasProps {
  slide: SlideMeta;
  direction?: 'next' | 'prev';
  onNavigateSlide?: (slideIndex: number) => void;
}

function renderSlideBody(slideNumber: number, onNavigateSlide?: (slideIndex: number) => void) {
  if (slideNumber <= 5) {
    return <IntroProblemSlides slideNumber={slideNumber} />;
  }
  if (slideNumber <= 10) {
    return <ArchitectureOptimizationSlides slideNumber={slideNumber} />;
  }
  if (slideNumber <= 14) {
    return <FourStagesSlides slideNumber={slideNumber} />;
  }
  return <ApolResultsConclusionSlides slideNumber={slideNumber} onNavigateSlide={onNavigateSlide} />;
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({
  slide,
  direction = 'next',
  onNavigateSlide,
}) => {
  const { lang, isRtl } = useLanguage();
  const ui = UI_STRINGS[lang];
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageBounds, setStageBounds] = useState<{ width: number; height: number }>(() => {
    if (typeof window === 'undefined') {
      return { width: BASE_SLIDE_WIDTH, height: BASE_SLIDE_HEIGHT };
    }
    return {
      width: Math.max(320, window.innerWidth - 32),
      height: Math.max(320, window.innerHeight - 128),
    };
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateBounds = () => {
      const rect = el.getBoundingClientRect();
      // Subtract subtle framing gutters (24px horizontal, 16px vertical)
      const availW = Math.max(0, rect.width - 24);
      const availH = Math.max(0, rect.height - 16);
      setStageBounds((prev) =>
        Math.abs(prev.width - availW) < 1 && Math.abs(prev.height - availH) < 1
          ? prev
          : { width: availW, height: availH }
      );
    };

    updateBounds();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateBounds);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, []);

  // Use true scaled 16:9 stage on tablet/desktop landscape viewports (>= 720px wide);
  // keep fluid vertical layout on narrow portrait mobile screens for comfortable reading.
  const useScaled16x9 = stageBounds.width >= 720 && stageBounds.height >= 340;
  const scale = useScaled16x9
    ? computeSlideFitScale(stageBounds.width, stageBounds.height, BASE_SLIDE_WIDTH, BASE_SLIDE_HEIGHT)
    : 1;

  const scaledWidth = Math.round(BASE_SLIDE_WIDTH * scale);
  const scaledHeight = Math.round(BASE_SLIDE_HEIGHT * scale);
  const enterAnimClass = direction === 'prev' ? 'animate-slide-prev' : 'animate-slide-next';
  const slideCounterText = `${ui.slideLabel} ${String(slide.number).padStart(2, '0')} / 22`;

  if (!useScaled16x9) {
    return (
      <div
        ref={stageRef}
        className="w-full flex-1 flex flex-col justify-center px-3 py-3"
      >
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="w-full bg-white border border-slate-200/90 rounded-2xl shadow-[0_12px_40px_-20px_rgba(15,23,42,0.14)] overflow-hidden flex flex-col"
          data-testid="active-slide-frame"
          data-slide-number={slide.number}
          data-layout-mode="mobile-fluid"
        >
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-500">
            <span className="truncate font-medium text-slate-600">{slide.sectionLabel}</span>
            <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-slate-400">
              {slideCounterText}
            </span>
          </div>
          <div className="flex-1 px-4 py-5 flex flex-col">
            <div key={`${lang}-${slide.number}`} className={`flex-1 flex flex-col ${enterAnimClass}`}>
              {renderSlideBody(slide.number, onNavigateSlide)}
            </div>
          </div>
          <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/60 text-xs text-slate-500">
            <p className={isRtl ? '' : 'italic'}>{slide.figureCaption}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      dir="ltr"
      className="w-full flex-1 min-h-0 flex items-center justify-center overflow-hidden px-3 py-2"
    >
      {/* Keep geometric scale wrapper LTR so transformOrigin: 'top left' stays centered identically in RTL */}
      <div
        style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
        className="relative shrink-0"
      >
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{
            width: `${BASE_SLIDE_WIDTH}px`,
            height: `${BASE_SLIDE_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_14px_42px_-20px_rgba(15,23,42,0.16)] overflow-hidden flex flex-col"
          data-testid="active-slide-frame"
          data-slide-number={slide.number}
          data-layout-mode="scaled-16-9"
        >
          {/* Fixed 40px Slide Header Rail */}
          <div className="h-10 shrink-0 px-8 border-b border-slate-100 flex items-center justify-between gap-4 text-xs text-slate-500">
            <span className="truncate font-medium text-slate-600">{slide.sectionLabel}</span>
            <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-slate-400">
              {slideCounterText}
            </span>
          </div>

          {/* Fixed 644px 16:9 Slide Body */}
          <div
            data-testid="slide-inner-body"
            className="flex-1 min-h-0 px-8 py-5 flex flex-col overflow-hidden"
          >
            <div key={`${lang}-${slide.number}`} className={`flex-1 min-h-0 flex flex-col ${enterAnimClass}`}>
              {renderSlideBody(slide.number, onNavigateSlide)}
            </div>
          </div>

          {/* Fixed 36px Editorial Figure Caption Footer */}
          <div className="h-9 shrink-0 px-8 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-4 text-xs text-slate-500">
            <p className={`truncate ${isRtl ? '' : 'italic'}`}>{slide.figureCaption}</p>
            <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap shrink-0">
              {ui.paperRefShort}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
