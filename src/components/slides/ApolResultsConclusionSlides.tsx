import React, { useEffect, useState } from 'react';
import { Lock, MapPin, ShieldCheck, Cpu, ArrowRight, BookOpen, Play, Pause, Copy, Check } from 'lucide-react';
import { PAPER_BENCHMARKS, computeBenchmarkDeltas } from '../../utils/presentationLogic';
import { useLanguage } from '../../utils/i18n';

interface SlideProps {
  slideNumber: number;
  onNavigateSlide?: (slideIndex: number) => void;
}

const CITATION_TEXT =
  'Khorasany, M., Dorri, A., Razzaghi, R., & Jurdak, R. (2021). Lightweight blockchain framework for location-aware peer-to-peer energy trading. International Journal of Electrical Power & Energy Systems, 127, 106610. https://doi.org/10.1016/j.ijepes.2020.106610';

interface SelectedBusState {
  type: 'default' | 'slack' | 'main' | 'top' | 'bl' | 'br';
  busNum?: number;
  isProducer?: boolean;
}

export const ApolResultsConclusionSlides: React.FC<SlideProps> = ({ slideNumber, onNavigateSlide }) => {
  const { lang } = useLanguage();
  const fa = lang === 'fa';

  // Slide 15: Interactive Privacy Paradox focus
  const [privacyFocus, setPrivacyFocus] = useState<'location' | 'bridge' | 'identity'>('bridge');
  // Slide 16: Interactive A-PoL 4-step protocol stepper + Play/Pause + Active Merkle PK
  const [apolStep, setApolStep] = useState<number>(1);
  const [isPlayingApol, setIsPlayingApol] = useState<boolean>(false);
  const [activeMerkleLeaf, setActiveMerkleLeaf] = useState<number>(1);
  // Slide 17: Interactive IEEE 33-Bus filter & inspected bus
  const [busFilter, setBusFilter] = useState<'all' | 'producer' | 'consumer'>('all');
  const [selectedBus, setSelectedBus] = useState<SelectedBusState>({ type: 'default' });
  // Slide 18: Interactive Benchmark Metric Selector
  const [negMetric, setNegMetric] = useState<'comms' | 'iterations' | 'time'>('comms');
  // Slide 19: Interactive Grid-Only vs P2P Metric Tab
  const [welfareView, setWelfareView] = useState<'energy' | 'welfare'>('welfare');
  // Slide 20: Interactive Storage Horizon & Latency View
  const [storageMultiplier, setStorageMultiplier] = useState<1 | 10 | 100>(1);
  const [latencyView, setLatencyView] = useState<'breakdown' | 'budget'>('breakdown');
  // Slide 21: Interactive Limitation focus
  const [focusedLimitation, setFocusedLimitation] = useState<string>('01');
  // Slide 22: Citation copy state
  const [copiedCitation, setCopiedCitation] = useState<boolean>(false);

  const deltas = computeBenchmarkDeltas();

  useEffect(() => {
    if (!isPlayingApol || slideNumber !== 16) return;
    const timer = window.setInterval(() => {
      setApolStep((prev) => {
        if (prev >= 4) {
          setIsPlayingApol(false);
          return 4;
        }
        return prev + 1;
      });
    }, 1150);
    return () => window.clearInterval(timer);
  }, [isPlayingApol, slideNumber]);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(CITATION_TEXT);
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 1800);
    } catch {
      // Clipboard may be restricted in sandboxed iframes
    }
  };

  // Slide 15: The Privacy Paradox
  if (slideNumber === 15) {
    return (
      <div className="flex flex-col justify-between h-full gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-indigo-700 mb-2">
            {fa ? 'بخش ۶ · اثبات مکان ناشناس (A-PoL)' : 'Section 6 · Anonymous Proof of Location (A-PoL)'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
            {fa ? 'پارادوکس حریم خصوصی: اثبات مکان شبکه بدون افشای هویت' : 'The Privacy Paradox: Proving Grid Location Without Exposing Identity'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {fa
              ? 'معاملات آگاه از مکان تعارض مستقیمی میان قیمت‌گذاری منصفانه شبکه و حریم خصوصی خانوار ایجاد می‌کنند. روی هر ستون کلیک کنید تا راه‌حل A-PoL را ببینید.'
              : 'Location-aware trading introduces a direct conflict between fair grid pricing and household privacy. Click each pillar below to inspect how A-PoL resolves both constraints simultaneously.'}
          </p>
        </div>

        {/* Interactive Visual Tension & Resolution Infographic */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-5 flex-1 items-stretch">
          <button
            type="button"
            onClick={() => setPrivacyFocus('location')}
            className={`interactive-card text-start lg:col-span-4 rounded-xl p-6 border flex flex-col justify-between ${
              privacyFocus === 'location'
                ? 'bg-amber-50 border-amber-400 shadow-md'
                : 'bg-amber-50/70 border-amber-200 hover:border-amber-300'
            }`}
          >
            <div>
              <MapPin className="w-6 h-6 text-amber-700 mb-3" />
              <p className="text-xs font-mono text-amber-800 font-semibold mb-1">{fa ? 'الزام اول' : 'REQUIREMENT A'}</p>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {fa ? 'مکان الکتریکی تأییدشده' : 'Verified Electrical Location'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {fa
                  ? 'هزینه خدمات شبکه (GSC) به فاصله الکتریکی واقعی میان همتایان وابسته است. بدون راستی‌آزمایی مکان، فروشنده دوردست می‌تواند نشانی شین نزدیک جعل کند.'
                  : 'The Grid Service Charge (GSC) depends on true electrical distance between peers. Without location verification, a distant seller could fake a nearby bus address to evade grid charges.'}
              </p>
            </div>
            <p className="text-xs font-medium text-amber-900 border-t border-amber-200 pt-3 mt-4 w-full">
              {privacyFocus === 'location'
                ? fa ? 'تهدید مهارشده: جلوگیری از جعل شین و فرار از هزینه GSC' : 'Threat blocked: Prevents bus-spoofing & GSC fee evasion'
                : fa ? 'نیاز بازار: اثبات قابل‌اعتماد موقعیت شین' : 'Market needs: Trustworthy bus location proof'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setPrivacyFocus('bridge')}
            className={`interactive-card text-center lg:col-span-3 rounded-xl p-6 border flex flex-col justify-between ${
              privacyFocus === 'bridge'
                ? 'bg-slate-900 text-white border-indigo-400 shadow-lg'
                : 'bg-slate-900 text-white border-slate-800'
            }`}
          >
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-8 h-8 text-indigo-400 mb-3" />
              <p className="text-xs font-mono tracking-wider text-indigo-300 mb-1">
                {fa ? 'پل ارتباطی A-PoL' : 'A-POL BRIDGE'}
              </p>
              <h3 className="font-display text-xl font-semibold mb-2">
                {fa ? 'گواهی مکان (CoL)' : 'Certificate of Location (CoL)'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {fa ? (
                  <>
                    <span className="text-white font-semibold">مکان</span> اتصال کنتور را از{' '}
                    <span className="text-white font-semibold">هویت</span> مالک خانه تفکیک می‌کند.
                  </>
                ) : (
                  <>
                    Separates <span className="text-white font-semibold">where</span> a meter connects from{' '}
                    <span className="text-white font-semibold">who</span> owns the household.
                  </>
                )}
              </p>
            </div>
            <div className="border-t border-slate-700 pt-3 mt-4 text-xs font-mono text-emerald-300 w-full">
              {privacyFocus === 'bridge'
                ? fa ? 'فعال: بررسی کور CA + گواهی CoL با درخت مرکل' : 'Active: Blind CA + Merkle CoL Verification'
                : fa ? 'مکان = تأییدشده · هویت = پنهان' : 'Location = Verified · Identity = Hidden'}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPrivacyFocus('identity')}
            className={`interactive-card text-start lg:col-span-4 rounded-xl p-6 border flex flex-col justify-between ${
              privacyFocus === 'identity'
                ? 'bg-indigo-50 border-indigo-400 shadow-md'
                : 'bg-indigo-50/70 border-indigo-200 hover:border-indigo-300'
            }`}
          >
            <div>
              <Lock className="w-6 h-6 text-indigo-700 mb-3" />
              <p className="text-xs font-mono text-indigo-800 font-semibold mb-1">{fa ? 'الزام دوم' : 'REQUIREMENT B'}</p>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {fa ? 'حریم خصوصی هویت خانوار' : 'Household Identity Privacy'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {fa
                  ? 'افشای عمومی هویت واقعی خانوار در کنار پروفایل ساعتی برق، داده‌های رفتاری حساسی مانند زمان حضور در منزل و عادت‌های شارژ خودروی برقی را لو می‌دهد.'
                  : 'Publicly revealing a household’s real identity alongside hourly energy profiles leaks sensitive behavioral data—such as occupancy schedules, appliance usage, and EV charging habits.'}
              </p>
            </div>
            <p className="text-xs font-medium text-indigo-900 border-t border-indigo-200 pt-3 mt-4 w-full">
              {privacyFocus === 'identity'
                ? fa ? 'تهدید مهارشده: جلوگیری از پروفایل‌سازی رفتاری و حضور در خانه' : 'Threat blocked: Prevents behavioral & occupancy profiling'
                : fa ? 'نیاز خانوار: مشارکت ناشناس و غیرقابل‌ردیابی' : 'Household needs: Unlinkable anonymous participation'}
            </p>
          </button>
        </div>
      </div>
    );
  }

  // Slide 16: Interactive 4-Step A-PoL Protocol Diagram
  if (slideNumber === 16) {
    const apolSteps = [
      {
        num: 1,
        title: fa ? 'نصب و ثبت کلید رمزنگاری' : 'Installation & Key Registration',
        desc: fa
          ? 'هنگام نصب، هر کنتور هوشمند جفت‌کلید رمزنگاری دریافت می‌کند. شرکت برق / مرجع گواهی (CA) نگاشت کلید عمومی کنتور به موقعیت فیزیکی واقعی آن را ایمن ذخیره می‌کند.'
          : 'During installation, each smart meter receives cryptographic keys. The energy company / Certificate Authority (CA) securely stores the mapping between the meter’s public key and its true physical grid location.',
        highlight: fa ? 'مرجع CA نگاشت واقعی کلید ↔ مکان را می‌داند' : 'CA knows real key ↔ location binding',
      },
      {
        num: 2,
        title: fa ? 'انتخاب تأییدکننده همتا' : 'Peer Verifier Selection',
        desc: fa
          ? 'زمانی که کنتور برای معامله نیاز به اثبات مکان الکتریکی دارد، یک کنتور هوشمند ثبت‌شده دیگر در شبکه را به‌عنوان تأییدکننده مستقل انتخاب می‌کند.'
          : 'When a smart meter needs to prove its electrical location for trading, it selects another registered smart meter on the network to act as an independent Verifier.',
        highlight: fa ? 'دست‌دهی متقاضی → تأییدکننده همتا' : 'Requester → Peer Verifier handshake',
      },
      {
        num: 3,
        title: fa ? 'بررسی کور اصالت با مرجع CA' : 'Blind Authenticity Check with CA',
        desc: fa
          ? 'تأییدکننده از CA می‌پرسد آیا کنتور متقاضی معتبر است. نکته کلیدی: مرجع CA اصالت را تأیید می‌کند بدون آنکه مکان یا هویت واقعی متقاضی را به تأییدکننده فاش کند.'
          : 'The Verifier asks the CA whether the requesting meter is genuine. Crucially, the CA confirms validity WITHOUT disclosing the requester’s real location or identity to the Verifier.',
        highlight: fa ? 'صفر نشت مکان به تأییدکننده' : 'Zero location leakage to Verifier',
      },
      {
        num: 4,
        title: fa ? 'امضای گواهی CoL و اثبات درخت مرکل' : 'Signed CoL & Merkle Tree Proof',
        desc: fa
          ? 'تأییدکننده گواهی مکان (CoL) را امضا می‌کند. مشارکت‌کننده با درخت مرکل شامل چند کلید عمومی، مالکیت CoL معتبر را بدون افشای هویت به همتایان ثابت می‌کند.'
          : 'The Verifier signs a Certificate of Location (CoL). Using a Merkle tree containing multiple public keys, the participant proves ownership of a valid CoL to trading peers without exposing identifying details.',
        highlight: fa ? 'مکان قابل تأیید + هویت ناشناس' : 'Verifiable location + anonymous identity',
      },
    ];
    const active = apolSteps[apolStep - 1];

    const handleToggleApolPlay = () => {
      if (isPlayingApol) {
        setIsPlayingApol(false);
      } else {
        setApolStep(1);
        setIsPlayingApol(true);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <p className="text-xs font-semibold tracking-wide text-indigo-700">
                {fa ? 'بخش ۶ · پروتکل رمزنگاری' : 'Section 6 · Cryptographic Protocol'}
              </p>
              <button
                type="button"
                onClick={handleToggleApolPlay}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100 transition-colors whitespace-nowrap"
              >
                {isPlayingApol ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlayingApol ? (fa ? 'توقف' : 'Pause') : (fa ? 'پخش پروتکل' : 'Play Protocol')}</span>
              </button>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
              {fa ? 'درون A-PoL: کنتورها، بررسی کور CA و درخت مرکل' : 'Inside A-PoL: Smart Meters, Blind CA & Merkle Trees'}
            </h2>

            <div className="space-y-2 mt-3" role="tablist" aria-label="A-PoL protocol steps">
              {apolSteps.map((s) => {
                const isCurrent = s.num === apolStep;
                return (
                  <button
                    key={s.num}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => {
                      setIsPlayingApol(false);
                      setApolStep(s.num);
                    }}
                    className={`w-full text-start px-4 py-2.5 rounded-lg border transition-all ${
                      isCurrent
                        ? 'bg-indigo-950 text-white border-indigo-950 shadow-sm'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">
                        0{s.num}. {s.title}
                      </span>
                      {isCurrent && (
                        <span className="text-[11px] font-mono text-indigo-300">{fa ? 'فعال' : 'Active'}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 mt-3 text-xs text-slate-700" data-testid="apol-step-detail">
            <p className="font-semibold text-indigo-900 mb-1">{active.highlight}</p>
            <p className="leading-relaxed">{active.desc}</p>
          </div>
        </div>

        {/* Protocol & Interactive Merkle Tree Visual */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-sm font-semibold text-slate-900">
              {fa ? 'دست‌دهی A-PoL و درخت مرکل (روی کلیدها کلیک کنید)' : 'A-PoL Handshake & Merkle Tree (Click PK Leaves)'}
            </span>
            <span className="font-mono text-xs text-indigo-700 font-semibold">
              {fa ? `گام ${apolStep} از ۴` : `Step ${apolStep} / 4`}
            </span>
          </div>

          <svg direction="ltr" viewBox="0 0 540 285" className="w-full h-auto my-2" role="img" aria-label="A-PoL cryptographic protocol showing Requesting Smart Meter, Peer Verifier, Certificate Authority, and interactive Merkle Tree">
            {/* Entity 1: Requester Smart Meter */}
            <rect
              x="24"
              y="26"
              width="148"
              height="68"
              rx="8"
              fill={apolStep === 1 || apolStep === 2 ? '#EEF2FF' : '#FFFFFF'}
              stroke={apolStep === 1 || apolStep === 2 ? '#4338CA' : '#CBD5E1'}
              strokeWidth={apolStep === 1 || apolStep === 2 ? 2.2 : 1.5}
            />
            <text x="98" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E1B4B">
              {fa ? 'کنتور متقاضی' : 'Requester Meter'}
            </text>
            <text x="98" y="68" textAnchor="middle" fontSize="9.5" fill="#4338CA">
              {fa ? 'دارای جفت‌کلید' : 'Holds Key Pair'}
            </text>
            <text x="98" y="83" textAnchor="middle" fontSize="8.5" fill="#64748B">
              {fa ? 'درخواست CoL ناشناس' : 'Wants Anonymous CoL'}
            </text>

            {/* Entity 2: Peer Verifier Meter */}
            <rect
              x="368"
              y="26"
              width="148"
              height="68"
              rx="8"
              fill={apolStep === 2 || apolStep === 3 || apolStep === 4 ? '#F0F9FF' : '#FFFFFF'}
              stroke={apolStep === 2 || apolStep === 3 ? '#0369A1' : '#CBD5E1'}
              strokeWidth={apolStep === 2 || apolStep === 3 ? 2.2 : 1.5}
            />
            <text x="442" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0C4A6E">
              {fa ? 'تأییدکننده همتا' : 'Peer Verifier'}
            </text>
            <text x="442" y="68" textAnchor="middle" fontSize="9.5" fill="#0369A1">
              {fa ? 'کنتور ثبت‌شده' : 'Registered Meter'}
            </text>
            <text x="442" y="83" textAnchor="middle" fontSize="8.5" fill="#64748B">
              {fa ? 'امضای کور CoL' : 'Signs CoL Blindly'}
            </text>

            {/* Entity 3: Certificate Authority */}
            <rect
              x="194"
              y="112"
              width="152"
              height="64"
              rx="8"
              fill={apolStep === 1 || apolStep === 3 ? '#0F172A' : '#1E293B'}
            />
            <text x="270" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
              {fa ? 'مرجع گواهی (CA)' : 'Certificate Authority'}
            </text>
            <text x="270" y="155" textAnchor="middle" fontSize="9" fill="#A5B4FC">
              {fa ? 'تأیید اصالت کنتور' : 'Validates Genuine Meter'}
            </text>
            <text x="270" y="168" textAnchor="middle" fontSize="8" fill="#94A3B8">
              {fa ? 'مکان واقعی را فاش نمی‌کند' : 'Never Leaks Real Location'}
            </text>

            {/* Animated Handshake Arrows */}
            <line
              x1="125"
              y1="94"
              x2="205"
              y2="124"
              stroke={apolStep === 1 ? '#4338CA' : '#CBD5E1'}
              strokeWidth={apolStep === 1 ? 2.5 : 1.5}
              className={apolStep === 1 ? 'animate-flow-dash' : ''}
              strokeDasharray="4 3"
            />
            <line
              x1="172"
              y1="56"
              x2="364"
              y2="56"
              stroke={apolStep === 2 ? '#0369A1' : '#CBD5E1'}
              strokeWidth={apolStep === 2 ? 2.5 : 1.5}
              className={apolStep === 2 ? 'animate-flow-dash' : ''}
            />
            <text x="270" y="48" textAnchor="middle" fontSize="9" fontWeight="600" fill={apolStep === 2 ? '#0369A1' : '#64748B'}>
              {fa ? 'درخواست تأیید CoL' : 'Request CoL Verification'}
            </text>
            <line
              x1="415"
              y1="94"
              x2="340"
              y2="124"
              stroke={apolStep === 3 ? '#059669' : '#CBD5E1'}
              strokeWidth={apolStep === 3 ? 2.5 : 1.5}
              className={apolStep === 3 ? 'animate-flow-dash' : ''}
            />
            <text x="415" y="128" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={apolStep === 3 ? '#047857' : '#64748B'}>
              {fa ? 'اصیل است؟ بله (کور)' : 'Genuine? Yes (Blind)'}
            </text>

            {/* Step 4: Interactive Merkle Tree Proof Box */}
            <rect
              x="44"
              y="196"
              width="452"
              height="78"
              rx="8"
              fill={apolStep === 4 ? '#EEF2FF' : '#FFFFFF'}
              stroke={apolStep === 4 ? '#4338CA' : '#CBD5E1'}
              strokeWidth={apolStep === 4 ? 2.2 : 1.5}
            />
            <text x="270" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill="#312E81">
              {fa ? 'درخت مرکل کلیدهای عمومی (برای چرخش نام مستعار روی برگ‌ها کلیک کنید)' : 'MERKLE TREE OF PUBLIC KEYS (ROTATE PSEUDONYM LEAF BELOW)'}
            </text>

            {/* Merkle Root -> Branches -> Clickable Leaves */}
            <rect x="215" y="222" width="110" height="20" rx="4" fill="#4338CA" />
            <text x="270" y="235" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#FFFFFF">
              {fa ? 'ریشه مرکل (Root)' : 'Merkle Root'}
            </text>
            {[110, 215, 325, 430].map((lx, idx) => {
              const isLeafActive = idx === activeMerkleLeaf;
              return (
                <g
                  key={lx}
                  className="svg-node-interactive"
                  onClick={() => {
                    setActiveMerkleLeaf(idx);
                    setApolStep(4);
                  }}
                >
                  <line
                    x1="270"
                    y1="242"
                    x2={lx}
                    y2="253"
                    stroke={isLeafActive ? '#059669' : '#6366F1'}
                    strokeWidth={isLeafActive ? 2.2 : 1.2}
                    className={isLeafActive ? 'animate-flow-dash' : ''}
                  />
                  <rect x={lx - 34} y="253" width="68" height="16" rx="3" fill={isLeafActive ? '#047857' : '#E0E7FF'} />
                  <text
                    x={lx}
                    y="264"
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="600"
                    fill={isLeafActive ? '#FFFFFF' : '#3730A3'}
                    fontFamily="IBM Plex Mono"
                  >
                    {isLeafActive ? `PK_${idx + 1} ✓` : `PK_${idx + 1}`}
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="text-xs text-slate-600 border-t border-slate-200 pt-3">
            {fa ? (
              <>
                کلید مستعار فعال <span dir="ltr" className="font-mono font-semibold text-emerald-700">PK_{activeMerkleLeaf + 1}</span>{' '}
                در برابر ریشه مرکل به‌طور کامل تأیید می‌شود و امکان چرخش کلیدها در ساعت‌های مختلف را بدون پیوند به هویت واقعی فراهم می‌کند.
              </>
            ) : (
              <>
                Active Pseudonym <span className="font-mono font-semibold text-emerald-700">PK_{activeMerkleLeaf + 1}</span>{' '}
                verifies cleanly against the shared Merkle Root—letting the peer rotate keys across trading hours without
                linking trades to its real identity.
              </>
            )}
          </p>
        </div>
      </div>
    );
  }

  // Slide 17: Experimental Testbed (Interactive IEEE 33-Bus & Raspberry Pi 2)
  if (slideNumber === 17) {
    const isNodeVisible = (role: 'producer' | 'consumer') => busFilter === 'all' || busFilter === role;

    const getBusCaption = (): string => {
      const roleFa = selectedBus.isProducer ? 'تولیدکننده خورشیدی' : 'مصرف‌کننده خانگی';
      const roleEn = selectedBus.isProducer ? 'Solar Producer' : 'Household Consumer';
      if (selectedBus.type === 'slack') {
        return fa
          ? 'شین ۱ (پست مبنا): فیدر محلی ۳۲ همتایی را برای واردات و صادرات باقیمانده به شبکه سراسری متصل می‌کند.'
          : 'Bus 1 (Slack Substation): Connects the 32-peer local feeder to the upstream utility grid for residual imports and exports.';
      }
      if (selectedBus.type === 'main') {
        return fa
          ? `شین ${selectedBus.busNum} (ستون اصلی فیدر · ${roleFa}): در معاملات محلی P2P با قیمت‌گذاری PTDF با شین‌های مجاور مشارکت دارد.`
          : `Bus ${selectedBus.busNum} (Main Feeder Backbone · ${roleEn}): Participates in local PTDF-priced P2P trades with nearby buses.`;
      }
      if (selectedBus.type === 'top') {
        return fa
          ? `شین ${selectedBus.busNum} (انشعاب جانبی ۱ · ${roleFa}): هزینه GSC پایین در معامله روی شاخه ۱ و GSC بالاتر با فیدرهای دور.`
          : `Bus ${selectedBus.busNum} (Upper Lateral Branch 1 · ${roleEn}): Low GSC when trading along Lateral 1; higher GSC to distant feeders.`;
      }
      if (selectedBus.type === 'bl') {
        return fa
          ? `شین ${selectedBus.busNum} (انشعاب جانبی ۲ · ${roleFa}): از طریق گره شین ۳ متصل است و تعرفه PTDF متناسب با فاصله می‌پردازد.`
          : `Bus ${selectedBus.busNum} (Lower-Left Lateral Branch 2 · ${roleEn}): Connected through Bus 3 junction with distance-weighted PTDF fees.`;
      }
      if (selectedBus.type === 'br') {
        return fa
          ? `شین ${selectedBus.busNum} (انشعاب جانبی ۳ · ${roleFa}): همتای پایین‌دست فیدر که برای معامله با شین‌های همسایه تشویق می‌شود.`
          : `Bus ${selectedBus.busNum} (Lower-Right Lateral Branch 3 · ${roleEn}): Downstream feeder peer incentivized to trade with adjacent buses.`;
      }
      return fa
        ? '۳۲ همتای فعال توزیع‌شده در شین‌های فیدر (شین ۱ به‌عنوان پست اتصال به شبکه سراسری عمل می‌کند).'
        : '32 active peers distributed across feeder buses (Bus 1 serves as slack substation connection to the utility grid).';
    };

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-sky-700 mb-1.5">
            {fa ? 'بخش ۷ · چیدمان آزمایشگاهی' : 'Section 7 · Experimental Setup'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
            {fa ? 'بستر ارزیابی: فیدر ۳۳ شینه IEEE و گره‌های Raspberry Pi 2' : 'Evaluation Testbed: IEEE 33-Bus Feeder & Raspberry Pi 2 Nodes'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {fa
              ? 'نویسندگان اقتصاد بازار و سربار بلاکچین را همزمان روی یک فیدر توزیع استاندارد در کنار سخت‌افزار واقعی کم‌توان شبکه هوشمند ارزیابی کردند.'
              : 'The authors validated market economics and blockchain overhead together on a standard distribution feeder paired with real resource-constrained smart grid hardware.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Interactive IEEE 33-Bus Schematic */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <span className="text-sm font-semibold text-slate-900">
                {fa ? 'شبکه شعاعی ۳۳ شینه IEEE (روی هر شین کلیک کنید)' : 'IEEE 33-Bus Radial Network (Click Any Bus)'}
              </span>
              <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-md text-[11px]" role="tablist" aria-label="Filter feeder buses">
                {(
                  [
                    ['all', fa ? 'همه (۳۲)' : 'All (32)'],
                    ['producer', fa ? '۱۴ تولیدکننده' : '14 Producers'],
                    ['consumer', fa ? '۱۸ مصرف‌کننده' : '18 Consumers'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={busFilter === key}
                    onClick={() => setBusFilter(key)}
                    className={`px-2 py-1 rounded font-medium transition-all whitespace-nowrap ${
                      busFilter === key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <svg direction="ltr" viewBox="0 0 600 220" className="w-full max-h-[250px] my-1.5" role="img" aria-label="Interactive IEEE 33-bus radial feeder schematic showing main substation, 14 solar producers, and 18 consumers across four lateral branches">
              {/* Substation Bus 1 */}
              <g
                className="svg-node-interactive"
                onClick={() => setSelectedBus({ type: 'slack' })}
              >
                <rect x="18" y="92" width="58" height="36" rx="6" fill="#0F172A" />
                <text x="47" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                  {fa ? 'شین ۱' : 'Bus 1'}
                </text>
                <text x="47" y="121" textAnchor="middle" fontSize="8" fill="#94A3B8">
                  {fa ? 'پست شبکه' : 'Grid Sub'}
                </text>
              </g>

              {/* Main Backbone Bus 1 -> 18 */}
              <line x1="76" y1="110" x2="560" y2="110" stroke="#475569" strokeWidth="2.5" />
              <line x1="76" y1="110" x2="560" y2="110" stroke="#059669" strokeOpacity="0.45" strokeWidth="2.5" className="animate-flow-dash-slow" />

              {/* Lateral Branches */}
              <polyline points="115,110 115,44 260,44" fill="none" stroke="#64748B" strokeWidth="2" />
              <polyline points="160,110 160,176 285,176" fill="none" stroke="#64748B" strokeWidth="2" />
              <polyline points="295,110 295,176 540,176" fill="none" stroke="#64748B" strokeWidth="2" />

              {/* Main Backbone Nodes */}
              {[115, 160, 205, 250, 295, 340, 385, 430, 475, 520, 560].map((x, idx) => {
                const isProducer = idx % 2 === 0;
                const role = isProducer ? 'producer' : 'consumer';
                const busNum = idx + 2;
                return (
                  <g
                    key={`main-${x}`}
                    className="svg-node-interactive"
                    opacity={isNodeVisible(role) ? 1 : 0.22}
                    onClick={() => setSelectedBus({ type: 'main', busNum, isProducer })}
                  >
                    <circle cx={x} cy="110" r="8" fill={isProducer ? '#047857' : '#0369A1'} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={x} y="96" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="IBM Plex Mono">
                      {busNum}
                    </text>
                  </g>
                );
              })}

              {/* Top Lateral Nodes */}
              {[155, 190, 225, 260].map((x, idx) => {
                const isProducer = idx % 2 === 1;
                const role = isProducer ? 'producer' : 'consumer';
                const busNum = 19 + idx;
                return (
                  <g
                    key={`top-${x}`}
                    className="svg-node-interactive"
                    opacity={isNodeVisible(role) ? 1 : 0.22}
                    onClick={() => setSelectedBus({ type: 'top', busNum, isProducer })}
                  >
                    <circle cx={x} cy="44" r="7.5" fill={isProducer ? '#047857' : '#0369A1'} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={x} y="30" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="IBM Plex Mono">
                      {busNum}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Left Lateral Nodes */}
              {[200, 242, 285].map((x, idx) => {
                const isProducer = idx === 1;
                const role = isProducer ? 'producer' : 'consumer';
                const busNum = 23 + idx;
                return (
                  <g
                    key={`bl-${x}`}
                    className="svg-node-interactive"
                    opacity={isNodeVisible(role) ? 1 : 0.22}
                    onClick={() => setSelectedBus({ type: 'bl', busNum, isProducer })}
                  >
                    <circle cx={x} cy="176" r="7.5" fill={isProducer ? '#047857' : '#0369A1'} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={x} y="198" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="IBM Plex Mono">
                      {busNum}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Right Lateral Nodes */}
              {[335, 376, 417, 458, 499, 540].map((x, idx) => {
                const isProducer = idx % 2 === 0;
                const role = isProducer ? 'producer' : 'consumer';
                const busNum = 26 + idx;
                return (
                  <g
                    key={`br-${x}`}
                    className="svg-node-interactive"
                    opacity={isNodeVisible(role) ? 1 : 0.22}
                    onClick={() => setSelectedBus({ type: 'br', busNum, isProducer })}
                  >
                    <circle cx={x} cy="176" r="7.5" fill={isProducer ? '#047857' : '#0369A1'} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={x} y="198" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="IBM Plex Mono">
                      {busNum}
                    </text>
                  </g>
                );
              })}
            </svg>

            <p className="text-xs text-slate-600 border-t border-slate-200 pt-2.5 truncate" data-testid="ieee-bus-caption">
              {getBusCaption()}
            </p>
          </div>

          {/* Software & Hardware Stack */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 flex flex-col justify-center">
              <p className="text-xs font-mono text-slate-400 mb-0.5">{fa ? 'لایه بازار' : 'Market Layer'}</p>
              <h3 className="text-sm font-semibold text-slate-900">{fa ? 'شبیه‌سازی MATLAB' : 'MATLAB Simulation'}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {fa
                  ? 'اجرای بهینه‌سازی غیرمتمرکز لاگرانژی، محاسبه فاصله الکتریکی PTDF، قیمت‌گذاری GSC و بازه‌های ۱ ساعته بازار.'
                  : 'Executes decentralized Lagrangian optimization, PTDF electrical distance, GSC pricing, and 1-hour market intervals.'}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 flex flex-col justify-center">
              <p className="text-xs font-mono text-slate-400 mb-0.5">{fa ? 'لایه دفترکل' : 'Ledger Layer'}</p>
              <h3 className="text-sm font-semibold text-slate-900">{fa ? 'موتور بلاکچین Java' : 'Java Blockchain Engine'}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {fa
                  ? 'پیاده‌سازی اعتبارسنجی بلاک‌ها، تسویه زنجیره‌ای LP/EI، اثبات‌های درخت مرکل و بنچمارک حافظه.'
                  : 'Implements block validation, linked LP/EI settlement verification, Merkle proofs, and storage benchmarks.'}
              </p>
            </div>
            <div className="bg-slate-900 text-white rounded-xl p-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-xs font-mono text-emerald-400">{fa ? 'سخت‌افزار لبه IoT' : 'Edge IoT Hardware'}</p>
                <Cpu className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-sm font-semibold">{fa ? '۳ دستگاه Raspberry Pi 2' : '3 × Raspberry Pi 2 Devices'}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {fa
                  ? 'سنجش واقعی تأخیر تولید و راستی‌آزمایی گواهی A-PoL روی سخت‌افزار کم‌مصرف شبکه هوشمند.'
                  : 'Measures realistic A-PoL certificate generation and verification latency on resource-constrained smart grid hardware.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 18: Negotiation Overhead Results (Exact Paper Numbers)
  if (slideNumber === 18) {
    const n = PAPER_BENCHMARKS.negotiation;
    const metricConfig = {
      comms: {
        label: fa ? 'تعداد پیام در هر تکرار' : 'Communications per Iteration',
        unit: fa ? 'پیام / تکرار' : 'msgs / iter',
        withoutVal: n.commsWithoutPrioritization,
        withVal: n.commsWithPrioritization,
        reduction: fa ? `${deltas.commsReductionPct}٪ کاهش` : `${deltas.commsReductionPct}% reduction`,
        insight: fa
          ? 'گروه‌بندی همتایان بر اساس اعتبار و نزدیکی، ۳ پیام از هر ۴ پیام مذاکره همزمان را حذف می‌کند.'
          : 'Grouping partners by reputation & proximity eliminates 3 out of 4 simultaneous negotiation messages.',
      },
      iterations: {
        label: fa ? 'تعداد تکرار تا همگرایی' : 'Iterations to Convergence',
        unit: fa ? 'تکرار' : 'iterations',
        withoutVal: n.iterationsWithoutPrioritization,
        withVal: n.iterationsWithPrioritization,
        reduction: fa ? `${deltas.iterationsReductionPct}٪ چرخه کمتر` : `${deltas.iterationsReductionPct}% fewer cycles`,
        insight: fa
          ? 'تمرکز بر همتایان برتر باعث می‌شود به‌روزرسانی‌های لاگرانژی بسیار سریع‌تر به پایداری برسند.'
          : 'Focusing on preferred peers lets Lagrangian updates stabilize significantly faster.',
      },
      time: {
        label: fa ? 'زمان کل مذاکره' : 'Total Negotiation Time',
        unit: fa ? 'ثانیه' : 'seconds',
        withoutVal: n.timeWithoutPrioritizationSec,
        withVal: n.timeWithPrioritizationSec,
        reduction: fa ? `حدود ${deltas.timeReductionPct}٪ سریع‌تر` : `~${deltas.timeReductionPct}% faster`,
        insight: fa
          ? 'تسویه بازار از ۱٫۱۱ ثانیه به ۰٫۶۵ ثانیه کاهش می‌یابد—با حاشیه امن فراوان در بازه‌های ۱ ساعته.'
          : 'Market clearing drops from 1.11 seconds down to 0.65 seconds—leaving ample room inside 1-hour intervals.',
      },
    }[negMetric];

    const withWidthPct = Math.round((metricConfig.withVal / metricConfig.withoutVal) * 100);

    return (
      <div className="flex flex-col justify-between h-full gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
              {fa ? 'بخش ۷ · نتیجه ۱: مقیاس‌پذیری و سرعت' : 'Section 7 · Result 1: Scalability & Speed'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              {fa ? 'اولویت‌بندی سربار مذاکره را تا ۷۵٪ کاهش می‌دهد' : 'Prioritization Slashes Negotiation Overhead by Up to 75%'}
            </h2>
          </div>

          {/* Metric Selector Tabs */}
          <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto" role="tablist" aria-label="Negotiation benchmark metric">
            {(
              [
                ['comms', fa ? 'پیام / تکرار' : 'Messages / Iter'],
                ['iterations', fa ? 'تکرارها' : 'Iterations'],
                ['time', fa ? 'زمان (ثانیه)' : 'Time (sec)'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={negMetric === key}
                onClick={() => setNegMetric(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  negMetric === key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Comparative Horizontal Bar Visual */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">{metricConfig.label}</h3>
              <p className="text-xs text-slate-500">
                {fa ? 'شبکه ۳۳ شینه IEEE · ۳۲ مشارکت‌کننده بازار' : 'IEEE 33-Bus Network · 32 Market Participants'}
              </p>
            </div>
            <span className="font-mono tabular-nums text-sm font-bold text-emerald-700">
              {metricConfig.reduction}
            </span>
          </div>

          <div className="space-y-6 my-5" data-testid="negotiation-bars">
            {/* Bar 1: Without Prioritization */}
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">
                  {fa ? 'بدون اولویت‌بندی (مبنای همه‌به‌همه)' : 'Without Prioritization (All-to-All Baseline)'}
                </span>
                <span dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-slate-900">
                  {metricConfig.withoutVal} <span className="text-xs font-normal text-slate-500">{metricConfig.unit}</span>
                </span>
              </div>
              <div dir="ltr" className="w-full h-10 bg-slate-200/70 rounded-lg overflow-hidden">
                <div
                  key={`base-${negMetric}`}
                  className="h-full bg-slate-500 rounded-lg flex items-center justify-end pr-3 text-xs font-mono text-white animate-bar-grow"
                  style={{ width: '100%' }}
                >
                  {fa ? '100% مبنا' : '100% Baseline'}
                </div>
              </div>
            </div>

            {/* Bar 2: With Prioritization */}
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-sm font-semibold text-emerald-900">
                  {fa ? 'اولویت‌بندی پیشنهادی (اعتبار + نزدیکی)' : 'Proposed Prioritization (Reputation + Proximity)'}
                </span>
                <span dir="ltr" className="font-mono tabular-nums text-lg font-bold text-emerald-700">
                  {metricConfig.withVal} <span className="text-xs font-normal text-emerald-700">{metricConfig.unit}</span>
                </span>
              </div>
              <div dir="ltr" className="w-full h-10 bg-slate-200/70 rounded-lg overflow-hidden">
                <div
                  key={`prop-${negMetric}`}
                  className="h-full bg-emerald-600 rounded-lg flex items-center justify-end pr-3 text-xs font-mono font-semibold text-white animate-bar-grow"
                  style={{ width: `${withWidthPct}%` }}
                >
                  {withWidthPct}%
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-700 border-t border-slate-200 pt-4">{metricConfig.insight}</p>
        </div>

        {/* Clickable Summary Trio */}
        <div className="grid grid-cols-3 gap-4">
          {(
            [
              { key: 'comms', label: fa ? 'پیام / تکرار' : 'Comms / Iteration', val: '252 → 63', delta: fa ? '۷۵٪− ترافیک' : '−75% traffic' },
              { key: 'iterations', label: fa ? 'چرخه‌های همگرایی' : 'Convergence Cycles', val: '206 → 163', delta: fa ? '۲۰٫۹٪− تکرار' : '−20.9% iterations' },
              { key: 'time', label: fa ? 'زمان مذاکره' : 'Negotiation Time', val: '1.11s → 0.65s', delta: fa ? '~۴۱٪ سریع‌تر' : '~41% faster' },
            ] as const
          ).map((card) => {
            const active = negMetric === card.key;
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => setNegMetric(card.key)}
                className={`interactive-card text-start rounded-xl p-4 border ${
                  active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                }`}
              >
                <p className={`text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>{card.label}</p>
                <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold mt-0.5 text-start">{card.val}</p>
                <p className={`text-xs font-medium mt-0.5 ${active ? 'text-emerald-300' : 'text-emerald-700'}`}>{card.delta}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Slide 19: Economic Welfare & Local Energy Independence (Grid-Only vs P2P)
  if (slideNumber === 19) {
    const g = PAPER_BENCHMARKS.gridVsP2P;

    return (
      <div className="flex flex-col justify-between h-full gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-2">
              {fa ? 'بخش ۷ · نتیجه ۲: اثر اقتصادی و شبکه‌ای' : 'Section 7 · Result 2: Economic & Grid Impact'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              {fa ? 'جهش رفاه اقتصادی و بیش از ۸۱٪ خودکفایی محلی انرژی' : 'Economic Welfare Gains & 81%+ Local Energy Independence'}
            </h2>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto" role="tablist" aria-label="Grid vs P2P view">
            <button
              type="button"
              role="tab"
              aria-selected={welfareView === 'welfare'}
              onClick={() => setWelfareView('welfare')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                welfareView === 'welfare' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {fa ? 'رفاه اقتصادی (سنت)' : 'Economic Welfare (¢)'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={welfareView === 'energy'}
              onClick={() => setWelfareView('energy')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                welfareView === 'energy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {fa ? 'جریان انرژی شبکه (kWh)' : 'Grid Energy Flows (kWh)'}
            </button>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex-1 flex flex-col justify-between">
          {welfareView === 'welfare' ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {fa ? 'رفاه اقتصادی مشارکت‌کنندگان: فقط-شبکه در برابر P2P (پس از GSC)' : 'Participant Economic Welfare: Grid-Only vs. P2P (Net of GSC)'}
                </h3>
                <span className="text-xs font-mono text-emerald-700 font-semibold">
                  {fa ? 'مقیاس واگرا · مبنای صفر' : 'Diverging Scale · Zero Baseline'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 flex-1 items-center" data-testid="welfare-comparison">
                {/* Consumer Welfare Card (Zero-Centered Diverging Bar) */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {fa ? 'کل رفاه مصرف‌کنندگان (۱۸ مصرف‌کننده)' : 'Total Consumer Welfare (18 Consumers)'}
                    </h4>
                    <span dir="ltr" className="font-mono text-xs font-semibold text-emerald-700">
                      +{deltas.consumerWelfareGainCents.toLocaleString()}¢ {fa ? 'بهبود' : 'gain'}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">{fa ? 'کسری حالت فقط-شبکه' : 'Grid-Only Deficit'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-semibold text-rose-700">
                          {g.consumerWelfareGridOnlyCents.toLocaleString()}¢
                        </span>
                      </div>
                      <div dir="ltr" className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="flex justify-end border-r-2 border-slate-400">
                          <div className="h-full bg-rose-500 rounded-l animate-bar-grow-right" style={{ width: '92%' }} />
                        </div>
                        <div />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-800">{fa ? 'مازاد P2P پیشنهادی' : 'Proposed P2P Surplus'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-bold text-emerald-700">
                          +{g.consumerWelfareP2PCents.toFixed(2)}¢
                        </span>
                      </div>
                      <div dir="ltr" className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="border-r-2 border-slate-400" />
                        <div className="flex justify-start">
                          <div className="h-full bg-emerald-600 rounded-r animate-bar-grow" style={{ width: '22%' }} />
                        </div>
                      </div>
                    </div>
                    <div dir="ltr" className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
                      <span>{fa ? '← منفی (کسری)' : '← Negative (Deficit)'}</span>
                      <span className="text-slate-600 font-semibold">0¢</span>
                      <span>{fa ? 'مثبت (مازاد) →' : 'Positive (Surplus) →'}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    {fa
                      ? 'خرید مستقیم از همتایان تعرفه‌های سنگین خرده‌فروشی را دور می‌زند و تراز اقتصادی مصرف‌کنندگان را از کسری عمیق به محدوده مثبت می‌برد.'
                      : 'Direct peer access avoids steep retail grid tariffs, swinging consumer economic balance from deep deficit into positive territory.'}
                  </p>
                </div>

                {/* Producer Welfare Card (Zero-Centered Diverging Bar) */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {fa ? 'کل رفاه تولیدکنندگان (۱۴ تولیدکننده)' : 'Total Producer Welfare (14 Producers)'}
                    </h4>
                    <span dir="ltr" className="font-mono text-xs font-semibold text-emerald-700">
                      +{deltas.producerWelfareGainCents.toFixed(2)}¢ {fa ? 'بهبود' : 'gain'}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">{fa ? 'کسری حالت فقط-شبکه' : 'Grid-Only Deficit'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-semibold text-rose-700">
                          {g.producerWelfareGridOnlyCents.toFixed(2)}¢
                        </span>
                      </div>
                      <div dir="ltr" className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="flex justify-end border-r-2 border-slate-400">
                          <div className="h-full bg-rose-500 rounded-l animate-bar-grow-right" style={{ width: '88%' }} />
                        </div>
                        <div />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-800">{fa ? 'مازاد P2P پیشنهادی' : 'Proposed P2P Surplus'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-bold text-emerald-700">
                          +{g.producerWelfareP2PCents.toFixed(2)}¢
                        </span>
                      </div>
                      <div dir="ltr" className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="border-r-2 border-slate-400" />
                        <div className="flex justify-start">
                          <div className="h-full bg-emerald-600 rounded-r animate-bar-grow" style={{ width: '74%' }} />
                        </div>
                      </div>
                    </div>
                    <div dir="ltr" className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
                      <span>{fa ? '← منفی (کسری)' : '← Negative (Deficit)'}</span>
                      <span className="text-slate-600 font-semibold">0¢</span>
                      <span>{fa ? 'مثبت (مازاد) →' : 'Positive (Surplus) →'}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    {fa
                      ? 'تولیدکنندگان خورشیدی با فروش مستقیم به همسایگان، درآمد بسیار بیشتری نسبت به تعرفه خرید تضمینی شبکه کسب می‌کنند.'
                      : 'Solar producers earn significantly more selling to neighbors than exporting back at low utility feed-in rates.'}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {fa ? 'کاهش وابستگی به شبکه: انرژی وارداتی و صادراتی (kWh)' : 'Grid Dependence Reduction: Imported & Exported kWh'}
                </h3>
                <span className="text-xs font-mono text-sky-700 font-semibold">
                  {fa ? 'خودمصرفی محلی' : 'Local Self-Consumption'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 flex-1 items-center" data-testid="energy-flow-comparison">
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {fa ? 'کل انرژی واردشده از شبکه' : 'Total Energy Imported from Grid'}
                    </h4>
                    <span dir="ltr" className="font-mono text-xs font-semibold text-emerald-700">−{deltas.importReductionPct}%</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">{fa ? 'فقط شبکه' : 'Grid-Only'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-semibold text-slate-800">{g.importedGridOnlyKwh} kWh</span>
                      </div>
                      <div dir="ltr" className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-slate-500 rounded animate-bar-grow" style={{ width: '100%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-sky-900">{fa ? 'با چارچوب P2P' : 'With P2P Framework'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-bold text-sky-700">{g.importedP2PKwh} kWh</span>
                      </div>
                      <div dir="ltr" className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-sky-600 rounded animate-bar-grow" style={{ width: '18.7%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {fa ? 'کل انرژی صادرشده به شبکه' : 'Total Energy Exported to Grid'}
                    </h4>
                    <span dir="ltr" className="font-mono text-xs font-semibold text-emerald-700">−{deltas.exportReductionPct}%</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">{fa ? 'فقط شبکه' : 'Grid-Only'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-semibold text-slate-800">{g.exportedGridOnlyKwh} kWh</span>
                      </div>
                      <div dir="ltr" className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-slate-500 rounded animate-bar-grow" style={{ width: '100%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-emerald-900">{fa ? 'با چارچوب P2P' : 'With P2P Framework'}</span>
                        <span dir="ltr" className="font-mono tabular-nums font-bold text-emerald-700">{g.exportedP2PKwh} kWh</span>
                      </div>
                      <div dir="ltr" className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-emerald-600 rounded animate-bar-grow" style={{ width: '8.1%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          <p className="text-xs text-slate-600 border-t border-slate-200 pt-3">
            <span className="font-semibold text-slate-900">{fa ? 'نتیجه کلیدی:' : 'Key Takeaway:'}</span>{' '}
            {fa
              ? 'حتی پس از پرداخت هزینه خدمات شبکه (GSC)، معاملات محلی P2P سود مالی آشکاری برای هر دو طرف ایجاد کرده و بیش از ۸۰٪ جریان انرژی را در محله نگه می‌دارد.'
              : 'Even after paying distance-based Grid Service Charges, local P2P trading delivers clear financial gains to both producers and consumers while keeping over 80% of energy flows local.'}
          </p>
        </div>
      </div>
    );
  }

  // Slide 20: Blockchain Storage Savings & A-PoL Latency on Raspberry Pi 2
  if (slideNumber === 20) {
    const s = PAPER_BENCHMARKS.storage;
    const l = PAPER_BENCHMARKS.apolLatencyMs;
    const scaledBlocks = s.onChainBlocksTenIntervals * storageMultiplier;
    const scaledKb = s.onChainSizeKbTenIntervals * storageMultiplier;
    const scaledSizeLabel =
      scaledKb >= 1000 ? `${(scaledKb / 1000).toFixed(2)} MB` : `${scaledKb} KB`;
    const totalApolSec = ((l.generateCol + l.verifyCol) / 1000).toFixed(2);
    const intervalSharePct = (((l.generateCol + l.verifyCol) / 3_600_000) * 100).toFixed(3);

    return (
      <div className="flex flex-col justify-between h-full gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-indigo-700 mb-2">
            {fa ? 'بخش ۷ · نتایج ۳ و ۴: ذخیره‌سازی و رمزنگاری لبه' : 'Section 7 · Results 3 & 4: Storage & Edge Cryptography'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
            {fa ? 'صرفه‌جویی حافظه بلاکچین و تأخیر A-PoL روی Raspberry Pi 2' : 'Blockchain Storage Savings & Raspberry Pi 2 A-PoL Latency'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {fa
              ? 'آگهی‌های برون‌زنجیره‌ای رشد دفترکل را سبک نگه می‌دارند و A-PoL زیر دو ثانیه روی سخت‌افزار کم‌مصرف Raspberry Pi 2 اجرا می‌شود. افق زمانی را مقیاس دهید.'
              : 'Off-chain advertisements keep ledger growth lean, while A-PoL executes in under two seconds on low-power Raspberry Pi 2 hardware. Scale the operating horizon below to inspect compounding savings.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          {/* Left Panel: Interactive Storage Horizon Benchmark */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs font-mono text-sky-700 font-semibold">
                  {fa ? `حافظه آگهی (${10 * storageMultiplier} بازه)` : `ADVERTISEMENT STORAGE (${10 * storageMultiplier} INTERVALS)`}
                </p>
                <div dir="ltr" className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-md text-[11px]" role="tablist" aria-label="Storage projection intervals">
                  {(
                    [
                      [1, '10h'],
                      [10, '100h'],
                      [100, '1,000h'],
                    ] as const
                  ).map(([mult, label]) => (
                    <button
                      key={mult}
                      type="button"
                      role="tab"
                      aria-selected={storageMultiplier === mult}
                      onClick={() => setStorageMultiplier(mult)}
                      className={`px-2 py-0.5 rounded font-mono font-semibold transition-all ${
                        storageMultiplier === mult ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {fa ? 'حذف کامل تورم درون‌زنجیره‌ای' : 'On-Chain Bloat Completely Avoided'}
              </h3>

              <svg direction="ltr" viewBox="0 0 420 155" className="w-full h-auto mb-4" role="img" aria-label="Comparison showing on-chain advertisement bloat versus 0 KB on-chain with Advertisement Database">
                {/* Conventional On-Chain Ads */}
                <text x="10" y="22" fontSize="11" fontWeight="600" fill="#334155">
                  {fa ? 'روش سنتی (آگهی روی زنجیره)' : 'Conventional (On-Chain Ads)'}
                </text>
                <rect key={`adbar-${storageMultiplier}`} x="10" y="32" width="320" height="34" rx="6" fill="#0369A1" className="animate-bar-grow" />
                <text x="24" y="53" fontSize="11" fontWeight="600" fill="#FFFFFF" fontFamily="IBM Plex Mono">
                  {scaledBlocks.toLocaleString()} {fa ? 'بلاک' : 'Blocks'} · {scaledSizeLabel}
                </text>

                {/* Proposed Off-Chain AD */}
                <text x="10" y="98" fontSize="11" fontWeight="600" fill="#065F46">
                  {fa ? 'روش پیشنهادی (پایگاه AD برون‌زنجیره‌ای)' : 'Proposed (Off-Chain AD)'}
                </text>
                <rect x="10" y="108" width="320" height="34" rx="6" fill="#E2E8F0" />
                <rect x="10" y="108" width="18" height="34" rx="6" fill="#059669" />
                <text x="38" y="129" fontSize="11" fontWeight="700" fill="#065F46">
                  {fa ? '0 بلاک · 0 KB داده آگهی روی بلاکچین' : '0 Blocks · 0 KB of Ad Data On-Chain'}
                </text>
              </svg>
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 leading-relaxed" data-testid="storage-projection-note">
              {fa ? (
                <>
                  در طول <span className="font-semibold text-slate-900">{10 * storageMultiplier} بازه ساعتی</span>، انتقال آگهی‌ها به پایگاه AD از ثبت{' '}
                  <span dir="ltr" className="font-semibold text-slate-900">
                    {scaledBlocks.toLocaleString()} blocks ({scaledSizeLabel})
                  </span>{' '}
                  داده غیرضروری دائمی روی دفترکل جلوگیری می‌کند.
                </>
              ) : (
                <>
                  Across <span className="font-semibold text-slate-900">{10 * storageMultiplier} hourly intervals</span>,
                  moving offers into the operator-maintained AD avoids{' '}
                  <span className="font-semibold text-slate-900">
                    {scaledBlocks.toLocaleString()} blocks ({scaledSizeLabel})
                  </span>{' '}
                  of unnecessary permanent ledger data.
                </>
              )}
            </div>
          </div>

          {/* Right Panel: Interactive A-PoL Raspberry Pi 2 Latency */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs font-mono text-indigo-700 font-semibold">
                  {fa ? 'سخت‌افزار لبه (3 × Raspberry Pi 2)' : 'EDGE IOT (3 × RASPBERRY PI 2)'}
                </p>
                <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-md text-[11px]" role="tablist" aria-label="Latency view mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={latencyView === 'breakdown'}
                    onClick={() => setLatencyView('breakdown')}
                    className={`px-2 py-0.5 rounded font-medium transition-all ${
                      latencyView === 'breakdown' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {fa ? 'تأخیر (ms)' : 'Step ms'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={latencyView === 'budget'}
                    onClick={() => setLatencyView('budget')}
                    className={`px-2 py-0.5 rounded font-medium transition-all ${
                      latencyView === 'budget' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {fa ? 'سهم از ۱ ساعت' : '1h Budget'}
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {latencyView === 'breakdown'
                  ? fa ? 'هزینه پردازشی رمزنگاری A-PoL' : 'A-PoL Cryptographic Execution Cost'
                  : fa ? 'سهم از پنجره معاملاتی ۱ ساعته' : 'Share of 1-Hour Trading Window'}
              </h3>

              {latencyView === 'breakdown' ? (
                <div className="space-y-5 my-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-800">
                        {fa ? 'تولید گواهی مکان (CoL)' : 'Generate Certificate of Location (CoL)'}
                      </span>
                      <span dir="ltr" className="font-mono tabular-nums font-bold text-indigo-700">{l.generateCol} ms</span>
                    </div>
                    <div dir="ltr" className="w-full h-7 bg-slate-200/80 rounded-lg overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-lg animate-bar-grow" style={{ width: '37%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-800">
                        {fa ? 'راستی‌آزمایی گواهی مکان (CoL)' : 'Verify Certificate of Location (CoL)'}
                      </span>
                      <span dir="ltr" className="font-mono tabular-nums font-bold text-slate-900">{l.verifyCol} ms</span>
                    </div>
                    <div dir="ltr" className="w-full h-7 bg-slate-200/80 rounded-lg overflow-hidden">
                      <div className="h-full bg-slate-800 rounded-lg animate-bar-grow" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 my-4">
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-800">
                        {fa
                          ? `کل پردازش A-PoL (${totalApolSec} ثانیه) در برابر ۳٬۶۰۰ ثانیه`
                          : `Combined A-PoL Compute (${totalApolSec}s) vs 3,600s Window`}
                      </span>
                      <span dir="ltr" className="font-mono font-bold text-emerald-700">{intervalSharePct}%</span>
                    </div>
                    <div dir="ltr" className="w-full h-6 bg-emerald-100 rounded-md overflow-hidden flex items-center">
                      <div className="h-full bg-indigo-600 animate-bar-grow" style={{ width: '3%' }} />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      {fa
                        ? '۹۹٫۹۳٪ از هر بازه معاملاتی ۱ ساعته به‌طور کامل برای اندازه‌گیری کنتور و تحویل فیزیکی برق آزاد می‌ماند.'
                        : '99.93% of every 1-hour trading interval remains completely free for metering and physical power delivery.'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 leading-relaxed">
              {fa ? (
                <>
                  اگرچه A-PoL حدود {totalApolSec} ثانیه پردازش روی برد ساده Raspberry Pi 2 اضافه می‌کند، این سربار در یک بازه{' '}
                  <span className="font-semibold text-slate-900">۱ ساعته (۳٬۶۰۰ ثانیه)</span> ناچیز بوده و حریم خصوصی مکان قدرتمندی فراهم می‌کند.
                </>
              ) : (
                <>
                  While A-PoL adds ~{totalApolSec} s combined compute on modest Raspberry Pi 2 devices, this overhead is
                  negligible within a <span className="font-semibold text-slate-900">1-hour (3,600 s)</span> trading
                  interval and delivers strong location privacy.
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 21: Limitations & Future Research Roadmap
  if (slideNumber === 21) {
    const roadmap = [
      {
        index: '01',
        limitation: fa ? 'فرض مقاوم‌بودن کنتور هوشمند در برابر دستکاری' : 'Tamper-Resistant Smart Meter Assumption',
        limitDetail: fa
          ? 'تسویه فعلی به قرائت‌های تزریق انرژی (EI) کنتور فیزیکی اعتماد مستقیم دارد و سخت‌افزار را نفوذناپذیر فرض می‌کند.'
          : 'Current settlement trusts Energy Injection (EI) readings directly from physical meters—assuming hardware cannot be compromised.',
        future: fa ? 'کاهش وابستگی به اعتماد سخت‌افزاری' : 'Relax Hardware Trust Assumptions',
        futureDetail: fa
          ? 'توسعه تشخیص ناهنجاری متقابل میان کنتورها و راستی‌آزمایی چندحسگری مقاوم در برابر کنتورهای مخرب.'
          : 'Develop cross-meter anomaly detection and multi-sensor verification resilient against compromised meters.',
      },
      {
        index: '02',
        limitation: fa ? 'مدل مکان ایستا برای مشارکت‌کنندگان' : 'Static Participant Location Model',
        limitDetail: fa
          ? 'گواهی‌های مکان فعلی برای پنل‌های خورشیدی پشت‌بامی و ساختمان‌های متصل به شین ثابت طراحی شده‌اند.'
          : 'Location certificates assume stationary rooftop solar and buildings attached to fixed distribution buses.',
        future: fa ? 'پشتیبانی از تحرک مشارکت‌کنندگان (خودروهای برقی)' : 'Support Participant Mobility (EVs)',
        futureDetail: fa
          ? 'بررسی اثر خودروهای برقی متحرک متصل به فیدرهای مختلف بر راستی‌آزمایی پویای A-PoL.'
          : 'Study how mobile electric vehicles connecting across different feeders impact dynamic A-PoL verification.',
      },
      {
        index: '03',
        limitation: fa ? 'مدیریت متمرکز AD و مرجع گواهی (CA)' : 'Centrally Managed AD & Certificate Authority',
        limitDetail: fa
          ? 'هم پایگاه داده آگهی (AD) و هم مرجع گواهی (CA) هنوز به نهادهای مرکزی مورد اعتماد وابسته هستند.'
          : 'Both the Advertisement Database (AD) and Certificate Authority (CA) still depend on trusted central entities.',
        future: fa ? 'غیرمتمرکزسازی کامل AD و CA' : 'Fully Decentralize AD & CA',
        futureDetail: fa
          ? 'جایگزینی نقش‌های متمرکز AD و CA با اجماع توزیع‌شده یا رمزنگاری آستانه‌ای تا هیچ کارگزار مرکزی باقی نماند.'
          : 'Replace central AD and CA roles with distributed consensus or threshold cryptography so no trusted broker remains.',
      },
    ];

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-amber-700 mb-1.5">
            {fa ? 'بخش ۸ · ارزیابی انتقادی' : 'Section 8 · Critical Evaluation'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
            {fa ? 'محدودیت‌های فعلی و مسیرهای پژوهش آینده' : 'Current Limitations & Future Research Directions'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {fa
              ? 'با وجود غیرمتمرکز بودن تسویه بازار، نویسندگان با شفافیت سه فرض باقی‌مانده را مطرح می‌کنند که مسیر پژوهش‌های نسل بعد را روشن می‌سازد.'
              : 'Even though market settlement is decentralized, the authors candidly highlight three remaining assumptions that open clear directions for next-generation smart grid research.'}
          </p>
        </div>

        <div className="space-y-3 flex-1 flex flex-col justify-center">
          {roadmap.map((row) => {
            const isSelected = focusedLimitation === row.index;
            return (
              <button
                key={row.index}
                type="button"
                onClick={() => setFocusedLimitation(row.index)}
                className={`interactive-card text-start w-full grid grid-cols-1 lg:grid-cols-11 gap-3.5 items-center rounded-xl px-4 py-3.5 border ${
                  isSelected
                    ? 'bg-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs font-semibold text-amber-700">
                    {fa ? `محدودیت ${row.index}` : `Limitation ${row.index}`}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5">{row.limitation}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{row.limitDetail}</p>
                </div>
                <div className="lg:col-span-1 flex justify-center">
                  <ArrowRight
                    className={`w-5 h-5 rotate-90 lg:rotate-0 rtl:lg:rotate-180 transition-transform duration-200 ${
                      isSelected ? 'text-emerald-700 lg:translate-x-1 rtl:lg:-translate-x-1' : 'text-slate-400'
                    }`}
                  />
                </div>
                <div
                  className={`lg:col-span-5 rounded-lg px-4 py-3 border transition-colors ${
                    isSelected ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-emerald-700">
                    {fa ? `پژوهش آینده ${row.index}` : `Future Research ${row.index}`}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-900 mt-0.5">{row.future}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{row.futureDetail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Slide 22: Executive Synthesis & Scholarly Reference
  return (
    <div className="flex flex-col justify-between h-full gap-5">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
          {fa ? 'بخش ۸ · جمع‌بندی و دستاوردها' : 'Section 8 · Conclusion & Contributions'}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2.5">
          {fa ? 'جمع‌بندی کلیدی: طراحی بلاکچین متناسب با شبکه هوشمند' : 'Key Takeaways: Designing Blockchain That Truly Fits Smart Grids'}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {fa
            ? 'کاربرد موفق بلاکچین در شبکه‌های برق مستلزم هم‌افزایی اقتصاد، فیزیک شبکه، حریم خصوصی و مقیاس‌پذیری است. برای پرش مستقیم به هر بنچمارک روی کارت آن کلیک کنید.'
            : 'Successful blockchain applications in electricity networks require harmonizing economics, grid physics, privacy, and scalability. Click any pillar card below to jump directly back to its benchmark slide.'}
        </p>
      </div>

      {/* Interactive Four-Pillar Synthesis Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            metric: fa ? '۴۱٪ سریع‌تر' : '41% Faster',
            title: fa ? 'اولویت‌بندی مقیاس‌پذیر' : 'Scalable Prioritization',
            desc: fa
              ? 'گروه‌های اعتبار و نزدیکی الکتریکی پیام هر تکرار را از ۲۵۲ به ۶۳ و زمان مذاکره را از ۱٫۱۱ به ۰٫۶۵ ثانیه می‌رسانند.'
              : 'Reputation & electrical proximity groups cut messages/iter from 252 to 63 and negotiation time from 1.11s to 0.65s.',
            color: 'text-emerald-700',
            targetSlideIdx: 17,
            targetLabel: fa ? 'مشاهده اسلاید ۱۸ ←' : 'Jump to Slide 18 →',
          },
          {
            metric: fa ? '۸۱٫۳٪− واردات' : '−81.3% Imports',
            title: fa ? 'اقتصاد آگاه از شبکه' : 'Grid-Aware Economics',
            desc: fa
              ? 'هزینه GSC مبتنی بر PTDF انرژی خورشیدی را محلی نگه داشته و رفاه مصرف‌کننده (62.73+¢) و تولیدکننده (242.64+¢) را افزایش می‌دهد.'
              : 'PTDF-based Grid Service Charges keep local solar local and boost both consumer (+62.73¢) and producer (+242.64¢) welfare.',
            color: 'text-sky-700',
            targetSlideIdx: 18,
            targetLabel: fa ? 'مشاهده اسلاید ۱۹ ←' : 'Jump to Slide 19 →',
          },
          {
            metric: fa ? '0 KB تورم آگهی' : '0 KB Ad Bloat',
            title: fa ? 'دفترکل سبک' : 'Lightweight Ledger',
            desc: fa
              ? 'پایگاه آگهی برون‌زنجیره‌ای (AD) و بهینه‌سازی محلی از ثبت ۱۶ بلاک (۳۱۴ کیلوبایت) داده اضافی در ۱۰ بازه جلوگیری می‌کنند.'
              : 'Off-chain Advertisement Database and off-chain optimization avoid 16 blocks (314 KB) of unnecessary ledger data per 10 intervals.',
            color: 'text-amber-700',
            targetSlideIdx: 19,
            targetLabel: fa ? 'مشاهده اسلاید ۲۰ ←' : 'Jump to Slide 20 →',
          },
          {
            metric: fa ? 'اثبات A-PoL' : 'A-PoL Proofs',
            title: fa ? 'حریم خصوصی قابل تأیید' : 'Verified Privacy',
            desc: fa
              ? 'گواهی مکان (CoL) و درخت مرکل موقعیت شبکه را در کمتر از ۱٫۸ ثانیه روی Raspberry Pi 2 بدون افشای هویت اثبات می‌کنند.'
              : 'Certificates of Location and Merkle trees prove grid position in <1.8s on Raspberry Pi 2 without exposing household identities.',
            color: 'text-indigo-700',
            targetSlideIdx: 15,
            targetLabel: fa ? 'مشاهده اسلاید ۱۶ ←' : 'Jump to Slide 16 →',
          },
        ].map((item, idx) => (
          <button
            key={item.targetSlideIdx}
            type="button"
            onClick={() => onNavigateSlide?.(item.targetSlideIdx)}
            className={`interactive-card animate-fade-up stagger-${idx + 1} text-start bg-slate-50 border border-slate-200 hover:border-slate-400 hover:bg-white rounded-xl p-5 flex flex-col justify-between`}
          >
            <div>
              <p className={`font-mono tabular-nums text-xl font-bold ${item.color}`}>{item.metric}</p>
              <h3 className="text-sm font-semibold text-slate-900 mt-2 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
            <p className="text-[11px] font-mono font-semibold text-slate-500 mt-3 pt-2.5 border-t border-slate-200">
              {item.targetLabel}
            </p>
          </button>
        ))}
      </div>

      {/* Scholarly Citation Card with Copy Citation Button */}
      <div className="bg-slate-900 text-white rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <BookOpen className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
          <div>
            <p className="text-xs font-mono tracking-wider text-slate-400 mb-1">
              {fa ? 'مرجع اصلی علمی' : 'PRIMARY SCHOLARLY REFERENCE'}
            </p>
            <p dir="ltr" className="text-sm font-medium leading-relaxed text-slate-100 text-left">
              Khorasany, M., Dorri, A., Razzaghi, R., &amp; Jurdak, R. (2021).{' '}
              <span className="italic">
                Lightweight blockchain framework for location-aware peer-to-peer energy trading.
              </span>{' '}
              International Journal of Electrical Power &amp; Energy Systems, 127, 106610.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyCitation}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-mono font-medium bg-slate-800 text-slate-100 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors whitespace-nowrap"
          >
            {copiedCitation ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCitation ? (fa ? 'استناد کپی شد' : 'Copied Citation') : (fa ? 'کپی استناد' : 'Copy Citation')}</span>
          </button>
          <a
            dir="ltr"
            href="https://doi.org/10.1016/j.ijepes.2020.106610"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 text-xs font-mono font-medium bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            DOI: 10.1016/j.ijepes.2020.106610
          </a>
        </div>
      </div>
    </div>
  );
};
