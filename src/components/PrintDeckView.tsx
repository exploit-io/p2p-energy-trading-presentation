import React from 'react';
import { SLIDES_DATA } from '../data/slidesData';
import { SLIDES_DATA_FA } from '../data/slidesDataFa';
import { getExecutiveSummary, getPresentationTranscript } from '../data/presentationDocuments';
import { BASE_SLIDE_HEIGHT, BASE_SLIDE_WIDTH } from '../utils/presentationLogic';
import { UI_STRINGS, useLanguage } from '../utils/i18n';
import { IntroProblemSlides } from './slides/IntroProblemSlides';
import { ArchitectureOptimizationSlides } from './slides/ArchitectureOptimizationSlides';
import { FourStagesSlides } from './slides/FourStagesSlides';
import { ApolResultsConclusionSlides } from './slides/ApolResultsConclusionSlides';

export type PrintMode = 'slides' | 'doc';

interface PrintDeckViewProps {
  mode: PrintMode;
}

function renderSlideBody(slideNumber: number) {
  if (slideNumber <= 5) {
    return <IntroProblemSlides slideNumber={slideNumber} />;
  }
  if (slideNumber <= 10) {
    return <ArchitectureOptimizationSlides slideNumber={slideNumber} />;
  }
  if (slideNumber <= 14) {
    return <FourStagesSlides slideNumber={slideNumber} />;
  }
  return <ApolResultsConclusionSlides slideNumber={slideNumber} />;
}

export const PrintDeckView: React.FC<PrintDeckViewProps> = ({ mode }) => {
  const { lang, isRtl } = useLanguage();
  const ui = UI_STRINGS[lang];

  if (mode === 'slides') {
    const slides = lang === 'fa' ? SLIDES_DATA_FA : SLIDES_DATA;
    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="print-slides-root bg-white text-slate-900"
        data-testid="print-slides-view"
      >
        <style>{`
          @page {
            size: ${BASE_SLIDE_WIDTH}px ${BASE_SLIDE_HEIGHT}px;
            margin: 0;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print-slides-root *,
          .print-slides-root *::before,
          .print-slides-root *::after {
            animation: none !important;
            transition: none !important;
          }
          .print-slide-page {
            width: ${BASE_SLIDE_WIDTH}px;
            height: ${BASE_SLIDE_HEIGHT}px;
            overflow: hidden;
            page-break-after: always;
            break-after: page;
            page-break-inside: avoid;
            break-inside: avoid;
          }
          .print-slide-page:last-child {
            page-break-after: auto;
            break-after: auto;
          }
        `}</style>

        {slides.map((slide) => {
          const slideCounterText = `${ui.slideLabel} ${String(slide.number).padStart(2, '0')} / 22`;
          return (
            <section
              key={`${lang}-print-slide-${slide.number}`}
              dir={isRtl ? 'rtl' : 'ltr'}
              className="print-slide-page bg-white flex flex-col"
            >
              {/* Fixed 40px Slide Header Rail */}
              <div className="h-10 shrink-0 px-8 border-b border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-500">
                <span className="truncate font-medium text-slate-700">{slide.sectionLabel}</span>
                <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-slate-500">
                  {slideCounterText}
                </span>
              </div>

              {/* Fixed 644px 16:9 Slide Body */}
              <div className="flex-1 min-h-0 px-8 py-5 flex flex-col overflow-hidden">
                <div className="flex-1 min-h-0 flex flex-col">{renderSlideBody(slide.number)}</div>
              </div>

              {/* Fixed 36px Editorial Figure Caption Footer */}
              <div className="h-9 shrink-0 px-8 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-4 text-xs text-slate-500">
                <p className={`truncate ${isRtl ? '' : 'italic'}`}>{slide.figureCaption}</p>
                <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                  {ui.paperRefShort}
                </span>
              </div>
            </section>
          );
        })}
      </div>
    );
  }

  // mode === 'doc': Publication-grade A4 Executive Summary + Full 22-Slide Transcription PDF
  const summary = getExecutiveSummary(lang);
  const transcript = getPresentationTranscript(lang);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="print-doc-root bg-white text-slate-900 max-w-[780px] mx-auto px-6 py-6"
      data-testid="print-doc-view"
    >
      <style>{`
        @page {
          size: A4 portrait;
          margin: 14mm 15mm;
        }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .doc-avoid-break {
          break-inside: avoid;
          page-break-inside: avoid;
        }
        .doc-page-break {
          break-before: page;
          page-break-before: always;
        }
      `}</style>

      {/* PART 1: EXECUTIVE SUMMARY */}
      <header className="border-b-2 border-slate-900 pb-4 mb-5">
        <p className="text-[11px] font-semibold text-sky-700 uppercase tracking-wider mb-1">
          {summary.kicker}
        </p>
        <h1 className="font-display text-2xl font-bold text-slate-900 leading-snug mb-1.5">
          {summary.title}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">{summary.subtitle}</p>
        <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
          <p className="font-semibold text-slate-900 mb-0.5">{summary.citationLabel}</p>
          <p dir="ltr" className="text-left leading-relaxed">
            {summary.citationText}
          </p>
          <p dir="ltr" className="text-left font-mono text-[11px] text-sky-700 mt-0.5">
            {summary.doi}
          </p>
        </div>
      </header>

      <section className="mb-5">
        <h2 className="font-display text-base font-bold text-slate-900 mb-2">
          {lang === 'fa' ? 'چکیده اجرایی' : 'Executive Overview'}
        </h2>
        <p className="text-[13px] text-slate-700 leading-relaxed">{summary.overviewParagraph}</p>
      </section>

      {/* Headline Metrics Grid */}
      <section className="mb-6 doc-avoid-break">
        <h2 className="font-display text-base font-bold text-slate-900 mb-2.5">
          {lang === 'fa' ? 'شاخص‌های کلیدی عملکرد' : 'Headline Empirical Benchmarks'}
        </h2>
        <div className="grid grid-cols-3 gap-2.5">
          {summary.metrics.map((m) => (
            <div key={m.label} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-[11px] font-medium text-slate-500">{m.label}</p>
              <p dir="ltr" className="font-mono text-lg font-bold text-sky-800 text-start mt-0.5">
                {m.value}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Five Research Digest Sections */}
      <div className="space-y-4 mb-6">
        {summary.sections.map((sec) => (
          <section key={sec.heading} className="doc-avoid-break border border-slate-200 rounded-lg p-3.5">
            <h3 className="font-display text-sm font-bold text-slate-900 mb-1.5">{sec.heading}</h3>
            <p className="text-xs text-slate-700 leading-relaxed mb-2">{sec.body}</p>
            <ul className="space-y-1 text-xs text-slate-700 list-disc ps-5">
              {sec.bullets.map((b) => (
                <li key={b} className="leading-relaxed">
                  {b}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Benchmark Table */}
      <section className="mb-6 doc-avoid-break">
        <h2 className="font-display text-base font-bold text-slate-900 mb-2.5">
          {lang === 'fa'
            ? 'جدول کامل نتایج آزمایشگاهی (IEEE 33-Bus و Raspberry Pi 2)'
            : 'Complete Experimental Benchmark Table (IEEE 33-Bus & Raspberry Pi 2)'}
        </h2>
        <table className="w-full border-collapse text-xs border border-slate-200">
          <thead>
            <tr className="bg-slate-900 text-white">
              {summary.benchmarkTableHeaders.map((h) => (
                <th key={h} className="px-3 py-2 text-start font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {summary.benchmarkRows.map((row, idx) => (
              <tr key={row[0]} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="px-3 py-2 border-t border-slate-200 font-medium text-slate-900">{row[0]}</td>
                <td className="px-3 py-2 border-t border-slate-200 text-slate-600">{row[1]}</td>
                <td className="px-3 py-2 border-t border-slate-200 font-semibold text-slate-900">{row[2]}</td>
                <td className="px-3 py-2 border-t border-slate-200 font-semibold text-emerald-700">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* PART 2: COMPLETE 22-SLIDE PRESENTATION TRANSCRIPTION */}
      <section className="doc-page-break">
        <header className="border-b-2 border-slate-900 pb-3 mb-5">
          <p className="text-[11px] font-semibold text-sky-700 uppercase tracking-wider mb-1">
            {lang === 'fa'
              ? `بخش دوم · پیاده‌سازی کامل گفتاری · ${transcript.totalDuration}`
              : `Part 2 · Full Presenter Script · ${transcript.totalDuration}`}
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">{transcript.title}</h2>
          <p className="text-xs text-slate-600 mt-1">{transcript.subtitle}</p>
        </header>

        <div className="space-y-3.5">
          {transcript.entries.map((entry) => (
            <article
              key={entry.slideNumber}
              className="doc-avoid-break border border-slate-200 rounded-lg p-3.5 bg-white"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-[11px] font-semibold text-sky-700">
                  {lang === 'fa'
                    ? `اسلاید ${String(entry.slideNumber).padStart(2, '0')} · ${entry.sectionLabel}`
                    : `Slide ${String(entry.slideNumber).padStart(2, '0')} · ${entry.sectionLabel}`}
                </span>
                <span dir="ltr" className="font-mono text-[11px] text-slate-500 shrink-0">
                  {entry.timeRange}
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-slate-900 mb-1.5">{entry.title}</h3>
              <p className="text-xs text-slate-800 leading-relaxed mb-2">{entry.spokenScript}</p>
              <p className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded px-2.5 py-1.5">
                <span className="font-semibold text-slate-700">
                  {lang === 'fa' ? 'مرجع تصویری: ' : 'Visual Cue: '}
                </span>
                {entry.visualCue}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
