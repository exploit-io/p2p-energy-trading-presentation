import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Download,
  FileCode2,
  FileText,
  Loader2,
  Package,
  Presentation,
  X,
} from 'lucide-react';
import dockerfileRaw from '../../Dockerfile?raw';
import dockerComposeRaw from '../../docker-compose.yml?raw';
import nginxConfRaw from '../../nginx.conf?raw';
import dockerignoreRaw from '../../.dockerignore?raw';
import readmeRaw from '../../README.md?raw';
import deployPagesWorkflowRaw from '../../.github/workflows/deploy-pages.yml?raw';
import projectBundleRaw from '../utils/projectBundle.ts?raw';
import { buildProjectZipBlob, fetchVerifiedPdfBlob } from '../utils/projectBundle';
import {
  buildSummaryMarkdown,
  buildTranscriptionMarkdown,
  getExecutiveSummary,
  getPresentationTranscript,
} from '../data/presentationDocuments';
import { UI_STRINGS, useLanguage, type Language } from '../utils/i18n';

interface DockerDownloadModalProps {
  onClose: () => void;
}

interface DockerFileEntry {
  id: string;
  filename: string;
  descriptionEn: string;
  descriptionFa: string;
  content: string;
}

interface PdfExportItem {
  id: string;
  filename: string;
  href: string;
  langBadge: string;
  kind: 'slides' | 'doc';
  titleEn: string;
  titleFa: string;
  descEn: string;
  descFa: string;
}

const PDF_EXPORTS: PdfExportItem[] = [
  {
    id: 'slides-en',
    filename: 'P2P-Energy-Trading-Slides-EN.pdf',
    href: './exports/P2P-Energy-Trading-Slides-EN.pdf',
    langBadge: 'EN · 16:9',
    kind: 'slides',
    titleEn: 'Slide Deck PDF (English)',
    titleFa: 'فایل PDF اسلایدها (انگلیسی)',
    descEn: 'All 22 widescreen slides with diagrams & charts',
    descFa: 'هر ۲۲ اسلاید ۱۶:۹ انگلیسی با نمودارها و جداول',
  },
  {
    id: 'slides-fa',
    filename: 'P2P-Energy-Trading-Slides-FA.pdf',
    href: './exports/P2P-Energy-Trading-Slides-FA.pdf',
    langBadge: 'فارسی · 16:9',
    kind: 'slides',
    titleEn: 'Slide Deck PDF (Persian RTL)',
    titleFa: 'فایل PDF اسلایدها (فارسی)',
    descEn: 'All 22 Persian RTL slides with Vazirmatn typography',
    descFa: 'هر ۲۲ اسلاید ۱۶:۹ فارسی راست‌به‌چپ با فونت وزیرمتن',
  },
  {
    id: 'doc-en',
    filename: 'P2P-Energy-Summary-Transcript-EN.pdf',
    href: './exports/P2P-Energy-Summary-Transcript-EN.pdf',
    langBadge: 'EN · A4',
    kind: 'doc',
    titleEn: 'Summary & Transcript PDF (English)',
    titleFa: 'فایل PDF خلاصه و متن سخنرانی (انگلیسی)',
    descEn: 'Executive summary, benchmark table & 22-slide script',
    descFa: 'خلاصه مدیریتی، جدول نتایج و متن کامل ۲۲ اسلاید',
  },
  {
    id: 'doc-fa',
    filename: 'P2P-Energy-Summary-Transcript-FA.pdf',
    href: './exports/P2P-Energy-Summary-Transcript-FA.pdf',
    langBadge: 'فارسی · A4',
    kind: 'doc',
    titleEn: 'Summary & Transcript PDF (Persian)',
    titleFa: 'فایل PDF خلاصه و متن سخنرانی (فارسی)',
    descEn: 'Complete Persian summary, metrics & full narration script',
    descFa: 'خلاصه علمی کامل، جدول نتایج و پیاده‌سازی سخنرانی فارسی',
  },
];

const DOCKER_FILES: DockerFileEntry[] = [
  {
    id: 'dockerfile',
    filename: 'Dockerfile',
    descriptionEn: 'Multi-stage Node 22 build + lightweight Nginx 1.27 Alpine production image',
    descriptionFa: 'ساخت چندمرحله‌ای Node 22 به همراه تصویر سبک تولیدی Nginx 1.27 Alpine',
    content: dockerfileRaw,
  },
  {
    id: 'compose',
    filename: 'docker-compose.yml',
    descriptionEn: 'One-command container build & port 3000 mapping',
    descriptionFa: 'ساخت و اجرای تک‌دستوری کانتینر با اتصال پورت 3000',
    content: dockerComposeRaw,
  },
  {
    id: 'nginx',
    filename: 'nginx.conf',
    descriptionEn: 'SPA fallback routing, gzip compression, and immutable asset caching',
    descriptionFa: 'مسیریابی SPA، فشرده‌سازی gzip و کش دارایی‌های ایستا',
    content: nginxConfRaw,
  },
  {
    id: 'dockerignore',
    filename: '.dockerignore',
    descriptionEn: 'Excludes node_modules, dist, logs, and temporary files from build context',
    descriptionFa: 'حذف پوشه‌های اضافی مانند node_modules و dist از محیط ساخت داکر',
    content: dockerignoreRaw,
  },
  {
    id: 'gh-pages',
    filename: 'deploy-pages.yml',
    descriptionEn: 'GitHub Actions workflow (.github/workflows/deploy-pages.yml) to auto-deploy slides to GitHub Pages',
    descriptionFa: 'گردش‌کار GitHub Actions (.github/workflows/deploy-pages.yml) برای استقرار خودکار روی GitHub Pages',
    content: deployPagesWorkflowRaw,
  },
  {
    id: 'readme',
    filename: 'README.md',
    descriptionEn: 'Quick-start guide for GitHub Pages Actions, Docker Compose, plain Docker, and local dev',
    descriptionFa: 'راهنمای سریع استقرار در GitHub Pages، Docker Compose، داکر و اجرای محلی',
    content: readmeRaw,
  },
];

function triggerBlobDownload(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function triggerTextDownload(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  triggerBlobDownload(filename, blob);
}

export const DockerDownloadModal: React.FC<DockerDownloadModalProps> = ({ onClose }) => {
  const { lang, isRtl } = useLanguage();
  const ui = UI_STRINGS[lang];
  const fa = lang === 'fa';

  const [activeTab, setActiveTab] = useState<'exports' | 'docker'>('exports');
  const [docType, setDocType] = useState<'summary' | 'transcript'>('summary');
  const [docLang, setDocLang] = useState<Language>(lang);
  const [selectedId, setSelectedId] = useState<string>('dockerfile');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pdfStatus, setPdfStatus] = useState<Record<string, 'idle' | 'loading' | 'done' | 'error'>>({});
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [zipStatus, setZipStatus] = useState<'idle' | 'building' | 'done' | 'error'>('idle');
  const [zipSummary, setZipSummary] = useState<string>('');

  const selectedFile = DOCKER_FILES.find((f) => f.id === selectedId) ?? DOCKER_FILES[0];
  const summaryDoc = getExecutiveSummary(docLang);
  const transcriptDoc = getPresentationTranscript(docLang);
  const activeMarkdown =
    docType === 'summary' ? buildSummaryMarkdown(docLang) : buildTranscriptionMarkdown(docLang);
  const activeMdFilename =
    docType === 'summary'
      ? `Presentation-Summary-${docLang.toUpperCase()}.md`
      : `Presentation-Transcription-${docLang.toUpperCase()}.md`;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard API may be restricted in some iframe contexts
    }
  };

  const handleDownloadPdf = async (item: PdfExportItem) => {
    try {
      setPdfError(null);
      setPdfStatus((prev) => ({ ...prev, [item.id]: 'loading' }));
      const { blob } = await fetchVerifiedPdfBlob(item.href);
      triggerBlobDownload(item.filename, blob);
      setPdfStatus((prev) => ({ ...prev, [item.id]: 'done' }));
    } catch {
      setPdfStatus((prev) => ({ ...prev, [item.id]: 'error' }));
      setPdfError(
        fa
          ? `خطا در دریافت فایل معتبر ${item.filename}. لطفاً مجدداً تلاش کنید یا از نسخه Markdown زیر استفاده نمایید.`
          : `Could not verify ${item.filename} as a valid PDF. Please retry or use the Markdown download below.`
      );
    }
  };

  const handleDownloadFullZip = async () => {
    try {
      setZipStatus('building');
      const { blob, fileCount, byteSize } = await buildProjectZipBlob({
        'src/utils/projectBundle.ts': projectBundleRaw,
      });
      triggerBlobDownload('p2p-energy-deck-docker.zip', blob);
      const kb = Math.max(1, Math.round(byteSize / 1024));
      setZipSummary(`${fileCount} ${fa ? 'فایل' : 'files'} · ${kb} KB`);
      setZipStatus('done');
    } catch {
      setZipStatus('error');
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="docker-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-0.5">
              {fa ? 'خروجی PDF، خلاصه، متن سخنرانی و بسته داکر' : 'PDF Exports, Summary, Transcript & Deployment'}
            </p>
            <h2 id="docker-modal-title" className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
              {ui.modalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeModal}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Top Tab Bar */}
        <div className="px-6 pt-3 pb-0 border-b border-slate-200 bg-slate-50/70 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('exports')}
            data-testid="tab-pdf-exports"
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'exports'
                ? 'border-slate-900 text-slate-900 bg-white rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{fa ? 'PDF، خلاصه و متن سخنرانی (فارسی / EN)' : 'PDF, Summary & Transcript (EN / فارسی)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('docker')}
            data-testid="tab-docker-bundle"
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'docker'
                ? 'border-slate-900 text-slate-900 bg-white rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>{fa ? 'بسته داکر و GitHub Pages (.zip)' : 'Docker & GitHub Pages (.zip)'}</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'exports' ? (
            <>
              {/* Section 1: Direct PDF Downloads */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {fa ? 'دانلود مستقیم فایل‌های PDF آماده (انگلیسی و فارسی)' : 'Ready-to-Share PDF Downloads (English & Persian)'}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500">
                    {fa ? '۴ فایل PDF برداری با کیفیت چاپ' : '4 Vector Print-Quality PDFs'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PDF_EXPORTS.map((item) => {
                    const status = pdfStatus[item.id] ?? 'idle';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={status === 'loading'}
                        onClick={() => handleDownloadPdf(item)}
                        data-testid={`download-pdf-${item.id}`}
                        data-pdf-href={item.href}
                        data-pdf-status={status}
                        className="group text-start p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-sky-300 disabled:opacity-70 transition-all flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`p-2 rounded-lg shrink-0 ${
                              item.kind === 'slides'
                                ? 'bg-slate-900 text-white'
                                : 'bg-sky-700 text-white'
                            }`}
                          >
                            {item.kind === 'slides' ? (
                              <Presentation className="w-4 h-4" />
                            ) : (
                              <BookOpen className="w-4 h-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-semibold text-slate-900 group-hover:text-sky-900">
                                {fa ? item.titleFa : item.titleEn}
                              </span>
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                                {item.langBadge}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                              {fa ? item.descFa : item.descEn}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors shrink-0 ${
                            status === 'done'
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-800 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900'
                          }`}
                        >
                          {status === 'loading' ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : status === 'done' ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>{status === 'done' ? (fa ? 'آماده' : 'Saved') : 'PDF'}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {pdfError && (
                  <p data-testid="pdf-download-error" className="text-xs font-medium text-rose-700 mt-2">
                    {pdfError}
                  </p>
                )}
              </div>

              {/* Section 2: Interactive Summary & Full 22-Slide Transcription Reader */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Summary vs Transcript toggle */}
                    <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-lg text-xs">
                      <button
                        type="button"
                        onClick={() => setDocType('summary')}
                        data-testid="doc-type-summary"
                        className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                          docType === 'summary' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {fa ? 'خلاصه علمی' : 'Executive Summary'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDocType('transcript')}
                        data-testid="doc-type-transcript"
                        className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                          docType === 'transcript' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {fa ? 'متن کامل سخنرانی (۲۲ اسلاید)' : 'Full Transcription (22 Slides)'}
                      </button>
                    </div>

                    {/* EN vs FA document language switcher */}
                    <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-lg text-xs">
                      <button
                        type="button"
                        onClick={() => setDocLang('en')}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          docLang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setDocLang('fa')}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          docLang === 'fa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        فارسی
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(`doc-${docType}-${docLang}`, activeMarkdown)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                    >
                      {copiedKey === `doc-${docType}-${docLang}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedKey === `doc-${docType}-${docLang}`
                          ? ui.copied
                          : fa
                          ? 'کپی متن'
                          : 'Copy Text'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerTextDownload(activeMdFilename, activeMarkdown, 'text/markdown;charset=utf-8')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{fa ? 'دانلود Markdown' : 'Download .md'}</span>
                    </button>
                  </div>
                </div>

                {/* Readable Document Preview */}
                <div
                  dir={docLang === 'fa' ? 'rtl' : 'ltr'}
                  data-testid="document-preview-pane"
                  className="p-5 bg-white max-h-[300px] overflow-y-auto space-y-4 text-slate-800"
                  style={{
                    fontFamily:
                      docLang === 'fa'
                        ? '"Vazirmatn", "Plus Jakarta Sans", sans-serif'
                        : '"Plus Jakarta Sans", sans-serif',
                  }}
                >
                  {docType === 'summary' ? (
                    <>
                      <div>
                        <p className="text-[11px] font-semibold text-sky-700">{summaryDoc.kicker}</p>
                        <h4 className="text-base font-bold text-slate-900 mt-0.5">{summaryDoc.title}</h4>
                        <p className="text-xs text-slate-700 leading-relaxed mt-2">
                          {summaryDoc.overviewParagraph}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {summaryDoc.metrics.map((m) => (
                          <div key={m.label} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                            <p className="text-[11px] text-slate-500">{m.label}</p>
                            <p dir="ltr" className="font-mono text-sm font-bold text-sky-800 text-start">
                              {m.value}
                            </p>
                            <p className="text-[10px] text-slate-600 mt-0.5">{m.detail}</p>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {summaryDoc.sections.map((sec) => (
                          <div key={sec.heading} className="border-t border-slate-100 pt-2.5">
                            <h5 className="text-xs font-bold text-slate-900 mb-1">{sec.heading}</h5>
                            <p className="text-xs text-slate-700 leading-relaxed mb-1.5">{sec.body}</p>
                            <ul className="list-disc ps-5 space-y-0.5 text-xs text-slate-600">
                              {sec.bullets.map((b) => (
                                <li key={b}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h4 className="text-sm font-bold text-slate-900">{transcriptDoc.title}</h4>
                        <span className="text-xs font-semibold text-sky-700">{transcriptDoc.totalDuration}</span>
                      </div>
                      {transcriptDoc.entries.map((entry) => (
                        <div key={entry.slideNumber} className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 mb-1">
                            <span className="font-semibold text-sky-700">
                              {docLang === 'fa'
                                ? `اسلاید ${String(entry.slideNumber).padStart(2, '0')} · ${entry.title}`
                                : `Slide ${String(entry.slideNumber).padStart(2, '0')} · ${entry.title}`}
                            </span>
                            <span dir="ltr" className="font-mono shrink-0">
                              {entry.timeRange}
                            </span>
                          </div>
                          <p className="text-xs text-slate-800 leading-relaxed">{entry.spokenScript}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Primary Full-Archive Download Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-slate-900 text-white rounded-lg shrink-0">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                      {ui.archiveTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      {ui.archiveDescBefore} <span dir="ltr" className="font-mono">.github/workflows/deploy-pages.yml</span> {ui.archiveDescMid}{' '}
                      <span dir="ltr" className="font-mono">Dockerfile</span>، <span dir="ltr" className="font-mono">docker-compose.yml</span> {ui.archiveDescAnd}{' '}
                      <span dir="ltr" className="font-mono">nginx.conf</span>.
                    </p>
                    {zipStatus === 'done' && (
                      <p data-testid="zip-download-status" className="text-xs font-medium text-emerald-700 mt-1.5">
                        {ui.zipDonePrefix} ({zipSummary}).
                      </p>
                    )}
                    {zipStatus === 'error' && (
                      <p data-testid="zip-download-status" className="text-xs font-medium text-rose-700 mt-1.5">
                        {ui.zipError}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadFullZip}
                  disabled={zipStatus === 'building'}
                  data-testid="download-zip-button"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {zipStatus === 'building'
                      ? ui.buildingZip
                      : zipStatus === 'done'
                      ? ui.downloadZipAgain
                      : ui.downloadZip}
                  </span>
                </button>
              </div>

              {/* Quick-Start Run Command */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 mb-1">{ui.runLocally}</p>
                  <code dir="ltr" className="font-mono text-xs sm:text-sm text-slate-900 block truncate text-left">
                    cd p2p-energy-deck &amp;&amp; docker compose up --build -d
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('cmd', 'cd p2p-energy-deck && docker compose up --build -d')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  {copiedKey === 'cmd' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'cmd' ? ui.copied : ui.copyCommand}</span>
                </button>
              </div>

              {/* Individual Docker File Inspector & Downloader */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div dir="ltr" className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="Docker configuration files">
                    {DOCKER_FILES.map((file) => (
                      <button
                        key={file.id}
                        type="button"
                        role="tab"
                        aria-selected={file.id === selectedFile.id}
                        onClick={() => setSelectedId(file.id)}
                        className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                          file.id === selectedFile.id
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {file.filename}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(selectedFile.id, selectedFile.content)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      {copiedKey === selectedFile.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedKey === selectedFile.id ? ui.copied : ui.copyFile}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerTextDownload(selectedFile.filename, selectedFile.content)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
                    >
                      <FileCode2 className="w-3.5 h-3.5" />
                      <span>{ui.downloadPrefix} {selectedFile.filename}</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-500 mb-2">
                  {fa ? selectedFile.descriptionFa : selectedFile.descriptionEn}
                </p>
                <pre
                  dir="ltr"
                  data-testid="docker-file-preview"
                  className="bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed p-4 rounded-xl overflow-x-auto max-h-60 text-left"
                >
                  <code>{selectedFile.content}</code>
                </pre>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
