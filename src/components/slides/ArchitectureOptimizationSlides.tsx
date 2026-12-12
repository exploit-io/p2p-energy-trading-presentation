import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BUS_PEER_OPTIONS, computeTradeCostWithGsc } from '../../utils/presentationLogic';
import { useLanguage } from '../../utils/i18n';

interface SlideProps {
  slideNumber: number;
}

const PEER_LABELS_FA: Record<string, { label: string; stress: string }> = {
  local: { label: 'خورشیدی پشت‌بام مجاور (شین ۷)', stress: 'بار محلی کم' },
  mid: { label: 'باتری همان فیدر (شین ۱۲)', stress: 'کریدور متوسط' },
  distant: { label: 'تولیدکننده فیدر دور (شین ۲۹)', stress: 'مسیر طولانی پربار' },
};

export const ArchitectureOptimizationSlides: React.FC<SlideProps> = ({ slideNumber }) => {
  const { lang } = useLanguage();
  const fa = lang === 'fa';

  // Slide 6: Interactive Dual-Layer focus
  const [layerFocus, setLayerFocus] = useState<'both' | 'info' | 'physical'>('both');
  // Slide 7: Interactive Market Role highlight
  const [activeAgentRole, setActiveAgentRole] = useState<'producers' | 'consumers' | 'prosumers'>('prosumers');
  // Slide 8: Interactive Electrical Distance / GSC Explorer
  const [selectedPeerId, setSelectedPeerId] = useState<string>('local');
  // Slide 9: Interactive Lagrangian Convergence Step + Auto-play
  const [iterationStep, setIterationStep] = useState<number>(4);
  const [isPlayingConvergence, setIsPlayingConvergence] = useState<boolean>(false);
  // Slide 10: Interactive Centralized vs Decentralized topology focus
  const [focusedCoord, setFocusedCoord] = useState<'centralized' | 'decentralized'>('decentralized');

  useEffect(() => {
    if (!isPlayingConvergence || slideNumber !== 9) return;
    const timer = window.setInterval(() => {
      setIterationStep((prev) => {
        if (prev >= 4) {
          setIsPlayingConvergence(false);
          return 4;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [isPlayingConvergence, slideNumber]);

  if (slideNumber === 6) {
    const infoOpacity = layerFocus === 'physical' ? 0.25 : 1;
    const physOpacity = layerFocus === 'info' ? 0.25 : 1;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-2">
              {fa ? 'بخش ۳ · معماری پیشنهادی (شکل ۱ مقاله)' : 'Section 3 · Proposed Architecture (Fig. 1)'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-4">
              {fa ? 'معماری دولایه: لایه اطلاعاتی و لایه فیزیکی' : 'Two-Layer Architecture: Information & Physical Layers'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              {fa
                ? 'این چارچوب هماهنگی دیجیتال بازار را به‌روشنی از تحویل فیزیکی برق تفکیک می‌کند، در حالی که هر دو را از طریق کنتورهای هوشمند همگام نگه می‌دارد.'
                : 'The framework cleanly decouples digital market coordination from physical power delivery while keeping both tightly synchronized through smart meters.'}
            </p>

            <div className="space-y-3.5">
              <button
                type="button"
                onClick={() => setLayerFocus(layerFocus === 'info' ? 'both' : 'info')}
                className={`interactive-card w-full text-start p-4 rounded-xl border ${
                  layerFocus === 'info' ? 'bg-sky-50 border-sky-400 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-sky-900">
                    {fa ? 'لایه اطلاعاتی (صفحه دیجیتال)' : 'Information Layer (Digital Plane)'}
                  </h3>
                  <span className="font-mono text-[11px] text-sky-700">
                    {layerFocus === 'info' ? (fa ? 'جداشده' : 'Isolated') : (fa ? 'کلیک برای تمرکز' : 'Click to isolate')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {fa
                    ? 'زیرساخت ارتباطی و تراکنشی برای انتشار آگهی، کشف همتایان، مذاکره قیمت و ثبت تراکنش‌های نهایی روی بلاکچین عمومی.'
                    : 'Provides communication and transaction infrastructure: advertising offers, discovering partners, negotiating prices, and recording finalized transactions on a public blockchain.'}
                </p>
              </button>
              <button
                type="button"
                onClick={() => setLayerFocus(layerFocus === 'physical' ? 'both' : 'physical')}
                className={`interactive-card w-full text-start p-4 rounded-xl border ${
                  layerFocus === 'physical' ? 'bg-emerald-50 border-emerald-400 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-emerald-900">
                    {fa ? 'لایه فیزیکی (شبکه توزیع برق)' : 'Physical Layer (Electricity Network)'}
                  </h3>
                  <span className="font-mono text-[11px] text-emerald-700">
                    {layerFocus === 'physical' ? (fa ? 'جداشده' : 'Isolated') : (fa ? 'کلیک برای تمرکز' : 'Click to isolate')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {fa
                    ? 'شبکه واقعی توزیع برق که تولیدکنندگان، مصرف‌کنندگان و کنتورهای هوشمند را متصل می‌کند. هر معامله معتبر نیازمند مسیر فیزیکی سالم است.'
                    : 'Represents the actual electricity distribution grid connecting producers, consumers, and smart meters. Every valid trade requires a physical electrical path between peers.'}
                </p>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 text-xs text-slate-500">
            {fa
              ? 'راهنمای تعاملی: روی هر کارت لایه یا تب‌های بالا کلیک کنید تا جریان دفترکل دیجیتال و فیدر فیزیکی را جداگانه ببینید.'
              : 'Interactive Tip: Click either layer card or use the top tabs to isolate digital ledger flows vs. physical feeders.'}
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <span className="text-sm font-semibold text-slate-900">
              {fa ? 'بازرس معماری لایه‌ای' : 'Layered Architecture Inspector'}
            </span>
            <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg" role="tablist" aria-label="Architecture layer focus">
              {(
                [
                  ['both', fa ? 'هر دو لایه' : 'Both Layers'],
                  ['info', fa ? 'لایه اطلاعاتی' : 'Information Layer'],
                  ['physical', fa ? 'لایه فیزیکی' : 'Physical Layer'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={layerFocus === id}
                  onClick={() => setLayerFocus(id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                    layerFocus === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <svg direction="ltr" viewBox="0 0 560 340" className="w-full h-auto my-2" role="img" aria-label="Stacked two-layer architecture diagram with Information Layer above Physical Layer">
            {/* Top Isometric-Style Information Layer */}
            <g opacity={infoOpacity} className="transition-opacity duration-200">
              <polygon points="65,35 495,35 535,145 25,145" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
              <text x="280" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
                {fa ? 'لایه اطلاعاتی' : 'INFORMATION LAYER'}
              </text>

              {/* Public Blockchain Bar */}
              <rect x="70" y="74" width="165" height="52" rx="6" fill="#0369A1" />
              <text x="152" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
                {fa ? 'بلاکچین عمومی' : 'Public Blockchain'}
              </text>
              <text x="152" y="113" textAnchor="middle" fontSize="9.5" fill="#BAE6FD">
                {fa ? 'تسویه نهایی + DR' : 'Final Settlement + DR'}
              </text>

              {/* Connecting digital signal dashes */}
              <line x1="235" y1="100" x2="255" y2="100" stroke="#0284C7" strokeWidth="1.8" className="animate-flow-dash" />
              <line x1="373" y1="100" x2="390" y2="100" stroke="#4338CA" strokeWidth="1.8" className="animate-flow-dash" />

              {/* Off-Chain AD */}
              <rect x="255" y="74" width="118" height="52" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              <text x="314" y="96" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F172A">
                {fa ? 'پایگاه آگهی AD' : 'Ad Database'}
              </text>
              <text x="314" y="113" textAnchor="middle" fontSize="9" fill="#64748B">
                {fa ? 'پیشنهاد برون‌زنجیره‌ای' : 'Off-Chain Offers'}
              </text>

              {/* Direct P2P Comms */}
              <rect x="390" y="74" width="110" height="52" rx="6" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.5" />
              <text x="445" y="96" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#312E81">
                {fa ? 'ارتباط P2P' : 'P2P Comms'}
              </text>
              <text x="445" y="113" textAnchor="middle" fontSize="9" fill="#4338CA">
                {fa ? 'A-PoL و مذاکره' : 'A-PoL & Offers'}
              </text>
            </g>

            {/* Vertical Smart Meter Bridges */}
            <g>
              {[135, 280, 425].map((x, idx) => (
                <g key={x}>
                  <line x1={x} y1="145" x2={x} y2="205" stroke="#475569" strokeWidth="1.8" className="animate-flow-dash-reverse" />
                  <rect x={x - 42} y="164" width="84" height="22" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
                  <text x={x} y="179" textAnchor="middle" fontSize="9" fontWeight="600" fill="#334155">
                    {fa ? `کنتور هوشمند ${idx + 1}` : `Smart Meter ${idx + 1}`}
                  </text>
                </g>
              ))}
            </g>

            {/* Bottom Isometric-Style Physical Layer */}
            <g opacity={physOpacity} className="transition-opacity duration-200">
              <polygon points="65,205 495,205 535,318 25,318" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" />
              <text x="280" y="230" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
                {fa ? 'لایه فیزیکی (شبکه توزیع برق)' : 'PHYSICAL LAYER (DISTRIBUTION GRID)'}
              </text>

              {/* Main Distribution Line + Animated Power Flow Overlay */}
              <line x1="90" y1="272" x2="470" y2="272" stroke="#A7F3D0" strokeWidth="6" strokeLinecap="round" />
              <line x1="90" y1="272" x2="470" y2="272" stroke="#047857" strokeWidth="3.2" strokeLinecap="round" className="animate-flow-dash" />

              {/* Physical Nodes */}
              <circle cx="135" cy="272" r="24" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
              <text x="135" y="270" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065F46">
                {fa ? 'تولیدکننده' : 'Producer'}
              </text>
              <text x="135" y="283" textAnchor="middle" fontSize="8.5" fill="#047857">
                {fa ? 'خورشیدی' : 'Solar PV'}
              </text>

              <circle cx="280" cy="272" r="24" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />
              <text x="280" y="270" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
                {fa ? 'پروسومر' : 'Prosumer'}
              </text>
              <text x="280" y="283" textAnchor="middle" fontSize="8.5" fill="#B45309">
                {fa ? 'پنل+باتری' : 'PV + Batt'}
              </text>

              <circle cx="425" cy="272" r="24" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
              <text x="425" y="270" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0C4A6E">
                {fa ? 'مصرف‌کننده' : 'Consumer'}
              </text>
              <text x="425" y="283" textAnchor="middle" fontSize="8.5" fill="#0369A1">
                {fa ? 'بار / خودرو' : 'Load / EV'}
              </text>

              {/* Electron Flow Arrows */}
              <polygon points="212,265 224,272 212,279" fill="#059669" />
              <polygon points="356,265 368,272 356,279" fill="#059669" />
            </g>
          </svg>

          <p className="text-xs text-slate-600 border-t border-slate-200 pt-3">
            <span className="font-semibold text-slate-900">{fa ? 'عنصر پیونددهنده:' : 'Bridge Element:'}</span>{' '}
            {fa
              ? 'کنتورهای هوشمند هر دو لایه را به هم وصل می‌کنند—گواهی تزریق انرژی (EI) تنها پس از ورود واقعی برق به فیدر امضا می‌شود.'
              : 'Smart meters link both planes—signing cryptographic Energy Injection (EI) records only after real electricity enters the distribution feeder.'}
          </p>
        </div>
      </div>
    );
  }

  if (slideNumber === 7) {
    const highlightConsumer = activeAgentRole === 'consumers' || activeAgentRole === 'prosumers';
    const highlightProducer = activeAgentRole === 'producers' || activeAgentRole === 'prosumers';

    return (
      <div className="flex flex-col justify-between h-full gap-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
            {fa ? 'بخش ۳ · مدل بازار' : 'Section 3 · Market Model'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2.5">
            {fa ? 'عامل‌های بازار و بیشینه‌سازی رفاه اجتماعی' : 'Market Agents & Social Welfare Maximization'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {fa
              ? 'بازار منفعت اقتصادی جمعی را بیشینه می‌کند—ترکیب سود خالص تولیدکنندگان پس از هزینه تولید و مطلوبیت مصرف‌کنندگان پس از کسر بهای برق و هزینه شبکه. روی هر نقش کلیک کنید.'
              : 'The market maximizes collective economic benefit—combining producer revenue net of generation costs and consumer satisfaction net of electricity and grid infrastructure fees. Click any agent role to inspect its contribution.'}
          </p>
        </div>

        {/* Interactive Economic Agents & Objective Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900">
                {fa ? 'شماتیک تراز رفاه اجتماعی' : 'Social Welfare Balance Schematic'}
              </h3>
              <span className="font-mono text-xs text-emerald-700 font-semibold">
                {fa
                  ? `تمرکز: ${activeAgentRole === 'producers' ? 'تولیدکنندگان (۱۴)' : activeAgentRole === 'consumers' ? 'مصرف‌کنندگان (۱۸)' : 'پروسومرها (نقش دوگانه)'}`
                  : `Focus: ${activeAgentRole === 'producers' ? 'Producers (14)' : activeAgentRole === 'consumers' ? 'Consumers (18)' : 'Prosumers (Dual Role)'}`}
              </span>
            </div>
            <svg direction="ltr" viewBox="0 0 540 250" className="w-full h-auto" role="img" aria-label="Interactive economic balance diagram showing consumer utility and producer surplus maximizing social welfare">
              {/* Consumer Block */}
              <g
                className="svg-node-interactive"
                opacity={highlightConsumer ? 1 : 0.42}
                onClick={() => setActiveAgentRole('consumers')}
              >
                <rect x="20" y="25" width="165" height="92" rx="8" fill={activeAgentRole === 'consumers' ? '#0369A1' : '#F0F9FF'} stroke="#0369A1" strokeWidth={highlightConsumer ? 2.4 : 1.5} />
                <text x="102" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeAgentRole === 'consumers' ? '#FFFFFF' : '#0C4A6E'}>
                  {fa ? 'مصرف‌کنندگان (۱۸)' : 'Consumers (18)'}
                </text>
                <text x="102" y="70" textAnchor="middle" fontSize="10" fill={activeAgentRole === 'consumers' ? '#BAE6FD' : '#0369A1'}>
                  {fa ? 'تابع مطلوبیت U(E)' : 'Utility Function U(E)'}
                </text>
                <text x="102" y="88" textAnchor="middle" fontSize="9.5" fill={activeAgentRole === 'consumers' ? '#E0F2FE' : '#475569'}>
                  {fa ? 'رضایت − هزینه برق' : 'Satisfaction − Energy Cost'}
                </text>
                <text x="102" y="103" textAnchor="middle" fontSize="9" fill={activeAgentRole === 'consumers' ? '#BAE6FD' : '#64748B'}>
                  {fa ? 'خرید از همتا یا شبکه' : 'Buys from Peers or Grid'}
                </text>
              </g>

              {/* Producer Block */}
              <g
                className="svg-node-interactive"
                opacity={highlightProducer ? 1 : 0.42}
                onClick={() => setActiveAgentRole('producers')}
              >
                <rect x="355" y="25" width="165" height="92" rx="8" fill={activeAgentRole === 'producers' ? '#047857' : '#ECFDF5'} stroke="#047857" strokeWidth={highlightProducer ? 2.4 : 1.5} />
                <text x="437" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeAgentRole === 'producers' ? '#FFFFFF' : '#065F46'}>
                  {fa ? 'تولیدکنندگان (۱۴)' : 'Producers (14)'}
                </text>
                <text x="437" y="70" textAnchor="middle" fontSize="10" fill={activeAgentRole === 'producers' ? '#A7F3D0' : '#047857'}>
                  {fa ? 'هزینه تولید C(E)' : 'Generation Cost C(E)'}
                </text>
                <text x="437" y="88" textAnchor="middle" fontSize="9.5" fill={activeAgentRole === 'producers' ? '#D1FAE5' : '#475569'}>
                  {fa ? 'درآمد فروش − هزینه' : 'Sales Revenue − Gen Cost'}
                </text>
                <text x="437" y="103" textAnchor="middle" fontSize="9" fill={activeAgentRole === 'producers' ? '#A7F3D0' : '#64748B'}>
                  {fa ? 'فروش به همتا یا شبکه' : 'Sells to Peers or Grid'}
                </text>
              </g>

              {/* Center Social Welfare Objective */}
              <line x1="185" y1="71" x2="215" y2="71" stroke="#0369A1" strokeWidth="2.2" className={highlightConsumer ? 'animate-flow-dash' : ''} />
              <line x1="355" y1="71" x2="325" y2="71" stroke="#047857" strokeWidth="2.2" className={highlightProducer ? 'animate-flow-dash' : ''} />

              <g className="svg-node-interactive" onClick={() => setActiveAgentRole('prosumers')}>
                <rect x="215" y="34" width="110" height="74" rx="8" fill="#0F172A" />
                <text x="270" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
                  {fa ? 'بیشینه‌سازی' : 'Maximize'}
                </text>
                <text x="270" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="#34D399">
                  {fa ? 'رفاه اجتماعی' : 'Social Welfare'}
                </text>
                <text x="270" y="95" textAnchor="middle" fontSize="8.5" fill="#94A3B8">Σ U(E) − Σ C(E) − GSC</text>
              </g>

              {/* Bottom Infrastructure & Grid Fallback */}
              <line x1="102" y1="117" x2="102" y2="164" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="270" y1="108" x2="270" y2="164" stroke="#B45309" strokeWidth="2" className="animate-flow-dash-slow" />
              <line x1="437" y1="117" x2="437" y2="164" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

              <rect x="30" y="166" width="215" height="62" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="137" y="191" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E293B">
                {fa ? 'پشتیبان شبکه سراسری' : 'Utility Grid Fallback'}
              </text>
              <text x="137" y="210" textAnchor="middle" fontSize="9.5" fill="#64748B">
                {fa ? 'جذب واردات و صادرات باقیمانده' : 'Absorbs residual imports/exports'}
              </text>

              <rect x="275" y="166" width="235" height="62" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <text x="392" y="191" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400E">
                {fa ? 'هزینه خدمات شبکه (GSC)' : 'Grid Service Charge (GSC)'}
              </text>
              <text x="392" y="210" textAnchor="middle" fontSize="9.5" fill="#B45309">
                {fa ? 'تعرفه استفاده از شبکه بر اساس فاصله' : 'Distance-based network usage fee'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {(
              [
                {
                  id: 'producers',
                  role: fa ? 'تولیدکنندگان' : 'Producers',
                  tag: fa ? 'درآمد − C(E)' : '−C(E) + Revenue',
                  detail: fa
                    ? 'برق را با منابع DER و هزینه حاشیه‌ای مشخص تولید کرده و مازاد را ابتدا محلی می‌فروشند تا بازده بهتری از تعرفه شبکه بگیرند.'
                    : 'Generate electricity via DERs with specific marginal generation costs; sell surplus locally first for higher returns than utility feed-in tariffs.',
                },
                {
                  id: 'consumers',
                  role: fa ? 'مصرف‌کنندگان' : 'Consumers',
                  tag: fa ? 'U(E) − قیمت − GSC' : '+U(E) − Price − GSC',
                  detail: fa
                    ? 'تمایل به پرداخت خود را با تابع مطلوبیت بیان کرده و با خرید برق پاک از همسایگان ارزان‌تر از تعرفه خرده‌فروشی صرفه‌جویی می‌کنند.'
                    : 'Express willingness-to-pay through utility functions; save money by buying clean power directly from nearby peers at rates below retail grid tariffs.',
                },
                {
                  id: 'prosumers',
                  role: fa ? 'پروسومرها' : 'Prosumers',
                  tag: fa ? 'تغییر نقش ساعتی' : 'Hourly Role Switching',
                  detail: fa
                    ? 'مشارکت‌کنندگان پویا که ساعت‌به‌ساعت نقش عوض می‌کنند—ظهر آفتابی فروشنده و عصر هنگام خریدار برق هستند.'
                    : 'Fluid participants switching roles hour by hour—acting as producers at sunny noon and consumers in the evening.',
                },
              ] as const
            ).map((card) => {
              const isSelected = activeAgentRole === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveAgentRole(card.id)}
                  className={`interactive-card text-start rounded-xl p-4 border flex-1 flex flex-col justify-center ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className={`text-base font-semibold ${isSelected ? 'text-white' : 'text-slate-900'}`}>{card.role}</h3>
                    <span dir="ltr" className={`font-mono text-[11px] ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>{card.tag}</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>{card.detail}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (slideNumber === 8) {
    const selectedPeer = BUS_PEER_OPTIONS.find((p) => p.id === selectedPeerId) ?? BUS_PEER_OPTIONS[0];
    const tradeMetrics = computeTradeCostWithGsc(10, 11.5, selectedPeer);
    const activeX = selectedPeer.id === 'local' ? 186 : selectedPeer.id === 'mid' ? 320 : 464;
    const activeStroke = selectedPeer.id === 'local' ? '#059669' : selectedPeer.id === 'mid' ? '#D97706' : '#DC2626';

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-amber-700 mb-2">
              {fa ? 'بخش ۳ · آگاهی از مکان' : 'Section 3 · Location Awareness'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3.5">
              {fa ? 'فاصله الکتریکی و هزینه خدمات شبکه (GSC)' : 'Electrical Distance & Grid Service Charge (GSC)'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              {fa ? (
                <>
                  فاصله الکتریکی از طریق <span className="font-semibold text-slate-900">ضرایب توزیع انتقال توان (PTDF)</span> برآورد می‌شود که اثر هر معامله بر جریان توان خطوط فیدر را می‌سنجد.
                </>
              ) : (
                <>
                  Electrical distance is estimated via <span className="font-semibold text-slate-900">Power Transfer Distribution Factors (PTDFs)</span>,
                  which measure how a trade affects power flow across every line in the feeder.
                </>
              )}
            </p>

            <div className="space-y-2.5 mb-4">
              <p className="text-xs font-semibold text-slate-600">
                {fa ? 'یک شریک معاملاتی برای مصرف‌کننده شین ۶ انتخاب کنید (معامله ۱۰ kWh):' : 'Select a trading partner for Consumer at Bus 6 (10 kWh trade):'}
              </p>
              {BUS_PEER_OPTIONS.map((opt) => {
                const active = opt.id === selectedPeer.id;
                const faInfo = PEER_LABELS_FA[opt.id];
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedPeerId(opt.id)}
                    className={`interactive-card w-full text-start px-4 py-3 rounded-lg border flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold">{fa ? faInfo.label : opt.label}</div>
                      <div className={`text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                        {fa
                          ? `${opt.electricalHops} گام الکتریکی · ضریب PTDF برابر ${opt.ptdfImpact.toFixed(2)}`
                          : `${opt.electricalHops} electrical ${opt.electricalHops === 1 ? 'hop' : 'hops'} · PTDF impact ${opt.ptdfImpact.toFixed(2)}`}
                      </div>
                    </div>
                    <span dir="ltr" className={`font-mono tabular-nums text-xs font-semibold shrink-0 ${active ? 'text-emerald-300' : 'text-amber-700'}`}>
                      {opt.gscCentsPerKwh.toFixed(2)}¢/kWh
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-slate-600 border-t border-slate-200 pt-3">
            <span className="font-semibold text-slate-900">
              {fa ? 'انگیزه اقتصادی به‌جای کنترل متمرکز:' : 'Economic Incentive vs. Central Control:'}
            </span>{' '}
            {fa
              ? 'هزینه GSC معاملات را از طریق سیگنال قیمت به سمت همسایگان هدایت می‌کند و نیاز به پخش بار بهینه متمرکز را کاهش می‌دهد.'
              : 'GSC steers trades locally through price signals rather than requiring centralized optimal power-flow enforcement.'}
          </p>
        </div>

        {/* Interactive Feeder Diagram & Live Cost Breakdown */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-sm font-semibold text-slate-900">
              {fa ? 'شبیه‌ساز مسیر فیدر و هزینه GSC (روی هر شین کلیک کنید)' : 'Feeder Path & GSC Cost Simulator (Click Any Bus)'}
            </span>
            <span className="font-mono text-xs font-medium text-slate-600">
              {fa ? PEER_LABELS_FA[selectedPeer.id].stress : selectedPeer.gridStressLabel}
            </span>
          </div>

          <svg direction="ltr" viewBox="0 0 540 190" className="w-full h-auto my-3" role="img" aria-label="Interactive electrical feeder showing distance from Bus 6 to selected peer bus">
            {/* Base Feeder Line */}
            <line x1="48" y1="100" x2="492" y2="100" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />

            {/* Active Highlighted Electrical Path */}
            <line
              x1="78"
              y1="100"
              x2={activeX}
              y2="100"
              stroke={activeStroke}
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Active Trade Arc with Animated Flow Label */}
            <path
              d={`M ${activeX} 72 Q ${(78 + activeX) / 2} 14 82 72`}
              fill="none"
              stroke={activeStroke}
              strokeWidth="2.6"
              className="animate-flow-dash"
            />
            <polygon points="78,74 87,67 88,77" fill={activeStroke} />
            <text
              x={(78 + activeX) / 2}
              y="32"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill={selectedPeer.id === 'local' ? '#047857' : selectedPeer.id === 'mid' ? '#B45309' : '#B91C1C'}
            >
              {fa
                ? `انتقال 10 kWh · ${selectedPeer.electricalHops} گام`
                : `10 kWh Power Transfer · ${selectedPeer.electricalHops} ${selectedPeer.electricalHops === 1 ? 'Hop' : 'Hops'}`}
            </text>

            {/* Buyer Node Bus 6 */}
            <circle cx="78" cy="100" r="24" fill="#0369A1" />
            <text x="78" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">{fa ? 'شین ۶' : 'Bus 6'}</text>
            <text x="78" y="111" textAnchor="middle" fontSize="8.5" fill="#BAE6FD">{fa ? 'خریدار' : 'Buyer'}</text>

            {/* Peer 1: Bus 7 (Clickable) */}
            <g className="svg-node-interactive" onClick={() => setSelectedPeerId('local')}>
              <circle cx="186" cy="100" r="22" fill={selectedPeer.id === 'local' ? '#047857' : '#FFFFFF'} stroke="#047857" strokeWidth="2.2" />
              <text x="186" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill={selectedPeer.id === 'local' ? '#FFFFFF' : '#065F46'}>{fa ? 'شین ۷' : 'Bus 7'}</text>
              <text x="186" y="111" textAnchor="middle" fontSize="8.5" fill={selectedPeer.id === 'local' ? '#A7F3D0' : '#047857'}>{fa ? '۱ گام' : '1 Hop'}</text>
            </g>

            {/* Peer 2: Bus 12 (Clickable) */}
            <g className="svg-node-interactive" onClick={() => setSelectedPeerId('mid')}>
              <circle cx="320" cy="100" r="22" fill={selectedPeer.id === 'mid' ? '#B45309' : '#FFFFFF'} stroke="#B45309" strokeWidth="2.2" />
              <text x="320" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill={selectedPeer.id === 'mid' ? '#FFFFFF' : '#92400E'}>{fa ? 'شین ۱۲' : 'Bus 12'}</text>
              <text x="320" y="111" textAnchor="middle" fontSize="8.5" fill={selectedPeer.id === 'mid' ? '#FDE68A' : '#B45309'}>{fa ? '۴ گام' : '4 Hops'}</text>
            </g>

            {/* Peer 3: Bus 29 (Clickable) */}
            <g className="svg-node-interactive" onClick={() => setSelectedPeerId('distant')}>
              <circle cx="464" cy="100" r="22" fill={selectedPeer.id === 'distant' ? '#B91C1C' : '#FFFFFF'} stroke="#B91C1C" strokeWidth="2.2" />
              <text x="464" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill={selectedPeer.id === 'distant' ? '#FFFFFF' : '#991B1B'}>{fa ? 'شین ۲۹' : 'Bus 29'}</text>
              <text x="464" y="111" textAnchor="middle" fontSize="8.5" fill={selectedPeer.id === 'distant' ? '#FECACA' : '#B91C1C'}>{fa ? '۹ گام' : '9 Hops'}</text>
            </g>

            {/* Bottom Distance Scale */}
            <text x="78" y="156" textAnchor="middle" fontSize="10" fill="#475569">{fa ? 'مبدأ' : 'Origin'}</text>
            <text x="186" y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857">{fa ? 'کمترین هزینه' : 'Lowest Fee'}</text>
            <text x="320" y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B45309">{fa ? 'هزینه متوسط' : 'Mid Fee'}</text>
            <text x="464" y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B91C1C">{fa ? 'بیشترین هزینه' : 'Highest Fee'}</text>
          </svg>

          {/* Computed Live Readout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200" data-testid="gsc-metrics">
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="text-xs text-slate-500">{fa ? 'بهای پایه (10 kWh)' : 'Base Energy (10 kWh)'}</p>
              <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-slate-900 mt-0.5 text-start">
                {tradeMetrics.energySubtotalCents.toFixed(2)}¢
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="text-xs text-slate-500">{fa ? 'هزینه خدمات شبکه' : 'Grid Service Charge'}</p>
              <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-amber-700 mt-0.5 text-start">
                +{tradeMetrics.gscTotalCents.toFixed(2)}¢
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="text-xs text-slate-500">{fa ? 'کل هزینه خریدار' : 'Total Buyer Cost'}</p>
              <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-sky-700 mt-0.5 text-start">
                {tradeMetrics.totalCostCents.toFixed(2)}¢
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="text-xs text-slate-500">{fa ? 'تلفات تخمینی خط' : 'Est. Line Loss'}</p>
              <p dir="ltr" className="font-mono tabular-nums text-lg font-semibold text-slate-900 mt-0.5 text-start">
                {tradeMetrics.estimatedLossKwh.toFixed(2)} kWh
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slideNumber === 9) {
    const steps = [
      {
        iter: 1,
        producerPrice: 15.2,
        consumerPrice: 8.6,
        gap: 6.6,
        desc: fa
          ? 'پیشنهادهای اولیه فاصله زیادی دارند؛ منحنی‌های هزینه و مطلوبیت خصوصی کاملاً محلی می‌مانند.'
          : 'Initial offers diverge widely; private cost & utility curves stay local.',
      },
      {
        iter: 2,
        producerPrice: 13.4,
        consumerPrice: 10.1,
        gap: 3.3,
        desc: fa
          ? 'به‌روزرسانی زیرگرادیان شکاف قیمت را بر اساس سیگنال عدم‌تطابق کاهش می‌دهد.'
          : 'Sub-gradient update narrows spread based on mismatch signal.',
      },
      {
        iter: 3,
        producerPrice: 12.1,
        consumerPrice: 11.2,
        gap: 0.9,
        desc: fa
          ? 'هر دو همتا مقادیر پیشنهادی kWh خود را به سمت نقطه تعادل تنظیم می‌کنند.'
          : 'Both peers adjust proposed kWh quantities toward equilibrium.',
      },
      {
        iter: 4,
        producerPrice: 11.6,
        consumerPrice: 11.6,
        gap: 0.0,
        desc: fa
          ? 'همگرایی حاصل شد! قیمت و مقدار بدون افشای پارامترهای خصوصی قفل می‌شوند.'
          : 'Convergence reached! Agreed price & kWh locked without revealing private parameters.',
      },
    ];
    const current = steps[iterationStep - 1];

    const handleTogglePlay = () => {
      if (isPlayingConvergence) {
        setIsPlayingConvergence(false);
      } else {
        setIterationStep(1);
        setIsPlayingConvergence(true);
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-indigo-700 mb-2">
              {fa ? 'بخش ۴ · تسویه غیرمتمرکز بازار' : 'Section 4 · Decentralized Market Settlement'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3.5">
              {fa ? 'آزادسازی لاگرانژی و همگرایی زیرگرادیان' : 'Lagrangian Relaxation & Sub-Gradient Convergence'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              {fa
                ? 'به‌جای ارسال داده‌های اقتصادی خصوصی به مرکز، هر عامل مسئله بهینه‌سازی محلی خود را حل می‌کند و تنها پیشنهادهای قیمت و مقدار انرژی را مبادله می‌نماید.'
                : 'Instead of uploading private economics to a central coordinator, each agent solves its own local optimization problem and exchanges only iterative price and energy proposals.'}
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 mb-4">
              <p className="text-xs font-semibold text-slate-600">
                {fa ? 'چه داده‌ای خصوصی می‌ماند و چه داده‌ای مبادله می‌شود' : 'What Stays Private vs. Shared'}
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="font-semibold text-rose-800 mb-1">{fa ? 'کاملاً محلی و محرمانه' : 'Kept Strictly Local'}</p>
                  <ul className="space-y-1 text-slate-600">
                    <li>• {fa ? 'هزینه تولید فردی' : 'Individual generation cost'}</li>
                    <li>• {fa ? 'منحنی مطلوبیت مصرف' : 'Consumption utility curve'}</li>
                    <li>• {fa ? 'مرزهای آسایش داخلی' : 'Internal comfort bounds'}</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-emerald-800 mb-1">{fa ? 'مبادله تکراری' : 'Exchanged Iteratively'}</p>
                  <ul className="space-y-1 text-slate-600">
                    <li>• {fa ? 'قیمت پیشنهادی (λ)' : 'Proposed trade price (λ)'}</li>
                    <li>• {fa ? 'انرژی پیشنهادی (kWh)' : 'Proposed energy (kWh)'}</li>
                    <li>• {fa ? 'آمادگی همگرایی' : 'Convergence readiness'}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3.5">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="lagrangian-step" className="text-xs font-semibold text-slate-700">
                {fa ? `تکرار مذاکره: دور ${current.iter} از ۴` : `Negotiation Iteration: Round ${current.iter} of 4`}
              </label>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100 transition-colors whitespace-nowrap"
              >
                {isPlayingConvergence ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlayingConvergence ? (fa ? 'توقف' : 'Pause') : (fa ? 'پخش همگرایی' : 'Play Convergence')}</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setIsPlayingConvergence(false);
                    setIterationStep(n);
                  }}
                  className={`flex-1 py-2 text-xs font-mono font-semibold rounded-lg border transition-all ${
                    iterationStep === n
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {fa ? `دور ${n}` : `Iter ${n}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Convergence SVG Plot */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-sm font-semibold text-slate-900">
              {fa ? 'منحنی همگرایی تکراری قیمت' : 'Iterative Price Convergence Curve'}
            </span>
            <span dir="ltr" className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
              {fa ? `شکاف: ${current.gap.toFixed(1)} ¢/kWh` : `Spread: ${current.gap.toFixed(1)} ¢/kWh`}
            </span>
          </div>

          <svg direction="ltr" viewBox="0 0 540 245" className="w-full h-auto my-3" role="img" aria-label="Producer ask price and consumer bid price converging to market equilibrium over iterations">
            {/* Axes */}
            <line x1="60" y1="25" x2="60" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="60" y1="205" x2="500" y2="205" stroke="#94A3B8" strokeWidth="1.5" />

            {/* Horizontal Grid Lines */}
            {[
              { y: 40, label: '16¢' },
              { y: 95, label: '13¢' },
              { y: 150, label: '10¢' },
              { y: 205, label: '7¢' },
            ].map((tick) => (
              <g key={tick.label}>
                <line x1="60" y1={tick.y} x2="500" y2={tick.y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                <text x="48" y={tick.y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono">
                  {tick.label}
                </text>
              </g>
            ))}

            {/* Equilibrium Line */}
            <line x1="60" y1="121" x2="500" y2="121" stroke="#059669" strokeWidth="1.2" strokeDasharray="6 4" />
            <text x="494" y="114" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#047857">
              {fa ? 'تعادل 11.6¢' : 'Equilibrium 11.6¢'}
            </text>

            {/* Producer Ask Curve */}
            <polyline
              fill="none"
              stroke="#047857"
              strokeWidth="2.8"
              points={steps
                .slice(0, iterationStep)
                .map((s, idx) => `${100 + idx * 120},${205 - (s.producerPrice - 7) * 18.3}`)
                .join(' ')}
            />

            {/* Consumer Bid Curve */}
            <polyline
              fill="none"
              stroke="#0369A1"
              strokeWidth="2.8"
              points={steps
                .slice(0, iterationStep)
                .map((s, idx) => `${100 + idx * 120},${205 - (s.consumerPrice - 7) * 18.3}`)
                .join(' ')}
            />

            {/* Clickable Points & Spread Gap Connector */}
            {steps.map((s, idx) => {
              const visible = s.iter <= iterationStep;
              const x = 100 + idx * 120;
              const py = 205 - (s.producerPrice - 7) * 18.3;
              const cy = 205 - (s.consumerPrice - 7) * 18.3;
              const isCurrent = s.iter === iterationStep;
              return (
                <g
                  key={s.iter}
                  className="svg-node-interactive"
                  opacity={visible ? 1 : 0.25}
                  onClick={() => {
                    setIsPlayingConvergence(false);
                    setIterationStep(s.iter);
                  }}
                >
                  {isCurrent && s.gap > 0 && (
                    <line x1={x} y1={py} x2={x} y2={cy} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
                  )}
                  <circle cx={x} cy={py} r={isCurrent ? 7.5 : 6} fill="#047857" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx={x} cy={cy} r={isCurrent ? 7.5 : 6} fill="#0369A1" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={x} y="226" textAnchor="middle" fontSize="10" fontWeight={isCurrent ? '700' : '400'} fill={isCurrent ? '#0F172A' : '#475569'}>
                    {fa ? `دور ${s.iter}` : `Iter ${s.iter}`}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <p className="text-slate-700 font-medium">{current.desc}</p>
            <div dir="ltr" className="flex items-center gap-4 font-mono tabular-nums whitespace-nowrap shrink-0">
              <span className="text-emerald-700">{fa ? 'فروش:' : 'Ask:'} {current.producerPrice.toFixed(1)}¢</span>
              <span className="text-sky-700">{fa ? 'خرید:' : 'Bid:'} {current.consumerPrice.toFixed(1)}¢</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 10: Centralized vs Decentralized Coordination (Interactive Comparison)
  return (
    <div className="flex flex-col justify-between h-full gap-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-sky-700 mb-2">
            {fa ? 'بخش ۴ · مقایسه هماهنگی' : 'Section 4 · Coordination Comparison'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
            {fa ? 'تسویه متمرکز بازار در برابر همگرایی غیرمتمرکز همتایان' : 'Centralized Market Clearing vs. Decentralized Peer Convergence'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {fa
              ? 'انتقال بهینه‌سازی از یک مرجع مرکزی به حل‌گرهای محلی همتایان، حریم خصوصی خانوار را حفظ کرده و گلوگاه‌های پردازشی را برطرف می‌کند. روی هر توپولوژی کلیک کنید.'
              : 'Moving optimization from a single central authority to local peer solvers preserves household privacy and eliminates computational bottlenecks. Click either topology to inspect its live data flow.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        {/* Centralized Model */}
        <button
          type="button"
          onClick={() => setFocusedCoord('centralized')}
          className={`interactive-card text-start rounded-xl p-6 border flex flex-col justify-between ${
            focusedCoord === 'centralized'
              ? 'bg-white border-rose-400 shadow-md'
              : 'bg-white border-slate-200 opacity-85 hover:opacity-100'
          }`}
        >
          <div className="w-full">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-mono tracking-wider text-slate-500">
                {fa ? 'رویکرد سنتی' : 'TRADITIONAL APPROACH'}
              </p>
              {focusedCoord === 'centralized' && (
                <span className="text-xs font-mono font-semibold text-rose-700">{fa ? 'در حال بررسی' : 'Inspecting'}</span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              {fa ? 'اپراتور متمرکز بازار' : 'Centralized Market Operator'}
            </h3>

            <svg direction="ltr" viewBox="0 0 360 150" className="w-full h-36 bg-slate-50 rounded-lg border border-slate-100 mb-4" role="img" aria-label="Centralized star topology sending all private household data to one operator">
              {[50, 125, 235, 310].map((x) => (
                <g key={x}>
                  <line
                    x1={x}
                    y1="122"
                    x2="180"
                    y2="48"
                    stroke={focusedCoord === 'centralized' ? '#E11D48' : '#94A3B8'}
                    strokeWidth={focusedCoord === 'centralized' ? 2 : 1.5}
                    className={focusedCoord === 'centralized' ? 'animate-flow-dash' : ''}
                    strokeDasharray="3 3"
                  />
                  <circle cx={x} cy="122" r="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
                  <text x={x} y="126" textAnchor="middle" fontSize="9" fontWeight="600" fill="#334155">
                    {fa ? 'همتا' : 'Peer'}
                  </text>
                </g>
              ))}
              <rect x="110" y="18" width="140" height="44" rx="6" fill="#1E293B" />
              <text x="180" y="38" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
                {fa ? 'اپراتور مرکزی' : 'Central Operator'}
              </text>
              <text x="180" y="53" textAnchor="middle" fontSize="8.5" fill="#FCA5A5">
                {fa ? 'جمع‌آوری کل داده‌های خصوصی' : 'Collects All Private Data'}
              </text>
            </svg>

            <ul className="space-y-2 text-sm text-slate-600">
              <li>• {fa ? 'هر خانوار مجبور به افشای توابع هزینه و مطلوبیت خصوصی است' : 'Requires every household to disclose private cost & utility functions'}</li>
              <li>• {fa ? 'نقطه واحد شکست محاسباتی و انحصار حاکمیتی' : 'Single point of computational failure and governance control'}</li>
              <li>• {fa ? 'مقیاس‌پذیری دشوار با هزاران کنتور هوشمند در هر ساعت' : 'Hard to scale as thousands of smart meters update hourly'}</li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-rose-700 w-full">
            {fa ? 'مصالحه: حریم خصوصی پایین · وابستگی شدید به مرکز' : 'Tradeoff: Low Privacy · High Central Dependency'}
          </div>
        </button>

        {/* Decentralized Model */}
        <button
          type="button"
          onClick={() => setFocusedCoord('decentralized')}
          className={`interactive-card text-start rounded-xl p-6 border flex flex-col justify-between ${
            focusedCoord === 'decentralized'
              ? 'bg-slate-50 border-emerald-500 shadow-md'
              : 'bg-slate-50 border-emerald-200 opacity-85 hover:opacity-100'
          }`}
        >
          <div className="w-full">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-mono tracking-wider text-emerald-700">
                {fa ? 'چارچوب پیشنهادی' : 'PROPOSED FRAMEWORK'}
              </p>
              {focusedCoord === 'decentralized' && (
                <span className="text-xs font-mono font-semibold text-emerald-700">{fa ? 'در حال بررسی' : 'Inspecting'}</span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              {fa ? 'بهینه‌سازی محلی غیرمتمرکز' : 'Decentralized Local Optimization'}
            </h3>

            <svg direction="ltr" viewBox="0 0 360 150" className="w-full h-36 bg-white rounded-lg border border-emerald-100 mb-4" role="img" aria-label="Decentralized local solver peers exchanging only price and quantity updates">
              <line x1="75" y1="75" x2="180" y2="40" stroke="#059669" strokeWidth="2.2" className={focusedCoord === 'decentralized' ? 'animate-flow-dash' : ''} />
              <line x1="180" y1="40" x2="285" y2="75" stroke="#059669" strokeWidth="2.2" className={focusedCoord === 'decentralized' ? 'animate-flow-dash' : ''} />
              <line x1="75" y1="75" x2="180" y2="112" stroke="#0284C7" strokeWidth="2.2" className={focusedCoord === 'decentralized' ? 'animate-flow-dash-reverse' : ''} />
              <line x1="180" y1="112" x2="285" y2="75" stroke="#0284C7" strokeWidth="2.2" className={focusedCoord === 'decentralized' ? 'animate-flow-dash-reverse' : ''} />
              {[
                { x: 75, y: 75, label: fa ? 'حل‌گر A' : 'Solver A', fill: '#047857' },
                { x: 180, y: 40, label: fa ? 'حل‌گر B' : 'Solver B', fill: '#0369A1' },
                { x: 285, y: 75, label: fa ? 'حل‌گر C' : 'Solver C', fill: '#047857' },
                { x: 180, y: 112, label: fa ? 'حل‌گر D' : 'Solver D', fill: '#0369A1' },
              ].map((n) => (
                <g key={n.label}>
                  <rect x={n.x - 36} y={n.y - 16} width="72" height="32" rx="6" fill={n.fill} />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#FFFFFF">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>

            <ul className="space-y-2 text-sm text-slate-700">
              <li>• {fa ? 'هر عامل زیرمسئله محلی خود را با حفظ کامل پارامترهای خصوصی حل می‌کند' : 'Each agent solves its own local sub-problem with private parameters intact'}</li>
              <li>• {fa ? 'تنها قیمت‌های پیشنهادی و مقادیر kWh با همتایان دارای اولویت مبادله می‌شود' : 'Exchanges only candidate prices and kWh quantities with prioritized peers'}</li>
              <li>• {fa ? 'بدون کارگزار مرکزی میان پروسومرهای خودمختار به‌طور طبیعی مقیاس می‌گیرد' : 'Scales naturally across autonomous prosumers without a central broker'}</li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-200 text-xs font-medium text-emerald-800 w-full">
            {fa ? 'مزیت: حریم خصوصی قوی · مقیاس‌پذیری خودمختار' : 'Advantage: Strong Privacy · Autonomous Scalability'}
          </div>
        </button>
      </div>
    </div>
  );
};
