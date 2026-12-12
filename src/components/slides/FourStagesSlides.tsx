import React, { useState } from 'react';
import {
  CANDIDATE_PARTNERS,
  computePartnerPriorities,
  computeSettlementOutcome,
} from '../../utils/presentationLogic';
import { useLanguage } from '../../utils/i18n';

interface SlideProps {
  slideNumber: number;
}

const PARTNER_NAMES_FA: Record<string, { name: string; bus: string }> = {
  p1: { name: 'خانه خورشیدی الف', bus: 'شین ۶' },
  p2: { name: 'پنل محلی ب', bus: 'شین ۸' },
  p3: { name: 'میکروباتری معتبر پ', bus: 'شین ۱۹' },
  p4: { name: 'خورشیدی محله ت', bus: 'شین ۱۴' },
  p5: { name: 'تجاری دوردست ث', bus: 'شین ۲۸' },
  p6: { name: 'پروسومر جدید ج', bus: 'شین ۲۴' },
};

const PIPELINE_STAGES = {
  en: [
    {
      step: '01',
      name: 'Advertisement',
      sub: 'Off-chain AD posting',
      heading: 'Why Off-Chain Advertisements Matter',
      body: 'Every advertisement contains hourly price offers, available kWh, and historical reputation—valuable for discovery, yet obsolete once the hour ends.',
      bullet1Label: 'Access Control:',
      bullet1: 'All peers read offers freely; only the grid operator has write permission to maintain AD integrity.',
      bullet2Label: 'Ledger Relief:',
      bullet2: 'Keeps temporary listings off the permanent blockchain, saving 314 KB per 10 intervals.',
    },
    {
      step: '02',
      name: 'Prioritization',
      sub: 'Reputation + proximity',
      heading: 'Stage 2 Preview: Grouping Best Partners First',
      body: 'Instead of broadcasting to every peer on the feeder, each buyer ranks offers by delivery reputation and PTDF electrical proximity into Priority Groups.',
      bullet1Label: 'Traffic Reduction:',
      bullet1: 'Negotiating with Group 1 first slashes messages per iteration from 252 down to 63 (−75%).',
      bullet2Label: 'Dynamic Escalation:',
      bullet2: 'Agents move to Group 2 or 3 only when residual demand remains unfilled.',
    },
    {
      step: '03',
      name: 'Negotiation',
      sub: 'Iterative local solver',
      heading: 'Stage 3 Preview: Off-Chain Lagrangian Clearing',
      body: 'Prioritized peers exchange iterative price and quantity updates off-chain while incorporating the operator’s distance-based Grid Service Charge.',
      bullet1Label: 'Privacy Preserved:',
      bullet1: 'Private generation cost and utility curves never leave the household’s local controller.',
      bullet2Label: 'Single Commit:',
      bullet2: 'Only the final dual-signed Negotiation Transaction is written to the blockchain.',
    },
    {
      step: '04',
      name: 'Settlement',
      sub: 'LP + EI + DR contract',
      heading: 'Stage 4 Preview: Meter-Verified Settlement',
      body: 'Consumers escrow Late Payment (LP), smart meters sign physical Energy Injection (EI), and Dispute Resolution (DR) enforces exact proportional payouts.',
      bullet1Label: 'Zero Manual Arbitration:',
      bullet1: 'Shortfalls automatically refund the buyer and reduce the seller’s reputation score.',
      bullet2Label: 'Closed Loop:',
      bullet2: 'Updated reputation scores immediately feed back into the next hour’s Stage 1 AD listings.',
    },
  ],
  fa: [
    {
      step: '01',
      name: 'آگهی',
      sub: 'ثبت برون‌زنجیره‌ای در AD',
      heading: 'چرا آگهی‌های برون‌زنجیره‌ای حیاتی هستند',
      body: 'هر آگهی شامل قیمت ساعتی، مقدار kWh موجود و اعتبار تاریخی است—برای کشف همتا ارزشمند، اما پس از پایان ساعت منقضی می‌شود.',
      bullet1Label: 'کنترل دسترسی:',
      bullet1: 'همه همتایان آزادانه آگهی‌ها را می‌خوانند؛ اما برای حفظ یکپارچگی AD فقط اپراتور شبکه مجوز نوشتن دارد.',
      bullet2Label: 'کاهش بار دفترکل:',
      bullet2: 'آگهی‌های موقت را بیرون از بلاکچین نگه می‌دارد و ۳۱۴ KB در هر ۱۰ بازه صرفه‌جویی می‌کند.',
    },
    {
      step: '02',
      name: 'اولویت‌بندی',
      sub: 'اعتبار + نزدیکی الکتریکی',
      heading: 'پیش‌نمایش مرحله ۲: گروه‌بندی بهترین شرکا',
      body: 'به‌جای ارسال پیام به همه اعضای فیدر، هر خریدار پیشنهادها را بر اساس اعتبار تحویل و نزدیکی الکتریکی PTDF به گروه‌های اولویت رتبه‌بندی می‌کند.',
      bullet1Label: 'کاهش ترافیک:',
      bullet1: 'مذاکره اولیه با گروه ۱، پیام‌های هر تکرار را از ۲۵۲ به ۶۳ کاهش می‌دهد (۷۵٪−).',
      bullet2Label: 'گسترش پویا:',
      bullet2: 'تنها در صورت باقی‌ماندن تقاضای تأمین‌نشده، مذاکره به گروه ۲ یا ۳ می‌رود.',
    },
    {
      step: '03',
      name: 'مذاکره',
      sub: 'حل‌گر تکراری محلی',
      heading: 'پیش‌نمایش مرحله ۳: تسویه لاگرانژی برون‌زنجیره‌ای',
      body: 'همتایان اولویت‌دار به‌صورت برون‌زنجیره‌ای قیمت و مقدار را با لحاظ هزینه خدمات شبکه (GSC) به‌روز می‌کنند.',
      bullet1Label: 'حفظ حریم خصوصی:',
      bullet1: 'منحنی‌های هزینه تولید و مطلوبیت هرگز از کنترل‌گر محلی خانوار خارج نمی‌شوند.',
      bullet2Label: 'ثبت تک‌تراکنشی:',
      bullet2: 'فقط تراکنش نهایی مذاکره با امضای دوطرفه در بلاکچین ثبت می‌شود.',
    },
    {
      step: '04',
      name: 'تسویه',
      sub: 'قرارداد LP + EI + DR',
      heading: 'پیش‌نمایش مرحله ۴: تسویه مبتنی بر کنتور',
      body: 'مصرف‌کننده پرداخت با تأخیر (LP) را سپرده‌گذاری می‌کند، کنتور تزریق فیزیکی (EI) را امضا می‌زند و قرارداد DR پرداخت متناسب را اجرا می‌کند.',
      bullet1Label: 'بدون داوری دستی:',
      bullet1: 'در صورت کسری تحویل، مبلغ اضافه خودکار به خریدار برمی‌گردد و اعتبار فروشنده کم می‌شود.',
      bullet2Label: 'حلقه بازخورد بسته:',
      bullet2: 'امتیاز اعتبار به‌روزشده مستقیماً وارد آگهی‌های مرحله ۱ در ساعت بعد می‌شود.',
    },
  ],
} as const;

export const FourStagesSlides: React.FC<SlideProps> = ({ slideNumber }) => {
  const { lang } = useLanguage();
  const fa = lang === 'fa';

  // Slide 11: Interactive 4-stage pipeline explorer (defaults to Stage 01 focus)
  const [selectedPipelineStage, setSelectedPipelineStage] = useState<string>('01');
  // Slide 12: Interactive Reputation vs Proximity weight slider (0..100%)
  const [reputationWeightPct, setReputationWeightPct] = useState<number>(50);
  // Slide 13: Interactive Sequence Diagram Stepper (0 = All, 1..4 = specific step)
  const [seqStep, setSeqStep] = useState<number>(0);
  // Slide 14: Interactive Delivered Energy Slider (0..10 kWh -> DR Smart Contract)
  const [deliveredKwh, setDeliveredKwh] = useState<number>(10);

  if (slideNumber === 11) {
    const stageList = PIPELINE_STAGES[lang];
    const activeStage =
      stageList.find((s) => s.step === selectedPipelineStage) ?? stageList[0];

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-sky-700 mb-1.5">
            {fa ? 'بخش ۵ · چارچوب چهارمرحله‌ای (شکل ۲ مقاله)' : 'Section 5 · Four-Stage Framework (Fig. 2)'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
            {fa ? 'خط‌لوله چهارمرحله‌ای بازار و مرحله ۱: آگهی برون‌زنجیره‌ای' : 'The Four-Stage Market Pipeline & Stage 1: Off-Chain Advertisement'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {fa
              ? 'هر بازه یک‌ساعته بازار از چهار مرحله هدفمند می‌گذرد. روی هر کارت کلیک کنید تا نقش آن را ببینید؛ مرحله ۱ آگهی‌های پرحجم را در پایگاه برون‌زنجیره‌ای AD نگه می‌دارد.'
              : 'Every one-hour market interval progresses through four tightly scoped stages. Click any stage card to preview its role, with Stage 1 keeping high-volume offers inside the off-chain Advertisement Database (AD).'}
          </p>
        </div>

        {/* Interactive 4-Stage Pipeline Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Four market pipeline stages">
          {stageList.map((s) => {
            const isActive = s.step === activeStage.step;
            return (
              <button
                key={s.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedPipelineStage(s.step)}
                className={`interactive-card text-start rounded-xl px-4 py-3 border ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-semibold ${isActive ? 'text-sky-300' : 'text-slate-400'}`}>
                    {fa ? `مرحله ${s.step}` : `STAGE ${s.step}`}
                  </span>
                  {isActive && (
                    <span className="text-[11px] font-medium text-emerald-300">{fa ? 'در حال نمایش' : 'Viewing'}</span>
                  )}
                </div>
                <p className="text-sm font-semibold mt-1">{s.name}</p>
                <p className={`text-xs mt-0.5 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>{s.sub}</p>
              </button>
            );
          })}
        </div>

        {/* Stage 1 Off-Chain Advertisement Database Infographic */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg direction="ltr" viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Off-chain Advertisement Database read by peers and modified only by grid operator, keeping ads off blockchain">
              {/* Producers & Consumers */}
              <rect x="16" y="20" width="138" height="62" rx="8" fill="#ECFDF5" stroke="#047857" strokeWidth="1.5" />
              <text x="85" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">
                {fa ? 'تولیدکنندگان' : 'Producers'}
              </text>
              <text x="85" y="64" textAnchor="middle" fontSize="9.5" fill="#047857">
                {fa ? 'قیمت · kWh · اعتبار' : 'Price · kWh · Rep'}
              </text>

              <rect x="16" y="116" width="138" height="62" rx="8" fill="#F0F9FF" stroke="#0369A1" strokeWidth="1.5" />
              <text x="85" y="141" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0C4A6E">
                {fa ? 'مصرف‌کنندگان' : 'Consumers'}
              </text>
              <text x="85" y="160" textAnchor="middle" fontSize="9.5" fill="#0369A1">
                {fa ? 'تقاضا · ترجیحات' : 'Demand · Preferences'}
              </text>

              {/* Animated Arrows into AD */}
              <line x1="154" y1="51" x2="218" y2="85" stroke="#047857" strokeWidth="2.2" className="animate-flow-dash" />
              <line x1="154" y1="147" x2="218" y2="115" stroke="#0369A1" strokeWidth="2.2" className="animate-flow-dash" />
              <text x="184" y="60" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569">
                {fa ? 'خواندن / ثبت' : 'Read / Submit'}
              </text>

              {/* Advertisement Database (AD) */}
              <rect x="220" y="34" width="150" height="132" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
              <text x="295" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
                {fa ? 'پایگاه داده آگهی' : 'Advertisement'}
              </text>
              <text x="295" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                {fa ? '(AD)' : 'Database (AD)'}
              </text>
              <line x1="238" y1="90" x2="352" y2="90" stroke="#E2E8F0" strokeWidth="1" />
              <text x="295" y="110" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0369A1">
                {fa ? 'خواندن آزاد برای همه' : 'Publicly Readable'}
              </text>
              <text x="295" y="128" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#B45309">
                {fa ? 'نوشتن: فقط اپراتور شبکه' : 'Write: Grid Operator Only'}
              </text>
              <text x="295" y="149" textAnchor="middle" fontSize="8.5" fill="#64748B">
                {fa ? 'ذخیره‌سازی برون‌زنجیره‌ای' : 'OFF-CHAIN STORAGE'}
              </text>

              {/* Barrier to Blockchain */}
              <line x1="370" y1="100" x2="412" y2="100" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="391" cy="100" r="11" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
              <line x1="385" y1="94" x2="397" y2="106" stroke="#DC2626" strokeWidth="2" />

              {/* Public Blockchain */}
              <rect x="414" y="48" width="112" height="104" rx="8" fill="#0F172A" />
              <text x="470" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                {fa ? 'بلاکچین' : 'Blockchain'}
              </text>
              <text x="470" y="106" textAnchor="middle" fontSize="9" fill="#34D399">
                {fa ? 'صفر تورم آگهی' : 'Zero Ad Bloat'}
              </text>
              <text x="470" y="126" textAnchor="middle" fontSize="8.5" fill="#94A3B8">
                {fa ? 'صرفه‌جویی 314KB' : '314 KB saved / 10h'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3.5 text-sm" data-testid="pipeline-stage-detail">
            <h3 className="text-base font-semibold text-slate-900">{activeStage.heading}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeStage.body}</p>
            <div className="border-t border-slate-200 pt-3 space-y-2 text-xs text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">{activeStage.bullet1Label}</span>{' '}
                {activeStage.bullet1}
              </p>
              <p>
                <span className="font-semibold text-slate-900">{activeStage.bullet2Label}</span>{' '}
                {activeStage.bullet2}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slideNumber === 12) {
    const ranked = computePartnerPriorities(CANDIDATE_PARTNERS, reputationWeightPct / 100);
    const proximityWeightPct = 100 - reputationWeightPct;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
              {fa ? 'بخش ۵ · مرحله ۲ از ۴' : 'Section 5 · Stage 2 of 4'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-4">
              {fa ? 'اولویت‌بندی همتایان: اعتبار و نزدیکی الکتریکی' : 'Partner Prioritization: Reputation & Electrical Proximity'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              {fa ? (
                <>
                  به‌جای مذاکره همزمان با همه، هر عامل نامزدها را بر اساس <span className="font-semibold text-slate-900">اعتبار تحویل</span> و{' '}
                  <span className="font-semibold text-slate-900">نزدیکی الکتریکی</span> امتیازدهی کرده و به گروه‌های اولویت تقسیم می‌کند.
                </>
              ) : (
                <>
                  Rather than negotiating with every participant at once, each agent scores candidates by historical
                  delivery <span className="font-semibold text-slate-900">Reputation</span> and electrical{' '}
                  <span className="font-semibold text-slate-900">Proximity</span>, sorting them into Priority Groups.
                </>
              )}
            </p>

            {/* Interactive Weight Slider */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <label htmlFor="prioritization-slider" className="text-slate-800">
                  {fa ? 'وزن ترجیح مشارکت‌کننده' : 'Participant Preference Weight'}
                </label>
                <span dir="ltr" className="font-mono tabular-nums text-sky-700">
                  {fa ? `اعتبار ${reputationWeightPct}% · نزدیکی ${proximityWeightPct}%` : `Rep ${reputationWeightPct}% · Prox ${proximityWeightPct}%`}
                </span>
              </div>

              <input
                id="prioritization-slider"
                type="range"
                min={0}
                max={100}
                step={10}
                value={reputationWeightPct}
                onChange={(e) => setReputationWeightPct(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer"
              />

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setReputationWeightPct(10)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-all ${
                    reputationWeightPct <= 20
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {fa ? 'اولویت نزدیکی' : 'Proximity First'}
                </button>
                <button
                  type="button"
                  onClick={() => setReputationWeightPct(50)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-all ${
                    reputationWeightPct === 50
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {fa ? 'متعادل' : 'Balanced'}
                </button>
                <button
                  type="button"
                  onClick={() => setReputationWeightPct(90)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-all ${
                    reputationWeightPct >= 80
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {fa ? 'اولویت اعتبار' : 'Reputation First'}
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 text-xs text-slate-600">
            <span className="font-semibold text-slate-900">{fa ? 'قانون گسترش:' : 'Escalation Rule:'}</span>{' '}
            {fa
              ? 'مذاکره ابتدا با گروه اولویت ۱ انجام می‌شود و تنها در صورت نیاز به انرژی بیشتر به گروه ۲ یا ۳ می‌رود—کاهش ۷۵٪ پیام در هر تکرار.'
              : 'Negotiate with Priority Group 1 first; move to Group 2 or 3 only if additional energy is still required—cutting messages per iteration by 75%.'}
          </div>
        </div>

        {/* Live Ranked Priority Groups with Animated Score Bars */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
            <span className="text-sm font-semibold text-slate-900">
              {fa ? 'گروه‌های اولویت پویا (رتبه‌بندی زنده)' : 'Dynamic Priority Groups (Live Ranking)'}
            </span>
            <span className="text-xs font-mono text-slate-500">
              {fa ? 'ابتدا مذاکره با ۲ نفر برتر' : 'Top 2 negotiated first'}
            </span>
          </div>

          <div className="space-y-2 flex-1" data-testid="priority-ranking-list">
            {ranked.map((partner) => {
              const isGroup1 = partner.priorityGroup === 1;
              const isGroup2 = partner.priorityGroup === 2;
              const barPct = Math.max(8, Math.min(100, Math.round(partner.combinedScore)));
              const faPartner = PARTNER_NAMES_FA[partner.id];
              return (
                <div
                  key={partner.id}
                  className={`rounded-lg px-4 py-2 border transition-all duration-200 ${
                    isGroup1
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : isGroup2
                      ? 'bg-white border-slate-200'
                      : 'bg-slate-100/60 border-slate-200 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold whitespace-nowrap shrink-0 ${
                          isGroup1 ? 'text-emerald-800' : isGroup2 ? 'text-sky-700' : 'text-slate-500'
                        }`}
                      >
                        {fa ? `گروه ${partner.priorityGroup}` : `Group ${partner.priorityGroup}`}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {fa ? faPartner.name : partner.name}{' '}
                          <span className="font-normal text-xs text-slate-500">· {fa ? faPartner.bus : partner.bus}</span>
                        </p>
                        <p dir="ltr" className="text-xs text-slate-600 font-mono tabular-nums text-start">
                          {fa
                            ? `اعتبار ${partner.reputationScore} · نزدیکی ${partner.proximityScore} · ${partner.offerPriceCents.toFixed(1)}¢/kWh`
                            : `Rep ${partner.reputationScore} · Prox ${partner.proximityScore} · ${partner.offerPriceCents.toFixed(1)}¢/kWh`}
                        </p>
                      </div>
                    </div>

                    <div className="text-end shrink-0">
                      <p dir="ltr" className="font-mono tabular-nums text-sm font-bold text-slate-900">
                        {partner.combinedScore.toFixed(1)}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {isGroup1
                          ? fa ? 'فعال اکنون' : 'Active Now'
                          : isGroup2
                          ? fa ? 'آماده‌باش' : 'Standby'
                          : fa ? 'ذخیره' : 'Deferred'}
                      </p>
                    </div>
                  </div>
                  <div dir="ltr" className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden mt-1.5">
                    <div
                      className={`h-full rounded-full transition-transform duration-200 origin-left ${
                        isGroup1 ? 'bg-emerald-600' : isGroup2 ? 'bg-sky-600' : 'bg-slate-400'
                      }`}
                      style={{ transform: `scaleX(${barPct / 100})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (slideNumber === 13) {
    const showStep = (n: number) => seqStep === 0 || seqStep === n;

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-1">
              {fa ? 'بخش ۵ · مرحله ۳ از ۴' : 'Section 5 · Stage 3 of 4'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-1.5">
              {fa ? 'مرحله ۳: مذاکره گزینشی و ثبت نهایی تک‌تراکنشی' : 'Stage 3: Selective Peer Negotiation & Single Final Commit'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {fa
                ? 'همتایان پیشنهادها را با گروه اولویت ۱ به‌صورت برون‌زنجیره‌ای تکرار کرده، هزینه GSC اپراتور را لحاظ می‌کنند و تنها توافق نهایی امضاشده را در بلاکچین می‌نویسند.'
                : 'Peers iterate proposals off-chain with Priority Group 1, incorporate the operator’s GSC, and write only the final signed deal on-chain.'}
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto shrink-0" role="tablist" aria-label="Stage 3 sequence step">
            {(
              [
                [0, fa ? 'همه' : 'All'],
                [1, fa ? '۱. GSC' : '1. GSC'],
                [2, fa ? '۲. حلقه' : '2. Loop'],
                [3, fa ? '۳. امضا' : '3. Sign'],
                [4, fa ? '۴. ثبت' : '4. Commit'],
              ] as const
            ).map(([stepVal, label]) => (
              <button
                key={stepVal}
                type="button"
                role="tab"
                aria-selected={seqStep === stepVal}
                onClick={() => setSeqStep(stepVal)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  seqStep === stepVal ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Sequence Diagram */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 flex-1 min-h-0 flex flex-col justify-center">
          <svg direction="ltr" viewBox="0 0 820 264" className="w-full max-h-[264px] mx-auto" role="img" aria-label="Sequence diagram of Stage 3 Negotiation between Producer, Consumer, Grid Operator, and Public Blockchain">
            {/* Actors Header */}
            {[
              { x: 100, title: fa ? 'تولیدکننده' : 'Producer', sub: fa ? 'گروه اولویت ۱' : 'Priority Group 1', fill: '#ECFDF5', stroke: '#047857', text: '#065F46', isDark: false },
              { x: 320, title: fa ? 'مصرف‌کننده' : 'Consumer', sub: fa ? 'حل‌گر محلی' : 'Local Solver', fill: '#F0F9FF', stroke: '#0369A1', text: '#0C4A6E', isDark: false },
              { x: 540, title: fa ? 'اپراتور شبکه' : 'Grid Operator', sub: fa ? 'هزینه PTDF / GSC' : 'PTDF / GSC Fee', fill: '#FFFBEB', stroke: '#B45309', text: '#92400E', isDark: false },
              { x: 720, title: fa ? 'بلاکچین' : 'Blockchain', sub: fa ? 'دفترکل عمومی' : 'Public Ledger', fill: '#0F172A', stroke: '#0F172A', text: '#FFFFFF', isDark: true },
            ].map((actor) => (
              <g key={actor.x}>
                <rect x={actor.x - 72} y="8" width="144" height="46" rx="8" fill={actor.fill} stroke={actor.stroke} strokeWidth="1.5" />
                <text x={actor.x} y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={actor.text}>{actor.title}</text>
                <text x={actor.x} y="44" textAnchor="middle" fontSize="9.5" fill={actor.isDark ? '#94A3B8' : '#475569'}>{actor.sub}</text>
                <line x1={actor.x} y1="54" x2={actor.x} y2="252" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
              </g>
            ))}

            {/* Off-chain Iterative Loop Zone */}
            <rect x="65" y="72" width="510" height="104" rx="8" fill="#FFFFFF" fillOpacity="0.85" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="5 3" />
            <text x="320" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
              {fa ? 'بهینه‌سازی تکراری برون‌زنجیره‌ای (۰ بایت روی بلاکچین)' : 'OFF-CHAIN ITERATIVE OPTIMIZATION (0 BYTES ON BLOCKCHAIN)'}
            </text>

            {/* Step 1: Query GSC */}
            <g opacity={showStep(1) ? 1 : 0.25} className="transition-opacity duration-200">
              <line x1="320" y1="110" x2="534" y2="110" stroke="#B45309" strokeWidth="2.2" className={showStep(1) ? 'animate-flow-dash' : ''} />
              <polygon points="528,105 538,110 528,115" fill="#B45309" />
              <text x="430" y="104" textAnchor="middle" fontSize="10" fontWeight="600" fill="#92400E">
                {fa ? '۱. استعلام GSC (بر اساس مکان A-PoL)' : '1. Request GSC (via A-PoL locations)'}
              </text>
            </g>

            {/* Step 2: Bidirectional Iterative Offers */}
            <g opacity={showStep(2) ? 1 : 0.25} className="transition-opacity duration-200">
              <line x1="106" y1="144" x2="314" y2="144" stroke="#047857" strokeWidth="2.4" className={showStep(2) ? 'animate-flow-dash' : ''} />
              <polygon points="308,139 318,144 308,149" fill="#047857" />
              <polygon points="112,139 102,144 112,149" fill="#0369A1" />
              <text x="210" y="136" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F172A">
                {fa ? '۲. تبادل تکراری قیمت و مقدار kWh' : '2. Iterative Price & kWh Updates'}
              </text>
              <text x="210" y="162" textAnchor="middle" fontSize="9" fill="#64748B">
                {fa ? 'همگرایی زیرگرادیان لاگرانژی' : 'Lagrangian Sub-Gradient Convergence'}
              </text>
            </g>

            {/* Step 3: Dual Signatures */}
            <g opacity={showStep(3) ? 1 : 0.25} className="transition-opacity duration-200">
              <rect x="110" y="191" width="200" height="24" rx="4" fill={seqStep === 3 ? '#059669' : '#ECFDF5'} stroke="#059669" strokeWidth="1.4" />
              <text x="210" y="207" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={seqStep === 3 ? '#FFFFFF' : '#065F46'}>
                {fa ? '۳. امضای دوطرفه توافق نهایی' : '3. Both Parties Sign Agreement'}
              </text>
            </g>

            {/* Step 4: Single On-Chain Commit */}
            <g opacity={showStep(4) ? 1 : 0.25} className="transition-opacity duration-200">
              <line x1="310" y1="232" x2="714" y2="232" stroke="#0F172A" strokeWidth="2.8" className={showStep(4) ? 'animate-flow-dash' : ''} />
              <polygon points="706,226 718,232 706,238" fill="#0F172A" />
              <text x="515" y="224" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
                {fa ? '۴. ثبت تنها یک تراکنش نهایی مذاکره در بلاکچین' : '4. Record Single Final Negotiation Transaction On-Chain'}
              </text>
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
          <button
            type="button"
            onClick={() => setSeqStep(seqStep === 2 ? 0 : 2)}
            className={`text-start rounded-lg p-3.5 border transition-all ${
              seqStep === 2 ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-200 hover:border-slate-400'
            }`}
          >
            <p className="font-semibold text-slate-900 mb-0.5">{fa ? 'صفر تورم پیام‌های میانی' : 'Zero Intermediate Bloat'}</p>
            <p className="text-slate-600">
              {fa ? 'تمام ۱۶۳ دور همگرایی برون‌زنجیره‌ای می‌مانند—اعتبارسنج‌ها پیام‌های چانه‌زنی را ذخیره نمی‌کنند.' : 'All 163 convergence rounds stay off-chain—validators never store haggling messages.'}
            </p>
          </button>
          <button
            type="button"
            onClick={() => setSeqStep(seqStep === 1 ? 0 : 1)}
            className={`text-start rounded-lg p-3.5 border transition-all ${
              seqStep === 1 ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200 hover:border-slate-400'
            }`}
          >
            <p className="font-semibold text-slate-900 mb-0.5">{fa ? 'عدالت قیمت‌گذاری بر اساس فاصله' : 'Distance-Priced Fairness'}</p>
            <p className="text-slate-600">
              {fa ? 'اپراتور شبکه هزینه GSC را بر اساس فاصله الکتریکی پیش از نهایی‌شدن قرارداد محاسبه می‌کند.' : 'Grid Operator computes GSC from electrical distance before final terms lock.'}
            </p>
          </button>
          <button
            type="button"
            onClick={() => setSeqStep(seqStep === 4 ? 0 : 4)}
            className={`text-start rounded-lg p-3.5 border transition-all ${
              seqStep === 3 || seqStep === 4 ? 'bg-sky-50 border-sky-400' : 'bg-white border-slate-200 hover:border-slate-400'
            }`}
          >
            <p className="font-semibold text-slate-900 mb-0.5">{fa ? 'تعهد انکارناپذیر' : 'Non-Repudiable Commitment'}</p>
            <p className="text-slate-600">
              {fa ? 'امضاهای رمزنگاری دوطرفه هر دو تولیدکننده و مصرف‌کننده را به مقدار و قیمت توافقی متعهد می‌کند.' : 'Dual cryptographic signatures bind both producer and consumer to the agreed kWh and price.'}
            </p>
          </button>
        </div>
      </div>
    );
  }

  // Slide 14: Stage 4 Settlement & Interactive Dispute Resolution (DR) Smart Contract
  const outcome = computeSettlementOutcome(10, deliveredKwh, 12.0);
  const statusText = fa
    ? outcome.disputeTriggered
      ? 'تعدیل با قرارداد هوشمند DR'
      : 'تسویه کامل انجام شد'
    : outcome.statusLabel;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
            {fa ? 'بخش ۵ · مرحله ۴ از ۴' : 'Section 5 · Stage 4 of 4'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-4">
            {fa ? 'تحویل انرژی، راستی‌آزمایی و قرارداد حل اختلاف (DR)' : 'Energy Delivery, Verification & Dispute Resolution (DR)'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
            {fa
              ? 'تسویه مالی مستقیماً به تحویل فیزیکی برق تأییدشده توسط کنتورهای هوشمند گره خورده است—حذف تقلب بدون نیاز به داوری دستی.'
              : 'Financial settlement is tied directly to physical electricity delivery verified by smart meters—eliminating fraud without manual arbitration.'}
          </p>

          <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 mb-4">
            <p>
              <span className="font-semibold text-slate-900">{fa ? '۱. پرداخت با تأخیر (LP):' : '1. Late Payment (LP):'}</span>{' '}
              {fa ? 'مصرف‌کننده پرداخت متصل به تراکنش مذاکره امضاشده را قفل می‌کند.' : 'Consumer locks payment linked to the signed Negotiation Transaction.'}
            </p>
            <p>
              <span className="font-semibold text-slate-900">{fa ? '۲. تزریق انرژی (EI):' : '2. Energy Injection (EI):'}</span>{' '}
              {fa ? 'تولیدکننده برق را تزریق می‌کند و کنتور هوشمند گواهی EI را امضا و ارسال می‌نماید.' : 'Producer injects power; smart meter signs and emits metered EI proof.'}
            </p>
            <p>
              <span className="font-semibold text-slate-900">{fa ? '۳. قرارداد حل اختلاف (DR):' : '3. Dispute Resolution (DR) Contract:'}</span>{' '}
              {fa ? 'در صورت کسری تزریق، مبلغ پرداختی متناسباً تعدیل شده و امتیاز اعتبار فروشنده کاهش می‌یابد.' : 'If actual injection falls short, payout adjusts proportionally and producer reputation drops.'}
            </p>
          </div>
        </div>

        {/* Interactive Delivered Energy Slider + Presets */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <label htmlFor="delivered-kwh-slider" className="text-slate-700">
              {fa ? 'تحویل فیزیکی ثبت‌شده (توافق 10 kWh)' : 'Metered Physical Delivery (10 kWh Agreed)'}
            </label>
            <span dir="ltr" className={`font-mono tabular-nums ${outcome.disputeTriggered ? 'text-amber-700' : 'text-emerald-700'}`}>
              {deliveredKwh.toFixed(1)} / 10.0 kWh
            </span>
          </div>

          <input
            id="delivered-kwh-slider"
            type="range"
            min={0}
            max={10}
            step={1}
            value={deliveredKwh}
            onChange={(e) => setDeliveredKwh(Number(e.target.value))}
            className="w-full accent-slate-900 cursor-pointer"
          />

          <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Settlement delivery scenario">
            <button
              type="button"
              role="tab"
              aria-selected={deliveredKwh === 10}
              onClick={() => setDeliveredKwh(10)}
              className={`py-1.5 px-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap ${
                deliveredKwh === 10
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {fa ? 'کامل (10 kWh)' : 'Full (10 kWh)'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={deliveredKwh === 6}
              onClick={() => setDeliveredKwh(6)}
              className={`py-1.5 px-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap ${
                deliveredKwh === 6
                  ? 'bg-amber-700 text-white border-amber-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {fa ? 'ناقص (6 kWh)' : 'Partial (6 kWh)'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={deliveredKwh === 0}
              onClick={() => setDeliveredKwh(0)}
              className={`py-1.5 px-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap ${
                deliveredKwh === 0
                  ? 'bg-rose-700 text-white border-rose-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {fa ? 'عدم تحویل (0)' : 'Default (0 kWh)'}
            </button>
          </div>
        </div>
      </div>

      {/* Live Transaction Chain & DR Contract Execution */}
      <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="text-sm font-semibold text-slate-900">
            {fa ? 'گراف زنجیره‌ای تراکنش‌های تسویه' : 'Linked Settlement Transaction Graph'}
          </span>
          <span
            data-testid="settlement-status"
            className={`font-mono text-xs font-semibold ${
              outcome.disputeTriggered ? 'text-amber-700' : 'text-emerald-700'
            }`}
          >
            {statusText}
          </span>
        </div>

        <svg direction="ltr" viewBox="0 0 540 195" className="w-full h-auto my-3" role="img" aria-label="Linked blockchain settlement transactions: Negotiation Tx, Late Payment LP, Energy Injection EI, and Dispute Resolution DR">
          {/* Negotiation Tx */}
          <rect x="16" y="56" width="112" height="76" rx="8" fill="#0F172A" />
          <text x="72" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            {fa ? 'تراکنش مذاکره' : 'Negotiation Tx'}
          </text>
          <text x="72" y="100" textAnchor="middle" fontSize="9.5" fill="#94A3B8">10 kWh @ 12¢</text>
          <text x="72" y="116" textAnchor="middle" fontSize="8.5" fill="#34D399">
            {fa ? 'امضای دوطرفه' : 'Dual Signed'}
          </text>

          {/* Animated Branches to LP and EI */}
          <line x1="128" y1="80" x2="176" y2="48" stroke="#0369A1" strokeWidth="2.2" className="animate-flow-dash" />
          <line x1="128" y1="108" x2="176" y2="142" stroke={outcome.disputeTriggered ? '#D97706' : '#047857'} strokeWidth="2.2" className="animate-flow-dash" />

          {/* LP Tx */}
          <rect x="176" y="14" width="142" height="68" rx="8" fill="#F0F9FF" stroke="#0369A1" strokeWidth="1.8" />
          <text x="247" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0C4A6E">
            {fa ? 'پرداخت با تأخیر (LP)' : 'Late Payment (LP)'}
          </text>
          <text x="247" y="55" textAnchor="middle" fontSize="9.5" fill="#0369A1">
            {fa ? 'سپرده: 120.00¢' : 'Escrow: 120.00¢'}
          </text>
          <text x="247" y="70" textAnchor="middle" fontSize="8.5" fill="#475569">
            {fa ? 'متصل به Neg Tx' : 'Linked to Neg Tx'}
          </text>

          {/* EI Tx */}
          <rect
            x="176"
            y="108"
            width="142"
            height="68"
            rx="8"
            fill={outcome.disputeTriggered ? '#FFFBEB' : '#ECFDF5'}
            stroke={outcome.disputeTriggered ? '#B45309' : '#047857'}
            strokeWidth="1.8"
          />
          <text
            x="247"
            y="132"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={outcome.disputeTriggered ? '#92400E' : '#065F46'}
          >
            {fa ? 'تزریق انرژی (EI)' : 'Energy Injection (EI)'}
          </text>
          <text
            x="247"
            y="149"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={outcome.disputeTriggered ? '#B45309' : '#047857'}
          >
            {fa ? `تحویل: ${outcome.deliveredKwh.toFixed(1)} kWh` : `Metered: ${outcome.deliveredKwh.toFixed(1)} kWh`}
          </text>
          <text x="247" y="164" textAnchor="middle" fontSize="8.5" fill="#475569">
            {fa ? 'امضای کنتور هوشمند' : 'Smart Meter Signed'}
          </text>

          {/* Animated Convergence to Verification / DR */}
          <line x1="318" y1="48" x2="366" y2="94" stroke="#475569" strokeWidth="2.2" className="animate-flow-dash" />
          <line x1="318" y1="142" x2="366" y2="94" stroke={outcome.disputeTriggered ? '#D97706' : '#059669'} strokeWidth="2.2" className="animate-flow-dash" />

          {/* Settlement / DR Contract Box */}
          <rect
            x="366"
            y="38"
            width="158"
            height="112"
            rx="8"
            fill={outcome.disputeTriggered ? '#78350F' : '#065F46'}
          />
          <text x="445" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            {outcome.disputeTriggered
              ? fa ? 'قرارداد هوشمند DR' : 'DR Smart Contract'
              : fa ? 'تسویه تأییدشده' : 'Verified Settlement'}
          </text>
          <text x="445" y="84" textAnchor="middle" fontSize="9.5" fill="#FDE68A">
            {fa ? `پرداخت: ${outcome.finalProducerPayoutCents.toFixed(2)}¢` : `Pay: ${outcome.finalProducerPayoutCents.toFixed(2)}¢`}
          </text>
          <text x="445" y="102" textAnchor="middle" fontSize="9.5" fill="#E2E8F0">
            {fa ? `بازگشت: ${outcome.consumerRefundCents.toFixed(2)}¢` : `Refund: ${outcome.consumerRefundCents.toFixed(2)}¢`}
          </text>
          <text x="445" y="124" textAnchor="middle" fontSize="9" fontWeight="600" fill={outcome.disputeTriggered ? '#FCA5A5' : '#A7F3D0'}>
            {fa ? 'اعتبار:' : 'Reputation:'} {outcome.reputationDelta > 0 ? `+${outcome.reputationDelta}` : outcome.reputationDelta}
          </text>
        </svg>

        {/* Numeric Audit Readout */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200" data-testid="settlement-numbers">
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{fa ? 'دریافتی تولیدکننده' : 'Producer Payout'}</p>
            <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-slate-900 mt-0.5 text-start">
              {outcome.finalProducerPayoutCents.toFixed(2)}¢
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{fa ? 'بازگشت به مصرف‌کننده' : 'Consumer Refund'}</p>
            <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-sky-700 mt-0.5 text-start">
              {outcome.consumerRefundCents.toFixed(2)}¢
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{fa ? 'تغییر امتیاز اعتبار' : 'Reputation Update'}</p>
            <p
              dir="ltr"
              className={`font-mono tabular-nums text-lg font-semibold mt-0.5 text-start ${
                outcome.reputationDelta < 0 ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              {outcome.reputationDelta > 0 ? `+${outcome.reputationDelta}` : outcome.reputationDelta} {fa ? 'امتیاز' : 'pts'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
