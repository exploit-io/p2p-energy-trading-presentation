import React, { useEffect, useState } from 'react';
import { Lock, MapPin, ShieldCheck, Cpu, ArrowRight, BookOpen, Play, Pause, Copy, Check } from 'lucide-react';
import { PAPER_BENCHMARKS, computeBenchmarkDeltas } from '../../utils/presentationLogic';

interface SlideProps {
  slideNumber: number;
  onNavigateSlide?: (slideIndex: number) => void;
}

const CITATION_TEXT =
  'Khorasany, M., Dorri, A., Razzaghi, R., & Jurdak, R. (2021). Lightweight blockchain framework for location-aware peer-to-peer energy trading. International Journal of Electrical Power & Energy Systems, 127, 106610. https://doi.org/10.1016/j.ijepes.2020.106610';

export const ApolResultsConclusionSlides: React.FC<SlideProps> = ({ slideNumber, onNavigateSlide }) => {
  // Slide 15: Interactive Privacy Paradox focus
  const [privacyFocus, setPrivacyFocus] = useState<'location' | 'bridge' | 'identity'>('bridge');
  // Slide 16: Interactive A-PoL 4-step protocol stepper + Play/Pause + Active Merkle PK
  const [apolStep, setApolStep] = useState<number>(1);
  const [isPlayingApol, setIsPlayingApol] = useState<boolean>(false);
  const [activeMerkleLeaf, setActiveMerkleLeaf] = useState<number>(1);
  // Slide 17: Interactive IEEE 33-Bus filter & inspected bus
  const [busFilter, setBusFilter] = useState<'all' | 'producer' | 'consumer'>('all');
  const [selectedBusInfo, setSelectedBusInfo] = useState<string>(
    '32 active peers distributed across feeder buses (Bus 1 serves as slack substation connection to the utility grid).'
  );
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
            Section 6 · Anonymous Proof of Location (A-PoL)
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
            The Privacy Paradox: Proving Grid Location Without Exposing Identity
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Location-aware trading introduces a direct conflict between fair grid pricing and household privacy.
            Click each pillar below to inspect how A-PoL resolves both constraints simultaneously.
          </p>
        </div>

        {/* Interactive Visual Tension & Resolution Infographic */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-5 flex-1 items-stretch">
          <button
            type="button"
            onClick={() => setPrivacyFocus('location')}
            className={`interactive-card text-left lg:col-span-4 rounded-xl p-6 border flex flex-col justify-between ${
              privacyFocus === 'location'
                ? 'bg-amber-50 border-amber-400 shadow-md'
                : 'bg-amber-50/70 border-amber-200 hover:border-amber-300'
            }`}
          >
            <div>
              <MapPin className="w-6 h-6 text-amber-700 mb-3" />
              <p className="text-xs font-mono uppercase text-amber-800 font-semibold mb-1">Requirement A</p>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Verified Electrical Location</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                The Grid Service Charge (GSC) depends on true electrical distance between peers. Without location
                verification, a distant seller could fake a nearby bus address to evade grid charges.
              </p>
            </div>
            <p className="text-xs font-medium text-amber-900 border-t border-amber-200 pt-3 mt-4 w-full">
              {privacyFocus === 'location'
                ? 'Threat blocked: Prevents bus-spoofing & GSC fee evasion'
                : 'Market needs: Trustworthy bus location proof'}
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
              <p className="text-xs font-mono uppercase tracking-wider text-indigo-300 mb-1">A-PoL Bridge</p>
              <h3 className="font-display text-xl font-semibold mb-2">Certificate of Location (CoL)</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Separates <span className="text-white font-semibold">where</span> a meter connects from{' '}
                <span className="text-white font-semibold">who</span> owns the household.
              </p>
            </div>
            <div className="border-t border-slate-700 pt-3 mt-4 text-xs font-mono text-emerald-300 w-full">
              {privacyFocus === 'bridge'
                ? 'Active: Blind CA + Merkle CoL Verification'
                : 'Location = Verified · Identity = Hidden'}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPrivacyFocus('identity')}
            className={`interactive-card text-left lg:col-span-4 rounded-xl p-6 border flex flex-col justify-between ${
              privacyFocus === 'identity'
                ? 'bg-indigo-50 border-indigo-400 shadow-md'
                : 'bg-indigo-50/70 border-indigo-200 hover:border-indigo-300'
            }`}
          >
            <div>
              <Lock className="w-6 h-6 text-indigo-700 mb-3" />
              <p className="text-xs font-mono uppercase text-indigo-800 font-semibold mb-1">Requirement B</p>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Household Identity Privacy</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Publicly revealing a household’s real identity alongside hourly energy profiles leaks sensitive
                behavioral data—such as occupancy schedules, appliance usage, and EV charging habits.
              </p>
            </div>
            <p className="text-xs font-medium text-indigo-900 border-t border-indigo-200 pt-3 mt-4 w-full">
              {privacyFocus === 'identity'
                ? 'Threat blocked: Prevents behavioral & occupancy profiling'
                : 'Household needs: Unlinkable anonymous participation'}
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
        title: 'Installation & Key Registration',
        desc: 'During installation, each smart meter receives cryptographic keys. The energy company / Certificate Authority (CA) securely stores the mapping between the meter’s public key and its true physical grid location.',
        highlight: 'CA knows real key ↔ location binding',
      },
      {
        num: 2,
        title: 'Peer Verifier Selection',
        desc: 'When a smart meter needs to prove its electrical location for trading, it selects another registered smart meter on the network to act as an independent Verifier.',
        highlight: 'Requester → Peer Verifier handshake',
      },
      {
        num: 3,
        title: 'Blind Authenticity Check with CA',
        desc: 'The Verifier asks the CA whether the requesting meter is genuine. Crucially, the CA confirms validity WITHOUT disclosing the requester’s real location or identity to the Verifier.',
        highlight: 'Zero location leakage to Verifier',
      },
      {
        num: 4,
        title: 'Signed CoL & Merkle Tree Proof',
        desc: 'The Verifier signs a Certificate of Location (CoL). Using a Merkle tree containing multiple public keys, the participant proves ownership of a valid CoL to trading peers without exposing identifying details.',
        highlight: 'Verifiable location + anonymous identity',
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
                Section 6 · Cryptographic Protocol
              </p>
              <button
                type="button"
                onClick={handleToggleApolPlay}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100 transition-colors whitespace-nowrap"
              >
                {isPlayingApol ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlayingApol ? 'Pause' : 'Play Protocol'}</span>
              </button>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
              Inside A-PoL: Smart Meters, Blind CA &amp; Merkle Trees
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
                    className={`w-full text-left px-4 py-2.5 rounded-lg border transition-all ${
                      isCurrent
                        ? 'bg-indigo-950 text-white border-indigo-950 shadow-sm'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">
                        0{s.num}. {s.title}
                      </span>
                      {isCurrent && <span className="text-[11px] font-mono text-indigo-300">Active</span>}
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
            <span className="text-sm font-semibold text-slate-900">A-PoL Handshake &amp; Merkle Tree (Click PK Leaves)</span>
            <span className="font-mono text-xs text-indigo-700 font-semibold">Step {apolStep} / 4</span>
          </div>

          <svg viewBox="0 0 540 285" className="w-full h-auto my-2" role="img" aria-label="A-PoL cryptographic protocol showing Requesting Smart Meter, Peer Verifier, Certificate Authority, and interactive Merkle Tree">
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
            <text x="98" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E1B4B">Requester Meter</text>
            <text x="98" y="68" textAnchor="middle" fontSize="9.5" fill="#4338CA">Holds Key Pair</text>
            <text x="98" y="83" textAnchor="middle" fontSize="8.5" fill="#64748B">Wants Anonymous CoL</text>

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
            <text x="442" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0C4A6E">Peer Verifier</text>
            <text x="442" y="68" textAnchor="middle" fontSize="9.5" fill="#0369A1">Registered Meter</text>
            <text x="442" y="83" textAnchor="middle" fontSize="8.5" fill="#64748B">Signs CoL Blindly</text>

            {/* Entity 3: Certificate Authority */}
            <rect
              x="194"
              y="112"
              width="152"
              height="64"
              rx="8"
              fill={apolStep === 1 || apolStep === 3 ? '#0F172A' : '#1E293B'}
            />
            <text x="270" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Certificate Authority</text>
            <text x="270" y="155" textAnchor="middle" fontSize="9" fill="#A5B4FC">Validates Genuine Meter</text>
            <text x="270" y="168" textAnchor="middle" fontSize="8" fill="#94A3B8">Never Leaks Real Location</text>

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
              Request CoL Verification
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
              Genuine? Yes (Blind)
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
            <text x="64" y="216" fontSize="10" fontWeight="700" fill="#312E81">
              MERKLE TREE OF PUBLIC KEYS (ROTATE PSEUDONYM LEAF BELOW)
            </text>

            {/* Merkle Root -> Branches -> Clickable Leaves */}
            <rect x="220" y="222" width="100" height="20" rx="4" fill="#4338CA" />
            <text x="270" y="235" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#FFFFFF" fontFamily="IBM Plex Mono">
              Merkle Root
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
            Active Pseudonym <span className="font-mono font-semibold text-emerald-700">PK_{activeMerkleLeaf + 1}</span>{' '}
            verifies cleanly against the shared Merkle Root—letting the peer rotate keys across trading hours without
            linking trades to its real identity.
          </p>
        </div>
      </div>
    );
  }

  // Slide 17: Experimental Testbed (Interactive IEEE 33-Bus & Raspberry Pi 2)
  if (slideNumber === 17) {
    const isNodeVisible = (role: 'producer' | 'consumer') => busFilter === 'all' || busFilter === role;

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-sky-700 mb-1.5">
            Section 7 · Experimental Setup
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
            Evaluation Testbed: IEEE 33-Bus Feeder &amp; Raspberry Pi 2 Nodes
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            The authors validated market economics and blockchain overhead together on a standard distribution feeder
            paired with real resource-constrained smart grid hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Interactive IEEE 33-Bus Schematic */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <span className="text-sm font-semibold text-slate-900">IEEE 33-Bus Radial Network (Click Any Bus)</span>
              <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-md text-[11px]" role="tablist" aria-label="Filter feeder buses">
                {(
                  [
                    ['all', 'All (32)'],
                    ['producer', '14 Producers'],
                    ['consumer', '18 Consumers'],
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

            <svg viewBox="0 0 600 220" className="w-full max-h-[250px] my-1.5" role="img" aria-label="Interactive IEEE 33-bus radial feeder schematic showing main substation, 14 solar producers, and 18 consumers across four lateral branches">
              {/* Substation Bus 1 */}
              <g
                className="svg-node-interactive"
                onClick={() =>
                  setSelectedBusInfo('Bus 1 (Slack Substation): Connects the 32-peer local feeder to the upstream utility grid for residual imports and exports.')
                }
              >
                <rect x="18" y="92" width="58" height="36" rx="6" fill="#0F172A" />
                <text x="47" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">Bus 1</text>
                <text x="47" y="121" textAnchor="middle" fontSize="8" fill="#94A3B8">Grid Sub</text>
              </g>

              {/* Main Backbone Bus 1 -> 18 */}
              <line x1="76" y1="110" x2="560" y2="110" stroke="#475569" strokeWidth="2.5" />
              <line x1="76" y1="110" x2="560" y2="110" stroke="#059669" strokeOpacity="0.45" strokeWidth="2.5" className="animate-flow-dash-slow" />

              {/* Lateral Branch 1 (Bus 2 -> 19..22) */}
              <polyline points="115,110 115,44 260,44" fill="none" stroke="#64748B" strokeWidth="2" />
              {/* Lateral Branch 2 (Bus 3 -> 23..25) */}
              <polyline points="160,110 160,176 285,176" fill="none" stroke="#64748B" strokeWidth="2" />
              {/* Lateral Branch 3 (Bus 6 -> 26..33) */}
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
                    onClick={() =>
                      setSelectedBusInfo(
                        `Bus ${busNum} (Main Feeder Backbone · ${isProducer ? 'Solar Producer' : 'Household Consumer'}): Participates in local PTDF-priced P2P trades with nearby buses.`
                      )
                    }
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
                    onClick={() =>
                      setSelectedBusInfo(
                        `Bus ${busNum} (Upper Lateral Branch 1 · ${isProducer ? 'Solar Producer' : 'Household Consumer'}): Low GSC when trading along Lateral 1; higher GSC to distant feeders.`
                      )
                    }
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
                    onClick={() =>
                      setSelectedBusInfo(
                        `Bus ${busNum} (Lower-Left Lateral Branch 2 · ${isProducer ? 'Solar Producer' : 'Household Consumer'}): Connected through Bus 3 junction with distance-weighted PTDF fees.`
                      )
                    }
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
                    onClick={() =>
                      setSelectedBusInfo(
                        `Bus ${busNum} (Lower-Right Lateral Branch 3 · ${isProducer ? 'Solar Producer' : 'Household Consumer'}): Downstream feeder peer incentivized to trade with adjacent buses.`
                      )
                    }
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
              {selectedBusInfo}
            </p>
          </div>

          {/* Software & Hardware Stack */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 flex flex-col justify-center">
              <p className="text-xs font-mono text-slate-400 mb-0.5">Market Layer</p>
              <h3 className="text-sm font-semibold text-slate-900">MATLAB Simulation</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Executes decentralized Lagrangian optimization, PTDF electrical distance, GSC pricing, and 1-hour
                market intervals.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 flex flex-col justify-center">
              <p className="text-xs font-mono text-slate-400 mb-0.5">Ledger Layer</p>
              <h3 className="text-sm font-semibold text-slate-900">Java Blockchain Engine</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Implements block validation, linked LP/EI settlement verification, Merkle proofs, and storage
                benchmarks.
              </p>
            </div>
            <div className="bg-slate-900 text-white rounded-xl p-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-xs font-mono text-emerald-400">Edge IoT Hardware</p>
                <Cpu className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-sm font-semibold">3 × Raspberry Pi 2 Devices</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Measures realistic A-PoL certificate generation and verification latency on resource-constrained smart
                grid hardware.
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
        label: 'Communications per Iteration',
        unit: 'msgs / iter',
        withoutVal: n.commsWithoutPrioritization,
        withVal: n.commsWithPrioritization,
        reduction: `${deltas.commsReductionPct}% reduction`,
        insight: 'Grouping partners by reputation & proximity eliminates 3 out of 4 simultaneous negotiation messages.',
      },
      iterations: {
        label: 'Iterations to Convergence',
        unit: 'iterations',
        withoutVal: n.iterationsWithoutPrioritization,
        withVal: n.iterationsWithPrioritization,
        reduction: `${deltas.iterationsReductionPct}% fewer cycles`,
        insight: 'Focusing on preferred peers lets Lagrangian updates stabilize significantly faster.',
      },
      time: {
        label: 'Total Negotiation Time',
        unit: 'seconds',
        withoutVal: n.timeWithoutPrioritizationSec,
        withVal: n.timeWithPrioritizationSec,
        reduction: `~${deltas.timeReductionPct}% faster`,
        insight: 'Market clearing drops from 1.11 seconds down to 0.65 seconds—leaving ample room inside 1-hour intervals.',
      },
    }[negMetric];

    const withWidthPct = Math.round((metricConfig.withVal / metricConfig.withoutVal) * 100);

    return (
      <div className="flex flex-col justify-between h-full gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
              Section 7 · Result 1: Scalability &amp; Speed
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              Prioritization Slashes Negotiation Overhead by Up to 75%
            </h2>
          </div>

          {/* Metric Selector Tabs */}
          <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto" role="tablist" aria-label="Negotiation benchmark metric">
            {(
              [
                ['comms', 'Messages / Iter'],
                ['iterations', 'Iterations'],
                ['time', 'Time (sec)'],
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
              <p className="text-xs text-slate-500">IEEE 33-Bus Network · 32 Market Participants</p>
            </div>
            <span className="font-mono tabular-nums text-sm font-bold text-emerald-700">
              {metricConfig.reduction}
            </span>
          </div>

          <div className="space-y-6 my-6" data-testid="negotiation-bars">
            {/* Bar 1: Without Prioritization */}
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Without Prioritization (All-to-All Baseline)</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-slate-900">
                  {metricConfig.withoutVal} <span className="text-xs font-normal text-slate-500">{metricConfig.unit}</span>
                </span>
              </div>
              <div className="w-full h-10 bg-slate-200/70 rounded-lg overflow-hidden">
                <div
                  key={`base-${negMetric}`}
                  className="h-full bg-slate-500 rounded-lg flex items-center justify-end pr-3 text-xs font-mono text-white animate-bar-grow"
                  style={{ width: '100%' }}
                >
                  100% Baseline
                </div>
              </div>
            </div>

            {/* Bar 2: With Prioritization */}
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-sm font-semibold text-emerald-900">Proposed Prioritization (Reputation + Proximity)</span>
                <span className="font-mono tabular-nums text-lg font-bold text-emerald-700">
                  {metricConfig.withVal} <span className="text-xs font-normal text-emerald-700">{metricConfig.unit}</span>
                </span>
              </div>
              <div className="w-full h-10 bg-slate-200/70 rounded-lg overflow-hidden">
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
              { key: 'comms', label: 'Comms / Iteration', val: '252 → 63', delta: '−75% traffic' },
              { key: 'iterations', label: 'Convergence Cycles', val: '206 → 163', delta: '−20.9% iterations' },
              { key: 'time', label: 'Negotiation Time', val: '1.11s → 0.65s', delta: '~41% faster' },
            ] as const
          ).map((card) => {
            const active = negMetric === card.key;
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => setNegMetric(card.key)}
                className={`interactive-card text-left rounded-xl p-4 border ${
                  active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                }`}
              >
                <p className={`text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>{card.label}</p>
                <p className="font-mono tabular-nums text-lg font-semibold mt-0.5">{card.val}</p>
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
              Section 7 · Result 2: Economic &amp; Grid Impact
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              Economic Welfare Gains &amp; 81%+ Local Energy Independence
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
              Economic Welfare (¢)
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
              Grid Energy Flows (kWh)
            </button>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex-1 flex flex-col justify-between">
          {welfareView === 'welfare' ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-base font-semibold text-slate-900">Participant Economic Welfare: Grid-Only vs. P2P (Net of GSC)</h3>
                <span className="text-xs font-mono text-emerald-700 font-semibold">Diverging Scale · Zero Baseline</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 flex-1 items-center" data-testid="welfare-comparison">
                {/* Consumer Welfare Card (Zero-Centered Diverging Bar) */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">Total Consumer Welfare (18 Consumers)</h4>
                    <span className="font-mono text-xs font-semibold text-emerald-700">+{deltas.consumerWelfareGainCents.toLocaleString()}¢ gain</span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Grid-Only Deficit</span>
                        <span className="font-mono tabular-nums font-semibold text-rose-700">
                          {g.consumerWelfareGridOnlyCents.toLocaleString()}¢
                        </span>
                      </div>
                      <div className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="flex justify-end border-r-2 border-slate-400">
                          <div className="h-full bg-rose-500 rounded-l animate-bar-grow-right" style={{ width: '92%' }} />
                        </div>
                        <div />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-800">Proposed P2P Surplus</span>
                        <span className="font-mono tabular-nums font-bold text-emerald-700">
                          +{g.consumerWelfareP2PCents.toFixed(2)}¢
                        </span>
                      </div>
                      <div className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="border-r-2 border-slate-400" />
                        <div className="flex justify-start">
                          <div className="h-full bg-emerald-600 rounded-r animate-bar-grow" style={{ width: '22%' }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
                      <span>← Negative (Deficit)</span>
                      <span className="text-slate-600 font-semibold">0¢</span>
                      <span>Positive (Surplus) →</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Direct peer access avoids steep retail grid tariffs, swinging consumer economic balance from deep deficit into positive territory.
                  </p>
                </div>

                {/* Producer Welfare Card (Zero-Centered Diverging Bar) */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">Total Producer Welfare (14 Producers)</h4>
                    <span className="font-mono text-xs font-semibold text-emerald-700">+{deltas.producerWelfareGainCents.toFixed(2)}¢ gain</span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Grid-Only Deficit</span>
                        <span className="font-mono tabular-nums font-semibold text-rose-700">
                          {g.producerWelfareGridOnlyCents.toFixed(2)}¢
                        </span>
                      </div>
                      <div className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="flex justify-end border-r-2 border-slate-400">
                          <div className="h-full bg-rose-500 rounded-l animate-bar-grow-right" style={{ width: '88%' }} />
                        </div>
                        <div />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-800">Proposed P2P Surplus</span>
                        <span className="font-mono tabular-nums font-bold text-emerald-700">
                          +{g.producerWelfareP2PCents.toFixed(2)}¢
                        </span>
                      </div>
                      <div className="grid grid-cols-2 h-5 bg-slate-100 rounded overflow-hidden relative">
                        <div className="border-r-2 border-slate-400" />
                        <div className="flex justify-start">
                          <div className="h-full bg-emerald-600 rounded-r animate-bar-grow" style={{ width: '74%' }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
                      <span>← Negative (Deficit)</span>
                      <span className="text-slate-600 font-semibold">0¢</span>
                      <span>Positive (Surplus) →</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Solar producers earn significantly more selling to neighbors than exporting back at low utility feed-in rates.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-base font-semibold text-slate-900">Grid Dependence Reduction: Imported &amp; Exported kWh</h3>
                <span className="text-xs font-mono text-sky-700 font-semibold">Local Self-Consumption</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 flex-1 items-center" data-testid="energy-flow-comparison">
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">Total Energy Imported from Grid</h4>
                    <span className="font-mono text-xs font-semibold text-emerald-700">−{deltas.importReductionPct}%</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Grid-Only</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{g.importedGridOnlyKwh} kWh</span>
                      </div>
                      <div className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-slate-500 rounded animate-bar-grow" style={{ width: '100%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-sky-900">With P2P Framework</span>
                        <span className="font-mono tabular-nums font-bold text-sky-700">{g.importedP2PKwh} kWh</span>
                      </div>
                      <div className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-sky-600 rounded animate-bar-grow" style={{ width: '18.7%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">Total Energy Exported to Grid</h4>
                    <span className="font-mono text-xs font-semibold text-emerald-700">−{deltas.exportReductionPct}%</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Grid-Only</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{g.exportedGridOnlyKwh} kWh</span>
                      </div>
                      <div className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-slate-500 rounded animate-bar-grow" style={{ width: '100%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-emerald-900">With P2P Framework</span>
                        <span className="font-mono tabular-nums font-bold text-emerald-700">{g.exportedP2PKwh} kWh</span>
                      </div>
                      <div className="w-full h-6 bg-slate-100 rounded overflow-hidden">
                        <div className="h-full bg-emerald-600 rounded animate-bar-grow" style={{ width: '8.1%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          <p className="text-xs text-slate-600 border-t border-slate-200 pt-3">
            <span className="font-semibold text-slate-900">Key Takeaway:</span> Even after paying distance-based Grid
            Service Charges, local P2P trading delivers clear financial gains to both producers and consumers while
            keeping over 80% of energy flows local.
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
            Section 7 · Results 3 &amp; 4: Storage &amp; Edge Cryptography
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
            Blockchain Storage Savings &amp; Raspberry Pi 2 A-PoL Latency
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Off-chain advertisements keep ledger growth lean, while A-PoL executes in under two seconds on low-power
            Raspberry Pi 2 hardware. Scale the operating horizon below to inspect compounding savings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          {/* Left Panel: Interactive Storage Horizon Benchmark */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs font-mono uppercase text-sky-700 font-semibold">
                  Advertisement Storage ({10 * storageMultiplier} Intervals)
                </p>
                <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-md text-[11px]" role="tablist" aria-label="Storage projection intervals">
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
              <h3 className="text-lg font-semibold text-slate-900 mb-4">On-Chain Bloat Completely Avoided</h3>

              <svg viewBox="0 0 420 155" className="w-full h-auto mb-4" role="img" aria-label="Comparison showing on-chain advertisement bloat versus 0 KB on-chain with Advertisement Database">
                {/* Conventional On-Chain Ads */}
                <text x="10" y="22" fontSize="11" fontWeight="600" fill="#334155">Conventional (On-Chain Ads)</text>
                <rect key={`adbar-${storageMultiplier}`} x="10" y="32" width="320" height="34" rx="6" fill="#0369A1" className="animate-bar-grow" />
                <text x="24" y="53" fontSize="11" fontWeight="600" fill="#FFFFFF" fontFamily="IBM Plex Mono">
                  {scaledBlocks.toLocaleString()} Blocks · {scaledSizeLabel}
                </text>

                {/* Proposed Off-Chain AD */}
                <text x="10" y="98" fontSize="11" fontWeight="600" fill="#065F46">Proposed (Off-Chain AD)</text>
                <rect x="10" y="108" width="320" height="34" rx="6" fill="#E2E8F0" />
                <rect x="10" y="108" width="18" height="34" rx="6" fill="#059669" />
                <text x="38" y="129" fontSize="11" fontWeight="700" fill="#065F46" fontFamily="IBM Plex Mono">
                  0 Blocks · 0 KB of Ad Data On-Chain
                </text>
              </svg>
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 leading-relaxed" data-testid="storage-projection-note">
              Across <span className="font-semibold text-slate-900">{10 * storageMultiplier} hourly intervals</span>,
              moving offers into the operator-maintained AD avoids{' '}
              <span className="font-semibold text-slate-900">
                {scaledBlocks.toLocaleString()} blocks ({scaledSizeLabel})
              </span>{' '}
              of unnecessary permanent ledger data.
            </div>
          </div>

          {/* Right Panel: Interactive A-PoL Raspberry Pi 2 Latency */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs font-mono uppercase text-indigo-700 font-semibold">
                  Edge IoT (3 × Raspberry Pi 2)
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
                    Step ms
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
                    1h Budget
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {latencyView === 'breakdown' ? 'A-PoL Cryptographic Execution Cost' : 'Share of 1-Hour Trading Window'}
              </h3>

              {latencyView === 'breakdown' ? (
                <div className="space-y-5 my-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-800">Generate Certificate of Location (CoL)</span>
                      <span className="font-mono tabular-nums font-bold text-indigo-700">{l.generateCol} ms</span>
                    </div>
                    <div className="w-full h-7 bg-slate-200/80 rounded-lg overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-lg animate-bar-grow" style={{ width: '37%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-800">Verify Certificate of Location (CoL)</span>
                      <span className="font-mono tabular-nums font-bold text-slate-900">{l.verifyCol} ms</span>
                    </div>
                    <div className="w-full h-7 bg-slate-200/80 rounded-lg overflow-hidden">
                      <div className="h-full bg-slate-800 rounded-lg animate-bar-grow" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 my-4">
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-800">Combined A-PoL Compute ({totalApolSec}s) vs 3,600s Window</span>
                      <span className="font-mono font-bold text-emerald-700">{intervalSharePct}%</span>
                    </div>
                    <div className="w-full h-6 bg-emerald-100 rounded-md overflow-hidden flex items-center">
                      <div className="h-full bg-indigo-600 animate-bar-grow" style={{ width: '3%' }} />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      99.93% of every 1-hour trading interval remains completely free for metering and physical power delivery.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 leading-relaxed">
              While A-PoL adds ~{totalApolSec} s combined compute on modest Raspberry Pi 2 devices, this overhead is
              negligible within a <span className="font-semibold text-slate-900">1-hour (3,600 s)</span> trading
              interval and delivers strong location privacy.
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
        limitation: 'Tamper-Resistant Smart Meter Assumption',
        limitDetail: 'Current settlement trusts Energy Injection (EI) readings directly from physical meters—assuming hardware cannot be compromised.',
        future: 'Relax Hardware Trust Assumptions',
        futureDetail: 'Develop cross-meter anomaly detection and multi-sensor verification resilient against compromised meters.',
      },
      {
        index: '02',
        limitation: 'Static Participant Location Model',
        limitDetail: 'Location certificates assume stationary rooftop solar and buildings attached to fixed distribution buses.',
        future: 'Support Participant Mobility (EVs)',
        futureDetail: 'Study how mobile electric vehicles connecting across different feeders impact dynamic A-PoL verification.',
      },
      {
        index: '03',
        limitation: 'Centrally Managed AD & Certificate Authority',
        limitDetail: 'Both the Advertisement Database (AD) and Certificate Authority (CA) still depend on trusted central entities.',
        future: 'Fully Decentralize AD & CA',
        futureDetail: 'Replace central AD and CA roles with distributed consensus or threshold cryptography so no trusted broker remains.',
      },
    ];

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-amber-700 mb-1.5">
            Section 8 · Critical Evaluation
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
            Current Limitations &amp; Future Research Directions
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Even though market settlement is decentralized, the authors candidly highlight three remaining assumptions
            that open clear directions for next-generation smart grid research.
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
                className={`interactive-card text-left w-full grid grid-cols-1 lg:grid-cols-11 gap-3.5 items-center rounded-xl px-4 py-3.5 border ${
                  isSelected
                    ? 'bg-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs font-semibold text-amber-700">Limitation {row.index}</span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5">{row.limitation}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{row.limitDetail}</p>
                </div>
                <div className="lg:col-span-1 flex justify-center">
                  <ArrowRight
                    className={`w-5 h-5 rotate-90 lg:rotate-0 transition-transform duration-200 ${
                      isSelected ? 'text-emerald-700 lg:translate-x-1' : 'text-slate-400'
                    }`}
                  />
                </div>
                <div
                  className={`lg:col-span-5 rounded-lg px-4 py-3 border transition-colors ${
                    isSelected ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-emerald-700">Future Research {row.index}</span>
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
    <div className="flex flex-col justify-between h-full gap-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
          Section 8 · Conclusion &amp; Contributions
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
          Key Takeaways: Designing Blockchain That Truly Fits Smart Grids
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Successful blockchain applications in electricity networks require harmonizing economics, grid physics,
          privacy, and scalability. Click any pillar card below to jump directly back to its benchmark slide.
        </p>
      </div>

      {/* Interactive Four-Pillar Synthesis Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            metric: '41% Faster',
            title: 'Scalable Prioritization',
            desc: 'Reputation & electrical proximity groups cut messages/iter from 252 to 63 and negotiation time from 1.11s to 0.65s.',
            color: 'text-emerald-700',
            targetSlideIdx: 17,
            targetLabel: 'Jump to Slide 18 →',
          },
          {
            metric: '−81.3% Imports',
            title: 'Grid-Aware Economics',
            desc: 'PTDF-based Grid Service Charges keep local solar local and boost both consumer (+62.73¢) and producer (+242.64¢) welfare.',
            color: 'text-sky-700',
            targetSlideIdx: 18,
            targetLabel: 'Jump to Slide 19 →',
          },
          {
            metric: '0 KB Ad Bloat',
            title: 'Lightweight Ledger',
            desc: 'Off-chain Advertisement Database and off-chain optimization avoid 16 blocks (314 KB) of unnecessary ledger data per 10 intervals.',
            color: 'text-amber-700',
            targetSlideIdx: 19,
            targetLabel: 'Jump to Slide 20 →',
          },
          {
            metric: 'A-PoL Proofs',
            title: 'Verified Privacy',
            desc: 'Certificates of Location and Merkle trees prove grid position in <1.8s on Raspberry Pi 2 without exposing household identities.',
            color: 'text-indigo-700',
            targetSlideIdx: 15,
            targetLabel: 'Jump to Slide 16 →',
          },
        ].map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => onNavigateSlide?.(item.targetSlideIdx)}
            className={`interactive-card animate-fade-up stagger-${idx + 1} text-left bg-slate-50 border border-slate-200 hover:border-slate-400 hover:bg-white rounded-xl p-5 flex flex-col justify-between`}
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
      <div className="bg-slate-900 text-white rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <BookOpen className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">Primary Scholarly Reference</p>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-100">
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
            <span>{copiedCitation ? 'Copied Citation' : 'Copy Citation'}</span>
          </button>
          <a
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
