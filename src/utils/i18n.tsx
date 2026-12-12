import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'fa';

const STORAGE_KEY = 'p2p_deck_lang';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  isRtl: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'fa' || urlLang === 'en') {
      return urlLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fa' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted sandboxes
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Language = prev === 'en' ? 'fa' : 'en';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, isRtl: lang === 'fa', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export const SECTION_LABELS_FA: Record<string, { label: string; shortLabel: string }> = {
  intro: { label: 'مقدمه و پیشینه پژوهش', shortLabel: 'مقدمه' },
  problem: { label: 'مسئله پژوهش و ایده اصلی', shortLabel: 'مسئله' },
  architecture: { label: 'معماری و مدل بازار', shortLabel: 'معماری' },
  settlement: { label: 'بهینه‌سازی غیرمتمرکز', shortLabel: 'بهینه‌سازی' },
  stages: { label: 'چارچوب چهارمرحله‌ای معاملات', shortLabel: '۴ مرحله' },
  apol: { label: 'اثبات مکان ناشناس (A-PoL)', shortLabel: 'A-PoL' },
  results: { label: 'نتایج آزمایشگاهی و ارزیابی', shortLabel: 'نتایج' },
  conclusion: { label: 'محدودیت‌ها و جمع‌بندی', shortLabel: 'جمع‌بندی' },
};

export const TOP_NAV_LABELS: Record<Language, Record<string, string>> = {
  en: {
    intro: 'Overview',
    architecture: 'Architecture',
    stages: '4 Stages',
    apol: 'A-PoL',
    results: 'Results',
  },
  fa: {
    intro: 'مقدمه',
    architecture: 'معماری',
    stages: '۴ مرحله',
    apol: 'A-PoL',
    results: 'نتایج',
  },
};

export const UI_STRINGS = {
  en: {
    brand: 'P2P Energy Deck',
    slideOverview: 'Slide Overview',
    backToSlide: 'Back to Slide',
    previous: 'Previous',
    next: 'Next',
    keysHint: 'Keys: ← → arrows, G grid, N notes, L lang',
    downloadFiles: 'Download Files',
    speakerNotes: 'Speaker Notes',
    enterFullscreen: 'Enter fullscreen',
    exitFullscreen: 'Exit fullscreen',
    slideLabel: 'Slide',
    paperRefShort: 'Khorasany et al. · IJEPES 2021',
    overviewKicker: 'Deck Directory · 22 Slides · 8 Research Sections',
    overviewTitle: 'Presentation Slide Overview',
    returnToSlide: 'Return to Slide',
    allSlides: 'All Slides (22)',
    currentlyViewing: 'Currently viewing',
    openSlide: 'Open slide',
    presenterPoints: 'Presenter Talking Points',
    keyTakeaways: 'Key Takeaways',
    closeNotes: 'Close speaker notes',
    modalKicker: 'Docker & GitHub Pages Deployment Bundle',
    modalTitle: 'Download & Deploy Presentation Files',
    closeModal: 'Close download modal',
    archiveTitle: 'Complete Project Archive (.zip)',
    archiveDescBefore: 'Includes all 22 bilingual slides (EN/FA),',
    archiveDescMid: 'for GitHub Pages,',
    archiveDescAnd: 'and',
    downloadZip: 'Download Full Project (.zip)',
    buildingZip: 'Building ZIP...',
    downloadZipAgain: 'Download ZIP Again',
    zipDonePrefix: 'ZIP archive generated and download started',
    zipError: 'Could not build ZIP archive in browser. Try downloading individual files below.',
    runLocally: 'Run locally after unzipping (serves at http://localhost:3000)',
    copyCommand: 'Copy Command',
    copied: 'Copied',
    copyFile: 'Copy File',
    downloadPrefix: 'Download',
    languageToggleAria: 'Switch presentation language',
  },
  fa: {
    brand: 'ارائه انرژی همتابه‌همتا',
    slideOverview: 'نمای کلی اسلایدها',
    backToSlide: 'بازگشت به اسلاید',
    previous: 'قبلی',
    next: 'بعدی',
    keysHint: 'کلیدها: ← → اسلایدها، G نمای کلی، N یادداشت، L زبان',
    downloadFiles: 'دانلود فایل‌ها',
    speakerNotes: 'یادداشت ارائه‌دهنده',
    enterFullscreen: 'تمام‌صفحه',
    exitFullscreen: 'خروج از تمام‌صفحه',
    slideLabel: 'اسلاید',
    paperRefShort: 'خراسانی و همکاران · IJEPES 2021',
    overviewKicker: 'فهرست ارائه · ۲۲ اسلاید · ۸ بخش پژوهشی',
    overviewTitle: 'نمای کلی اسلایدهای ارائه',
    returnToSlide: 'بازگشت به اسلاید',
    allSlides: 'همه اسلایدها (۲۲)',
    currentlyViewing: 'در حال نمایش',
    openSlide: 'مشاهده اسلاید',
    presenterPoints: 'نکات گفتاری ارائه‌دهنده',
    keyTakeaways: 'نکات کلیدی',
    closeNotes: 'بستن یادداشت‌ها',
    modalKicker: 'بسته استقرار داکر و GitHub Pages',
    modalTitle: 'دانلود و استقرار فایل‌های ارائه',
    closeModal: 'بستن پنجره دانلود',
    archiveTitle: 'بسته کامل پروژه (.zip)',
    archiveDescBefore: 'شامل هر ۲۲ اسلاید دوزبانه (فارسی/انگلیسی)، فایل',
    archiveDescMid: 'برای GitHub Pages و همچنین فایل‌های',
    archiveDescAnd: 'و',
    downloadZip: 'دانلود کل پروژه (.zip)',
    buildingZip: 'در حال ساخت ZIP...',
    downloadZipAgain: 'دانلود مجدد ZIP',
    zipDonePrefix: 'فایل فشرده ZIP ساخته شد و دانلود آغاز گردید',
    zipError: 'ساخت فایل ZIP در مرورگر ناموفق بود. می‌توانید فایل‌ها را به صورت جداگانه دانلود کنید.',
    runLocally: 'اجرای محلی پس از استخراج فایل فشرده (پورت http://localhost:3000)',
    copyCommand: 'کپی دستور',
    copied: 'کپی شد',
    copyFile: 'کپی فایل',
    downloadPrefix: 'دانلود',
    languageToggleAria: 'تغییر زبان ارائه',
  },
} as const;
