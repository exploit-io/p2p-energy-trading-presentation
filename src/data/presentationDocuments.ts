import { SLIDES_DATA } from './slidesData';
import { SLIDES_DATA_FA } from './slidesDataFa';
import type { Language } from '../utils/i18n';

export interface SummaryMetric {
  label: string;
  value: string;
  detail: string;
}

export interface SummarySection {
  heading: string;
  body: string;
  bullets: string[];
}

export interface ExecutiveSummaryDoc {
  lang: Language;
  kicker: string;
  title: string;
  subtitle: string;
  citationLabel: string;
  citationText: string;
  doi: string;
  overviewParagraph: string;
  metrics: SummaryMetric[];
  sections: SummarySection[];
  benchmarkTableHeaders: [string, string, string, string];
  benchmarkRows: [string, string, string, string][];
}

export interface TranscriptEntry {
  slideNumber: number;
  timeRange: string;
  sectionLabel: string;
  title: string;
  visualCue: string;
  spokenScript: string;
  keyPoints: string[];
}

export interface PresentationTranscriptDoc {
  lang: Language;
  title: string;
  subtitle: string;
  totalDuration: string;
  totalSlides: number;
  entries: TranscriptEntry[];
}

const SLIDE_DURATIONS_SEC = [
  50, 55, 55, 55, 55, 55, 55, 60, 60, 50, 55, 60, 60, 65, 55, 65, 55, 55, 60, 60, 55, 50,
];

function formatTimestamp(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getExecutiveSummary(lang: Language): ExecutiveSummaryDoc {
  if (lang === 'fa') {
    return {
      lang: 'fa',
      kicker: 'خلاصه جامع علمی و مدیریتی ارائه',
      title: 'چارچوب بلاکچین سبک برای معاملات همتابه‌همتای آگاه از مکان انرژی',
      subtitle: 'چکیده ساختاریافته ۲۲ اسلاید، معماری سامانه، پروتکل A-PoL و نتایج کمی بنچمارک',
      citationLabel: 'مرجع اصلی مقاله',
      citationText:
        'Khorasany, M., Dorri, A., Razzaghi, R., & Jurdak, R. (2021). Lightweight blockchain framework for location-aware peer-to-peer energy trading. International Journal of Electrical Power & Energy Systems, 127, 106610.',
      doi: 'https://doi.org/10.1016/j.ijepes.2020.106610',
      overviewParagraph:
        'این پژوهش یک چارچوب غیرمتمرکز، سبک و حافظ حریم خصوصی را برای معاملات مستقیم همتابه‌همتای (P2P) انرژی الکتریکی در شبکه‌های توزیع هوشمند ارائه می‌دهد. به‌جای ذخیره تمامی آگهی‌ها و پیام‌های مذاکره روی بلاکچین یا تکیه بر کارگزاران متمرکز، چارچوب پیشنهادی چهار سازوکار مکمل را ترکیب می‌کند: پایگاه داده آگهی برون‌زنجیره‌ای (AD)، اولویت‌بندی همتایان مبتنی بر اعتبار و نزدیکی الکتریکی، بهینه‌سازی غیرمتمرکز با آزادسازی لاگرانژی، و پروتکل اثبات مکان ناشناس (A-PoL). ارزیابی روی شبکه استاندارد ۳۳ شینه IEEE و سخت‌افزار لبه Raspberry Pi 2 نشان می‌دهد این طراحی همزمان سرعت مذاکره را ۴۱٪ افزایش می‌دهد، ترافیک پیام هر دور را ۷۵٪ کاهش می‌دهد، واردات برق از شبکه سراسری را ۸۱٫۳٪ کم می‌کند و ۱۰۰٪ تورم ناشی از آگهی‌ها را از بلاکچین حذف می‌نماید.',
      metrics: [
        { label: 'کاهش پیام در هر تکرار', value: '−75%', detail: 'از ۲۵۲ پیام به ۶۳ پیام در هر دور' },
        { label: 'تسریع زمان مذاکره', value: '−41%', detail: 'از ۱٫۱۱ ثانیه به ۰٫۶۵ ثانیه' },
        { label: 'کاهش واردات از شبکه', value: '−81.3%', detail: 'از ۱۱۹ به ۲۲٫۳۱ کیلووات‌ساعت' },
        { label: 'تورم آگهی روی بلاکچین', value: '0 KB', detail: 'حذف ۱۶ بلاک (۳۱۴ کیلوبایت) در ۱۰ بازه' },
        { label: 'بهبود رفاه مصرف‌کنندگان', value: '+4,205.77¢', detail: 'از ۴٬۱۴۳٫۰۴− به ۶۲٫۷۳+ سنت' },
        { label: 'تأخیر کل A-PoL (لبه)', value: '2.46 s', detail: 'روی Raspberry Pi 2 در بازه ۱ ساعته' },
      ],
      sections: [
        {
          heading: '۱. زمینه پژوهش و سه گلوگاه بازارهای بلاکچینی موجود',
          body: 'گسترش پنل‌های خورشیدی پشت‌بامی، باتری‌های خانگی و خودروهای برقی مشترکان سنتی را به «پروسومر» تبدیل کرده است. اگرچه معاملات P2P و انرژی تراکنشی (TE) هماهنگی محلی را ممکن می‌کنند، اما راهکارهای بلاکچینی پیشین در سه گلوگاه کلیدی دچار محدودیت هستند:',
          bullets: [
            'سربار شدید ارتباطی در مذاکرات همه‌به‌همه با افزایش تعداد مشارکت‌کنندگان محله.',
            'اتکا به اشخاص ثالث ناظر که تمرکزگرایی را بازمی‌گردانند و داده‌های اقتصادی خانوار را افشا می‌کنند.',
            'تورم سریع فضای بلاکچین به دلیل ثبت دائمی آگهی‌های موقت و پیام‌های میانی مذاکره روی زنجیره.',
          ],
        },
        {
          heading: '۲. معماری دولایه و قیمت‌گذاری آگاه از مکان (GSC)',
          body: 'سامانه به دو لایه همگام تفکیک می‌شود: «لایه فیزیکی» (فیدرها، سیم‌های توزیع و کنتورهای هوشمند) و «لایه اطلاعاتی» (کشف همتا، مذاکره دیجیتال و بلاکچین عمومی). برای همسوسازی انگیزه‌های اقتصادی با فیزیک شبکه، هزینه خدمات شبکه (GSC) بر اساس ضرایب توزیع انتقال توان (PTDF) محاسبه می‌شود تا همتایان نزدیک‌تر کارمزد کمتر و تلفات خط کمتری داشته باشند.',
          bullets: [
            'هدف اقتصادی بازار بیشینه‌سازی مجموع رفاه اجتماعی تولیدکنندگان و مصرف‌کنندگان پس از کسر GSC است.',
            'بهینه‌سازی محلی با آزادسازی لاگرانژی و روش تصویر زیرگرادیان بدون ارسال منحنی‌های هزینه به مرکز انجام می‌شود.',
            'سیگنال قیمتی GSC به‌طور طبیعی معاملات را محلی نگه می‌دارد و نیاز به پخش بار بهینه متمرکز را کاهش می‌دهد.',
          ],
        },
        {
          heading: '۳. چرخه چهارمرحله‌ای معاملات در هر بازه ساعتی',
          body: 'در هر بازه زمانی یک‌ساعته، معاملات از یک خط‌لوله چهارمرحله‌ای سبک عبور می‌کنند تا تنها توافق‌های قطعی وارد بلاکچین شوند:',
          bullets: [
            'مرحله ۱ (آگهی برون‌زنجیره‌ای): انتشار قیمت، ظرفیت و اعتبار در پایگاه داده آگهی (AD)؛ خواندن آزاد و ویرایش صرفاً توسط اپراتور شبکه.',
            'مرحله ۲ (اولویت‌بندی هوشمند): امتیازدهی همتایان بر اساس «اعتبار تحویل» و «نزدیکی الکتریکی» و تقسیم به گروه‌های اولویت متوالی.',
            'مرحله ۳ (مذاکره گزینشی): چانه‌زنی تکراری برون‌زنجیره‌ای فقط با گروه اولویت فعال و ثبت یک تراکنش مذاکره با امضای دوطرفه روی بلاکچین.',
            'مرحله ۴ (تسویه و قرارداد هوشمند DR): پیوند تراکنش پرداخت با تأخیر (LP) به تراکنش تزریق انرژی کنتور (EI) و تعدیل خودکار مبلغ و اعتبار در صورت کسری تحویل.',
          ],
        },
        {
          heading: '۴. اثبات مکان ناشناس (A-PoL) و حفاظت از حریم خصوصی',
          body: 'برای حل تعارض میان نیاز به راستی‌آزمایی موقعیت الکتریکی (جهت جلوگیری از جعل فاصله و فرار از GSC) و حفظ محرمانگی هویت خانوار، پروتکل رمزنگاری A-PoL پیشنهاد شده است:',
          bullets: [
            'مرجع گواهی (CA) هنگام نصب، کلید عمومی کنتور هوشمند را به موقعیت واقعی شین متصل می‌کند.',
            'یک کنتور همتا به‌عنوان تأییدکننده، اصالت را به‌صورت کور از CA استعلام می‌کند بی‌آنکه CA مکان واقعی را افشا کند.',
            'گواهی مکان (CoL) همراه با درخت مرکل از چند کلید عمومی اجازه چرخش کلید و اثبات مکان بدون پیوند به هویت واقعی را می‌دهد.',
          ],
        },
        {
          heading: '۵. محدودیت‌های فعلی و مسیر پژوهش‌های آینده',
          body: 'نویسندگان سه فرض کلیدی سامانه فعلی را به‌عنوان نقشه راه نسل بعدی شبکه‌های هوشمند معرفی می‌کنند:',
          bullets: [
            'فرض مقاوم بودن کنتورهای هوشمند در برابر دستکاری فیزیکی و نرم‌افزاری.',
            'ثابت فرض شدن موقعیت شین مشارکت‌کنندگان که برای خودروهای برقی متحرک نیازمند اثبات مکان پویاست.',
            'مدیریت متمرکز مرجع گواهی (CA) و پایگاه داده آگهی (AD) که در گام بعدی باید کاملاً غیرمتمرکز شوند.',
          ],
        },
      ],
      benchmarkTableHeaders: ['شاخص ارزیابی', 'حالت مبنا / سنتی', 'چارچوب پیشنهادی', 'میزان بهبود'],
      benchmarkRows: [
        ['پیام‌های مذاکره در هر تکرار', '۲۵۲ پیام', '۶۳ پیام', '۷۵٪ کاهش'],
        ['تعداد تکرارهای همگرایی', '۲۰۶ تکرار', '۱۶۳ تکرار', '۲۰٫۹٪ کاهش'],
        ['زمان کل مذاکره', '۱٫۱۱ ثانیه', '۰٫۶۵ ثانیه', '۴۱٪ سریع‌تر'],
        ['واردات برق از شبکه سراسری', '۱۱۹٫۰۰ kWh', '۲۲٫۳۱ kWh', '۸۱٫۳٪ کاهش'],
        ['صادرات برق به شبکه سراسری', '۱۰۵٫۰۰ kWh', '۸٫۴۶ kWh', '۹۱٫۹٪ کاهش'],
        ['رفاه کل مصرف‌کنندگان (۱۸ عامل)', '۴٬۱۴۳٫۰۴− سنت', '۶۲٫۷۳+ سنت', '۴٬۲۰۵٫۷۷+ سنت'],
        ['رفاه کل تولیدکنندگان (۱۴ عامل)', '۳۰۲٫۰۳− سنت', '۲۴۲٫۶۴+ سنت', '۵۴۴٫۶۷+ سنت'],
        ['حجم آگهی روی بلاکچین (۱۰ بازه)', '۱۶ بلاک (۳۱۴ KB)', '۰ بلاک (۰ KB)', '۱۰۰٪ حذف تورم'],
        ['تولید و راستی‌آزمایی A-PoL (RPi 2)', '—', '663.2 ms / 1,795 ms', 'زیر ۰٫۰۷٪ بازه ۱ ساعته'],
      ],
    };
  }

  return {
    lang: 'en',
    kicker: 'Comprehensive Research & Executive Summary',
    title: 'Lightweight Blockchain Framework for Location-Aware Peer-to-Peer Energy Trading',
    subtitle: 'Structured synthesis of all 22 slides, system architecture, A-PoL privacy protocol, and empirical benchmarks',
    citationLabel: 'Primary Academic Source',
    citationText:
      'Khorasany, M., Dorri, A., Razzaghi, R., & Jurdak, R. (2021). Lightweight blockchain framework for location-aware peer-to-peer energy trading. International Journal of Electrical Power & Energy Systems, 127, 106610.',
    doi: 'https://doi.org/10.1016/j.ijepes.2020.106610',
    overviewParagraph:
      'This study introduces a lightweight, decentralized, and privacy-preserving framework for direct peer-to-peer (P2P) electricity trading in modern distribution grids. Rather than pushing noisy advertisements and intermediate negotiation chatter onto the blockchain or relying on centralized brokers, the authors integrate four complementary mechanisms: an off-chain Advertisement Database (AD), reputation-and-proximity partner prioritization, decentralized optimization via Lagrangian relaxation, and an Anonymous Proof of Location (A-PoL) cryptographic protocol. Evaluated on the IEEE 33-bus distribution feeder (MATLAB + Java) and real Raspberry Pi 2 edge nodes, the framework cuts per-iteration communication by 75%, speeds up negotiation by 41%, reduces grid imports by 81.3%, turns participant welfare positive for both buyers and sellers, and eliminates 100% of on-chain advertisement bloat.',
    metrics: [
      { label: 'Messages / Iteration', value: '−75%', detail: 'Reduced from 252 to 63 messages per round' },
      { label: 'Negotiation Time', value: '−41%', detail: 'Cut from 1.11 s down to 0.65 s' },
      { label: 'Grid Import Reduction', value: '−81.3%', detail: 'Dropped from 119 kWh to 22.31 kWh' },
      { label: 'On-Chain Ad Bloat', value: '0 KB', detail: 'Avoids 16 blocks (314 KB) per 10 intervals' },
      { label: 'Consumer Welfare Gain', value: '+4,205.77¢', detail: 'Swings from −4,143.04¢ to +62.73¢' },
      { label: 'A-PoL Edge Latency', value: '2.46 s', detail: 'Total gen + verify on Raspberry Pi 2' },
    ],
    sections: [
      {
        heading: '1. Background & Three Bottlenecks of Existing Blockchain Markets',
        body: 'Distributed Energy Resources (rooftop solar, home batteries, EVs) convert passive customers into active prosumers. While P2P and Transactive Energy (TE) use price signals to balance local supply and demand, earlier blockchain trading architectures face three core scalability barriers:',
        bullets: [
          'Negotiation Overhead: Simultaneous all-to-all bargaining causes message volume to explode as neighborhoods grow.',
          'Trusted Third Parties: Independent market supervisors re-introduce centralization and expose household economic profiles.',
          'Blockchain Storage Bloat: Writing every hourly listing and intermediate counteroffer on-chain rapidly overwhelms validators.',
        ],
      },
      {
        heading: '2. Two-Layer Architecture & Location-Aware Pricing (GSC)',
        body: 'The architecture separates physical electricity delivery (distribution feeders, smart meters, power paths) from the digital information layer (discovery, negotiation, public ledger). To align market economics with grid physics, a Grid Service Charge (GSC) derived from Power Transfer Distribution Factors (PTDFs) prices electrical distance transparently.',
        bullets: [
          'Market objective maximizes combined Social Welfare of producers and consumers net of grid fees.',
          'Decentralized Lagrangian relaxation with sub-gradient projection keeps generation cost curves and utility functions strictly local.',
          'Distance-sensitive GSC incentivizes neighborhood trades, reducing line losses and congestion without centralized optimal power flow.',
        ],
      },
      {
        heading: '3. Four-Stage Hourly Trading Lifecycle',
        body: 'Each 1-hour market interval progresses through four lightweight stages designed so only finalized, auditable commitments touch the public blockchain:',
        bullets: [
          'Stage 1 — Off-Chain Advertisement: Offers and demand are stored in an off-chain Advertisement Database (AD), readable by all peers and editable only by the grid operator.',
          'Stage 2 — Partner Prioritization: Candidates are ranked by historical delivery Reputation and electrical Proximity into Priority Groups; negotiation starts with Group 1 and expands only if unmet demand remains.',
          'Stage 3 — Selective Bilateral Negotiation: Iterative off-chain bargaining incorporating GSC converges before both sides sign a single compact Negotiation Transaction on-chain.',
          'Stage 4 — Delivery Settlement & Dispute Resolution (DR): Links the buyer’s Late Payment (LP) transaction to the seller’s metered Energy Injection (EI) transaction; the DR smart contract automatically adjusts payouts and reputation on delivery shortfalls.',
        ],
      },
      {
        heading: '4. Anonymous Proof of Location (A-PoL)',
        body: 'Distance-based grid fees require verifying a peer’s real bus location without revealing household identity. A-PoL resolves this privacy paradox using a 4-step cryptographic protocol:',
        bullets: [
          'At meter installation, the Certificate Authority (CA) securely maps each smart meter’s public key to its physical grid bus.',
          'A peer smart meter serves as an independent Verifier and checks authenticity blindly with the CA without learning the true location.',
          'A signed Certificate of Location (CoL) paired with a Merkle tree of multiple public keys lets peers rotate pseudonyms while proving verified grid location.',
        ],
      },
      {
        heading: '5. Honest Limitations & Future Research Directions',
        body: 'The authors highlight three remaining assumptions that define concrete next-generation research priorities:',
        bullets: [
          'Hardware Trust: Smart meters are currently assumed tamper-resistant; future architectures should harden against compromised edge devices.',
          'Asset Mobility: Static bus locations suit fixed rooftop PV, whereas mobile EVs require dynamic location proof updates.',
          'Residual Centralization: Both the Certificate Authority (CA) and Advertisement Database (AD) remain centrally operated and should be decentralized in future work.',
        ],
      },
    ],
    benchmarkTableHeaders: ['Evaluation Metric', 'Baseline / Grid-Only', 'Proposed Framework', 'Measured Gain'],
    benchmarkRows: [
      ['Communications per Iteration', '252 messages', '63 messages', '75% reduction'],
      ['Total Convergence Iterations', '206 iterations', '163 iterations', '20.9% fewer rounds'],
      ['Total Negotiation Time', '1.11 seconds', '0.65 seconds', '41% faster'],
      ['Grid Energy Imports', '119.00 kWh', '22.31 kWh', '81.3% reduction'],
      ['Grid Energy Exports', '105.00 kWh', '8.46 kWh', '91.9% reduction'],
      ['Consumer Welfare (18 Agents)', '−4,143.04 cents', '+62.73 cents', '+4,205.77 cents'],
      ['Producer Welfare (14 Agents)', '−302.03 cents', '+242.64 cents', '+544.67 cents'],
      ['On-Chain Ads (10 Intervals)', '16 blocks (314 KB)', '0 blocks (0 KB)', '100% bloat avoided'],
      ['A-PoL Latency (Raspberry Pi 2)', '—', '663.2 ms / 1,795 ms', '< 0.07% of 1h window'],
    ],
  };
}

export function getPresentationTranscript(lang: Language): PresentationTranscriptDoc {
  const slides = lang === 'fa' ? SLIDES_DATA_FA : SLIDES_DATA;
  let elapsed = 0;

  const entries: TranscriptEntry[] = slides.map((slide, idx) => {
    const duration = SLIDE_DURATIONS_SEC[idx] ?? 55;
    const start = formatTimestamp(elapsed);
    elapsed += duration;
    const end = formatTimestamp(elapsed);

    const expandedScript =
      lang === 'fa'
        ? `${slide.speakerNotes} به طور مشخص در این اسلاید بر این نکات تأکید داریم: ${slide.summaryPoints.join('؛ ')}.`
        : `${slide.speakerNotes} Specifically, the key points highlighted here are: ${slide.summaryPoints.join('; ')}.`;

    return {
      slideNumber: slide.number,
      timeRange: `${start} – ${end}`,
      sectionLabel: slide.sectionLabel,
      title: slide.title,
      visualCue: slide.figureCaption,
      spokenScript: expandedScript,
      keyPoints: slide.summaryPoints,
    };
  });

  const totalMins = Math.round(elapsed / 60);

  if (lang === 'fa') {
    return {
      lang: 'fa',
      title: 'متن کامل و پیاده‌سازی سخنرانی ارائه (۲۲ اسلاید)',
      subtitle: 'اسکریپت کامل گفتاری به همراه زمان‌بندی پیشنهادی، ارجاعات تصویری و نکات کلیدی هر اسلاید',
      totalDuration: `حدود ${totalMins} دقیقه`,
      totalSlides: slides.length,
      entries,
    };
  }

  return {
    lang: 'en',
    title: 'Complete Presentation Transcription & Speaker Script (22 Slides)',
    subtitle: 'Full spoken presenter narration with pacing timestamps, figure cues, and slide-by-slide takeaways',
    totalDuration: `~${totalMins} minutes`,
    totalSlides: slides.length,
    entries,
  };
}

export function buildSummaryMarkdown(lang: Language): string {
  const doc = getExecutiveSummary(lang);
  const lines: string[] = [
    `# ${doc.title}`,
    `> ${doc.subtitle}`,
    '',
    `**${doc.citationLabel}:** ${doc.citationText}`,
    `**DOI:** ${doc.doi}`,
    '',
    `## ${lang === 'fa' ? 'چکیده اجرایی' : 'Executive Overview'}`,
    doc.overviewParagraph,
    '',
    `## ${lang === 'fa' ? 'شاخص‌های کلیدی عملکرد' : 'Headline Benchmarks'}`,
    ...doc.metrics.map((m) => `- **${m.label}: ${m.value}** — ${m.detail}`),
    '',
  ];

  for (const sec of doc.sections) {
    lines.push(`## ${sec.heading}`);
    lines.push(sec.body);
    lines.push('');
    for (const b of sec.bullets) {
      lines.push(`- ${b}`);
    }
    lines.push('');
  }

  lines.push(`## ${lang === 'fa' ? 'جدول کامل نتایج آزمایشگاهی (IEEE 33-Bus و Raspberry Pi 2)' : 'Complete Experimental Benchmark Table (IEEE 33-Bus & Raspberry Pi 2)'}`);
  lines.push(`| ${doc.benchmarkTableHeaders.join(' | ')} |`);
  lines.push('| --- | --- | --- | --- |');
  for (const row of doc.benchmarkRows) {
    lines.push(`| ${row.join(' | ')} |`);
  }
  lines.push('');

  return lines.join('\n');
}

export function buildTranscriptionMarkdown(lang: Language): string {
  const doc = getPresentationTranscript(lang);
  const lines: string[] = [
    `# ${doc.title}`,
    `> ${doc.subtitle}`,
    '',
    lang === 'fa'
      ? `**مدت‌زمان تقریبی ارائه:** ${doc.totalDuration} | **تعداد اسلایدها:** ${doc.totalSlides}`
      : `**Estimated Duration:** ${doc.totalDuration} | **Total Slides:** ${doc.totalSlides}`,
    '',
    '---',
    '',
  ];

  for (const entry of doc.entries) {
    const slideHeading =
      lang === 'fa'
        ? `## اسلاید ${String(entry.slideNumber).padStart(2, '0')} — ${entry.title}`
        : `## Slide ${String(entry.slideNumber).padStart(2, '0')} — ${entry.title}`;
    lines.push(slideHeading);
    lines.push(
      lang === 'fa'
        ? `*${entry.sectionLabel} · زمان پیشنهادی: ${entry.timeRange}*`
        : `*${entry.sectionLabel} · Pacing: ${entry.timeRange}*`
    );
    lines.push('');
    lines.push(entry.spokenScript);
    lines.push('');
    lines.push(lang === 'fa' ? `**مرجع تصویری:** ${entry.visualCue}` : `**Visual Cue:** ${entry.visualCue}`);
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}
