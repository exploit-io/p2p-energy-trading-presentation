import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert, Cpu, Database, Zap, Sun, BatteryCharging, Car } from 'lucide-react';

interface SlideProps {
  slideNumber: number;
}

const HERO_NODE_DETAILS: Record<string, { title: string; detail: string }> = {
  'block-n1': {
    title: 'Block N-1 · Negotiation & Escrow',
    detail: 'Stores only finalized dual-signed Negotiation agreements and consumer Late Payment (LP) escrows—zero off-chain chatter.',
  },
  'block-n': {
    title: 'Block N · Delivery & Dispute Resolution',
    detail: 'Commits smart-meter signed Energy Injection (EI) proofs and automatically executes Dispute Resolution (DR) payouts.',
  },
  apol: {
    title: 'A-PoL · Anonymous Proof of Location',
    detail: 'Proves a smart meter’s electrical bus location via Certificate of Location (CoL) + Merkle tree without revealing household identity.',
  },
  bus6: {
    title: 'Bus 6 · Solar PV Producer',
    detail: 'Rooftop solar home exporting midday surplus power locally first—earning higher returns than utility feed-in tariffs.',
  },
  bus7: {
    title: 'Bus 7 · Nearby EV Consumer',
    detail: 'One electrical hop from Bus 6: pays the lowest PTDF-based Grid Service Charge (GSC) with minimal feeder losses.',
  },
  bus29: {
    title: 'Bus 29 · Distant Peer',
    detail: 'Nine electrical hops away: incurs a higher Grid Service Charge, steering demand naturally toward closer solar neighbors.',
  },
};

export const IntroProblemSlides: React.FC<SlideProps> = ({ slideNumber }) => {
  // Slide 1: Interactive Hero Schematic inspector
  const [heroNode, setHeroNode] = useState<string>('bus7');
  // Slide 2: Interactive Legacy vs P2P + DER highlight
  const [gridMode, setGridMode] = useState<'legacy' | 'p2p'>('p2p');
  const [activeDer, setActiveDer] = useState<'solar' | 'battery' | 'ev' | null>(null);
  // Slide 3: Interactive 4-Pillar selector
  const [activePillar, setActivePillar] = useState<string>('02');
  // Slide 4: Interactive Bottleneck view mode & focus
  const [problemView, setProblemView] = useState<'bottleneck' | 'fix'>('bottleneck');
  const [focusedProblem, setFocusedProblem] = useState<number>(1);
  // Slide 5: Interactive Funnel Mechanism -> Ledger mapping
  const [activeMechanism, setActiveMechanism] = useState<string>('1');

  if (slideNumber === 1) {
    const heroInfo = HERO_NODE_DETAILS[heroNode] ?? HERO_NODE_DETAILS.bus7;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-4 animate-fade-up">
              Academic Research Presentation · IJEPES 2021
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-semibold text-slate-900 tracking-tight mb-5 animate-fade-up stagger-1">
              Lightweight Blockchain Framework for Location-Aware Peer-to-Peer Energy Trading
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8 animate-fade-up stagger-2">
              How neighborhoods equipped with rooftop solar, home batteries, and electric vehicles can trade clean
              electricity directly—fast, fairly, privately, and in harmony with physical grid limits.
            </p>
          </div>

          <div className="space-y-6 animate-fade-up stagger-3">
            <div className="border-t border-slate-200 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-400 mb-1">Authors</p>
                <p className="font-medium text-slate-800">
                  Mohsen Khorasany · Ali Dorri · Reza Razzaghi · Raja Jurdak
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400 mb-1">Publication</p>
                <p className="font-medium text-slate-800">
                  International Journal of Electrical Power &amp; Energy Systems, Vol. 127 (2021)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-5">
              <div className="animate-fade-up stagger-1">
                <p className="font-mono tabular-nums text-2xl font-semibold text-emerald-700">41%</p>
                <p className="text-xs text-slate-500 mt-0.5">Faster negotiation</p>
              </div>
              <div className="animate-fade-up stagger-2">
                <p className="font-mono tabular-nums text-2xl font-semibold text-sky-700">81.3%</p>
                <p className="text-xs text-slate-500 mt-0.5">Lower grid imports</p>
              </div>
              <div className="animate-fade-up stagger-3">
                <p className="font-mono tabular-nums text-2xl font-semibold text-indigo-700">A-PoL</p>
                <p className="text-xs text-slate-500 mt-0.5">Anonymous location proof</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Interactive Editorial Technical Schematic */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-3">
            <span className="font-medium text-slate-700">Interactive System Schematic</span>
            <span className="font-mono">Click any node · IEEE 33-Bus</span>
          </div>

          <svg viewBox="0 0 420 330" className="w-full h-auto my-2" role="img" aria-label="Interactive schematic linking neighborhood solar prosumers over physical power lines to a lightweight blockchain ledger">
            {/* Upper Plane: Information / Blockchain Layer */}
            <rect x="24" y="14" width="372" height="106" rx="10" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1.5" />
            <text x="40" y="36" fontSize="11" fontWeight="600" fill="#0369A1" fontFamily="Plus Jakarta Sans, sans-serif">
              INFORMATION LAYER · LIGHTWEIGHT BLOCKCHAIN
            </text>

            {/* Minimal Blocks */}
            <g transform="translate(46, 52)">
              <g
                className="svg-node-interactive"
                onClick={() => setHeroNode('block-n1')}
                role="button"
                tabIndex={0}
                aria-label="Inspect Block N-1"
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setHeroNode('block-n1'); }}
              >
                <rect
                  x="0"
                  y="0"
                  width="76"
                  height="48"
                  rx="6"
                  fill={heroNode === 'block-n1' ? '#0284C7' : '#FFFFFF'}
                  stroke="#0284C7"
                  strokeWidth={heroNode === 'block-n1' ? 2.5 : 1.5}
                />
                <text x="38" y="20" textAnchor="middle" fontSize="10" fontWeight="600" fill={heroNode === 'block-n1' ? '#FFFFFF' : '#0F172A'}>Block N-1</text>
                <text x="38" y="36" textAnchor="middle" fontSize="9" fill={heroNode === 'block-n1' ? '#E0F2FE' : '#64748B'} fontFamily="IBM Plex Mono">Neg + LP</text>
              </g>

              <line x1="76" y1="24" x2="108" y2="24" stroke="#0284C7" strokeWidth="1.8" className="animate-flow-dash" />

              <g
                className="svg-node-interactive"
                onClick={() => setHeroNode('block-n')}
                role="button"
                tabIndex={0}
                aria-label="Inspect Block N"
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setHeroNode('block-n'); }}
              >
                <rect
                  x="108"
                  y="0"
                  width="84"
                  height="48"
                  rx="6"
                  fill={heroNode === 'block-n' ? '#0C4A6E' : '#0369A1'}
                  stroke={heroNode === 'block-n' ? '#38BDF8' : 'none'}
                  strokeWidth={heroNode === 'block-n' ? 2.5 : 0}
                />
                <text x="150" y="20" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">Block N</text>
                <text x="150" y="36" textAnchor="middle" fontSize="9" fill="#BAE6FD" fontFamily="IBM Plex Mono">EI + DR Settle</text>
              </g>

              <line x1="192" y1="24" x2="224" y2="24" stroke="#6366F1" strokeWidth="1.8" className="animate-flow-dash" />

              <g
                className="svg-node-interactive"
                onClick={() => setHeroNode('apol')}
                role="button"
                tabIndex={0}
                aria-label="Inspect A-PoL Proof"
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setHeroNode('apol'); }}
              >
                <rect
                  x="224"
                  y="0"
                  width="102"
                  height="48"
                  rx="6"
                  fill={heroNode === 'apol' ? '#312E81' : '#EEF2FF'}
                  stroke="#4338CA"
                  strokeWidth={heroNode === 'apol' ? 2.5 : 1.5}
                />
                <text x="275" y="20" textAnchor="middle" fontSize="10" fontWeight="600" fill={heroNode === 'apol' ? '#FFFFFF' : '#312E81'}>A-PoL Proof</text>
                <text x="275" y="36" textAnchor="middle" fontSize="9" fill={heroNode === 'apol' ? '#C7D2FE' : '#4338CA'} fontFamily="IBM Plex Mono">CoL + Merkle</text>
              </g>
            </g>

            {/* Vertical Data Connectors */}
            <line x1="95" y1="120" x2="95" y2="174" stroke="#94A3B8" strokeWidth="1.5" className="animate-flow-dash-reverse" />
            <line x1="210" y1="120" x2="210" y2="174" stroke="#0284C7" strokeWidth="1.8" className="animate-flow-dash-reverse" />
            <line x1="325" y1="120" x2="325" y2="174" stroke="#94A3B8" strokeWidth="1.5" className="animate-flow-dash-reverse" />

            {/* Mid Annotation */}
            <rect x="115" y="134" width="190" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <text x="210" y="150" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
              Final Signed Trades Only · Off-Chain Ads
            </text>

            {/* Lower Plane: Physical Distribution Grid */}
            <rect x="24" y="174" width="372" height="142" rx="10" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
            <text x="40" y="196" fontSize="11" fontWeight="600" fill="#047857" fontFamily="Plus Jakarta Sans, sans-serif">
              PHYSICAL LAYER · LOCATION-AWARE DISTRIBUTION FEEDER
            </text>

            {/* Power Bus Backbone */}
            <line x1="65" y1="248" x2="355" y2="248" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" />

            {/* Node 1: Solar Prosumer */}
            <g
              className="svg-node-interactive"
              onClick={() => setHeroNode('bus6')}
              role="button"
              tabIndex={0}
              aria-label="Inspect Bus 6 Solar Producer"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setHeroNode('bus6'); }}
            >
              <circle cx="95" cy="248" r="22" fill={heroNode === 'bus6' ? '#047857' : '#FFFFFF'} stroke="#047857" strokeWidth={heroNode === 'bus6' ? 3 : 2} />
              <text x="95" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill={heroNode === 'bus6' ? '#FFFFFF' : '#065F46'}>Bus 6</text>
              <text x="95" y="258" textAnchor="middle" fontSize="8.5" fill={heroNode === 'bus6' ? '#A7F3D0' : '#047857'}>Solar PV</text>
              <text x="95" y="290" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F172A">Producer</text>
            </g>

            {/* Local Trade Flow Arc (Animated) */}
            <path d="M 118 238 Q 152 208 186 238" fill="none" stroke="#059669" strokeWidth="2.5" className="animate-flow-dash" />
            <polygon points="183,231 190,240 179,240" fill="#059669" />
            <text x="152" y="216" textAnchor="middle" fontSize="9" fontWeight="600" fill="#047857">Low GSC</text>

            {/* Node 2: Nearby Consumer */}
            <g
              className="svg-node-interactive"
              onClick={() => setHeroNode('bus7')}
              role="button"
              tabIndex={0}
              aria-label="Inspect Bus 7 EV Consumer"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setHeroNode('bus7'); }}
            >
              <circle cx="210" cy="248" r="22" fill={heroNode === 'bus7' ? '#0284C7' : '#FFFFFF'} stroke="#0284C7" strokeWidth={heroNode === 'bus7' ? 3 : 2} />
              <text x="210" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill={heroNode === 'bus7' ? '#FFFFFF' : '#0369A1'}>Bus 7</text>
              <text x="210" y="258" textAnchor="middle" fontSize="8.5" fill={heroNode === 'bus7' ? '#BAE6FD' : '#0284C7'}>EV Home</text>
              <text x="210" y="290" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F172A">Consumer</text>
            </g>

            {/* Distant Path */}
            <path d="M 234 248 L 302 248" stroke="#D97706" strokeWidth="2" className="animate-flow-dash-slow" />
            <text x="268" y="238" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#B45309">Higher GSC</text>

            {/* Node 3: Distant Peer */}
            <g
              className="svg-node-interactive"
              onClick={() => setHeroNode('bus29')}
              role="button"
              tabIndex={0}
              aria-label="Inspect Bus 29 Distant Peer"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setHeroNode('bus29'); }}
            >
              <circle cx="325" cy="248" r="22" fill={heroNode === 'bus29' ? '#B45309' : '#FFFFFF'} stroke="#B45309" strokeWidth={heroNode === 'bus29' ? 3 : 2} />
              <text x="325" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill={heroNode === 'bus29' ? '#FFFFFF' : '#92400E'}>Bus 29</text>
              <text x="325" y="258" textAnchor="middle" fontSize="8.5" fill={heroNode === 'bus29' ? '#FDE68A' : '#B45309'}>Distant</text>
              <text x="325" y="290" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F172A">Far Peer</text>
            </g>
          </svg>

          <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs" data-testid="hero-node-caption">
            <p className="font-semibold text-slate-900">{heroInfo.title}</p>
            <p className="text-slate-600 mt-0.5 leading-snug">{heroInfo.detail}</p>
          </div>
        </div>
      </div>
    );
  }

  if (slideNumber === 2) {
    const derItems = [
      {
        id: 'solar' as const,
        icon: Sun,
        iconClass: 'text-amber-600',
        title: 'Rooftop Solar Generation',
        desc: 'Midday generation frequently exceeds household demand, creating clean local surplus.',
      },
      {
        id: 'battery' as const,
        icon: BatteryCharging,
        iconClass: 'text-emerald-700',
        title: 'Home Storage & Flexibility',
        desc: 'Batteries let households store surplus energy or dispatch it when local prices peak.',
      },
      {
        id: 'ev' as const,
        icon: Car,
        iconClass: 'text-sky-700',
        title: 'Electric Vehicles & Prosumers',
        desc: 'Participants dynamically act as both producers and consumers depending on hourly balance.',
      },
    ];

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-2">
              01 · Paradigm Shift
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
              From One-Way Power Plants to Active Prosumers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              Distributed Energy Resources (DERs)—such as rooftop solar panels, home batteries, and electric
              vehicles—enable ordinary households to generate surplus electricity and participate actively in the
              energy market.
            </p>

            <div className="space-y-2.5 border-t border-slate-200 pt-4">
              {derItems.map((item) => {
                const Icon = item.icon;
                const isSelected = gridMode === 'p2p' && activeDer === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setGridMode('p2p');
                      setActiveDer((prev) => (prev === item.id ? null : item.id));
                    }}
                    className={`w-full text-left flex items-start gap-3 p-2.5 rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${isSelected ? 'text-emerald-300' : item.iconClass}`} />
                    <div>
                      <h3 className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h3>
                      <p className={`text-xs mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-200">
            <p className="text-xs font-medium text-slate-700">
              Key Definition: A <span className="font-semibold text-slate-900">prosumer</span> both produces and
              consumes electricity—click any DER above to highlight its peer role in the grid.
            </p>
          </div>
        </div>

        {/* Interactive Legacy vs P2P Diagram */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Grid Architecture Comparison</h3>
              <p className="text-xs text-slate-500">Switch models to see how energy and payment flows change</p>
            </div>
            <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg" role="tablist" aria-label="Grid architecture mode">
              <button
                type="button"
                role="tab"
                aria-selected={gridMode === 'legacy'}
                onClick={() => setGridMode('legacy')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  gridMode === 'legacy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Conventional Grid
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={gridMode === 'p2p'}
                onClick={() => setGridMode('p2p')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  gridMode === 'p2p' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Prosumer P2P Network
              </button>
            </div>
          </div>

          <svg viewBox="0 0 560 300" className="w-full h-auto my-3" role="img" aria-label={gridMode === 'legacy' ? 'Conventional one-way centralized electricity grid diagram' : 'Bidirectional prosumer peer-to-peer energy trading diagram'}>
            {gridMode === 'legacy' ? (
              <g className="animate-fade-up">
                {/* Central Power Plant */}
                <rect x="200" y="18" width="160" height="62" rx="8" fill="#1E293B" />
                <text x="280" y="44" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Central Power Plant</text>
                <text x="280" y="63" textAnchor="middle" fontSize="10" fill="#CBD5E1">Single Bulk Supplier</text>

                {/* Central Utility Hub */}
                <line x1="280" y1="80" x2="280" y2="122" stroke="#475569" strokeWidth="3" className="animate-flow-dash" />
                <polygon points="274,117 286,117 280,126" fill="#475569" />

                <rect x="180" y="128" width="200" height="44" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                <text x="280" y="154" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">
                  Centralized Utility &amp; Billing
                </text>

                {/* One-Way Distribution Branches */}
                {[90, 215, 345, 470].map((cx, i) => (
                  <g key={cx}>
                    <path d={`M 280 172 L ${cx} 226`} stroke="#64748B" strokeWidth="2" className="animate-flow-dash-slow" />
                    <polygon points={`${cx - 5},220 ${cx + 5},220 ${cx},229`} fill="#64748B" />
                    <rect x={cx - 48} y="232" width="96" height="52" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <text x={cx} y="254" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E293B">
                      Consumer {i + 1}
                    </text>
                    <text x={cx} y="271" textAnchor="middle" fontSize="9.5" fill="#64748B">
                      Passive Buyer Only
                    </text>
                  </g>
                ))}
              </g>
            ) : (
              <g className="animate-fade-up">
                {/* Fallback Main Grid */}
                <rect x="205" y="14" width="150" height="46" rx="6" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="280" y="35" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Main Utility Grid</text>
                <text x="280" y="49" textAnchor="middle" fontSize="9.5" fill="#64748B">Backup / Residual Balance</text>

                {/* Light Dashed Connections to Fallback Grid */}
                <line x1="250" y1="60" x2="140" y2="115" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="310" y1="60" x2="420" y2="115" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Direct P2P Mesh Connections (Animated Flow) */}
                <path d="M 165 148 L 395 148" stroke="#059669" strokeWidth="3" className="animate-flow-dash" />
                <polygon points="388,142 398,148 388,154" fill="#059669" />
                <rect x="218" y="128" width="124" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
                <text x="280" y="143" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857">Direct Local P2P Trade</text>

                <path d="M 120 185 L 220 226" stroke="#0284C7" strokeWidth="2.5" className="animate-flow-dash" />
                <path d="M 440 185 L 340 226" stroke="#059669" strokeWidth="2.5" className="animate-flow-dash-reverse" />
                <path d="M 280 250 L 395 182" stroke="#0284C7" strokeWidth="2" className="animate-flow-dash-slow" />

                {/* Prosumer Node 1: Solar */}
                <g
                  className="svg-node-interactive"
                  onClick={() => setActiveDer(activeDer === 'solar' ? null : 'solar')}
                  opacity={activeDer && activeDer !== 'solar' ? 0.5 : 1}
                >
                  <rect x="40" y="114" width="130" height="72" rx="8" fill={activeDer === 'solar' ? '#047857' : '#ECFDF5'} stroke="#047857" strokeWidth={activeDer === 'solar' ? 3 : 2} />
                  <text x="105" y="138" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeDer === 'solar' ? '#FFFFFF' : '#065F46'}>Solar Prosumer A</text>
                  <text x="105" y="154" textAnchor="middle" fontSize="9.5" fill={activeDer === 'solar' ? '#D1FAE5' : '#047857'}>Rooftop PV Surplus</text>
                  <text x="105" y="171" textAnchor="middle" fontSize="9" fontWeight="600" fill={activeDer === 'solar' ? '#A7F3D0' : '#065F46'} fontFamily="IBM Plex Mono">Selling +6.5 kWh</text>
                </g>

                {/* Consumer Node 2: EV */}
                <g
                  className="svg-node-interactive"
                  onClick={() => setActiveDer(activeDer === 'ev' ? null : 'ev')}
                  opacity={activeDer && activeDer !== 'ev' ? 0.5 : 1}
                >
                  <rect x="390" y="114" width="130" height="72" rx="8" fill={activeDer === 'ev' ? '#0369A1' : '#F0F9FF'} stroke="#0369A1" strokeWidth={activeDer === 'ev' ? 3 : 2} />
                  <text x="455" y="138" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeDer === 'ev' ? '#FFFFFF' : '#0C4A6E'}>EV Consumer B</text>
                  <text x="455" y="154" textAnchor="middle" fontSize="9.5" fill={activeDer === 'ev' ? '#E0F2FE' : '#0369A1'}>Nearby Home Demand</text>
                  <text x="455" y="171" textAnchor="middle" fontSize="9" fontWeight="600" fill={activeDer === 'ev' ? '#BAE6FD' : '#0C4A6E'} fontFamily="IBM Plex Mono">Buying -5.0 kWh</text>
                </g>

                {/* Prosumer Battery Node 3 */}
                <g
                  className="svg-node-interactive"
                  onClick={() => setActiveDer(activeDer === 'battery' ? null : 'battery')}
                  opacity={activeDer && activeDer !== 'battery' ? 0.5 : 1}
                >
                  <rect x="200" y="216" width="160" height="70" rx="8" fill={activeDer === 'battery' ? '#B45309' : '#FFFBEB'} stroke="#B45309" strokeWidth={activeDer === 'battery' ? 3 : 2} />
                  <text x="280" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeDer === 'battery' ? '#FFFFFF' : '#78350F'}>Battery Prosumer C</text>
                  <text x="280" y="256" textAnchor="middle" fontSize="9.5" fill={activeDer === 'battery' ? '#FEF3C7' : '#B45309'}>Stores &amp; Dispatches</text>
                  <text x="280" y="273" textAnchor="middle" fontSize="9" fontWeight="600" fill={activeDer === 'battery' ? '#FDE68A' : '#78350F'} fontFamily="IBM Plex Mono">Price-Responsive TE</text>
                </g>
              </g>
            )}
          </svg>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200 text-xs">
            <div>
              <span className="font-semibold text-slate-900">
                {gridMode === 'legacy' ? 'One-Way Hierarchy:' : 'Bidirectional Autonomy:'}
              </span>{' '}
              <span className="text-slate-600">
                {gridMode === 'legacy'
                  ? 'Consumers have no choice of supplier and cannot sell surplus solar locally.'
                  : 'Small-scale producers trade directly with neighbors, keeping clean energy local.'}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-900">
                {gridMode === 'legacy' ? 'Centralized Control:' : 'Transactive Coordination:'}
              </span>{' '}
              <span className="text-slate-600">
                {gridMode === 'legacy'
                  ? 'All pricing, scheduling, and settlement sit inside one utility authority.'
                  : 'Economic price signals coordinate production and consumption across peers.'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slideNumber === 3) {
    const pillars = [
      {
        index: '01',
        title: 'Decentralized Trust',
        accent: 'text-sky-700',
        summary: 'Strangers must negotiate prices, verify energy delivery, and settle payments without a central market authority.',
        role: 'Cryptographic signatures & smart contracts',
        spotlight: 'Dual-signed Negotiation Tx + Smart-Meter EI proof + automated DR smart contract eliminate central settlement brokers.',
        metricTag: 'Zero trusted broker',
      },
      {
        index: '02',
        title: 'Physical Grid Limits',
        accent: 'text-emerald-700',
        summary: 'Trading with distant participants increases transmission costs, electrical losses, and the risk of overloading lines.',
        role: 'PTDF-based Grid Service Charges (GSC)',
        spotlight: 'PTDF electrical distance charges steer trades locally—cutting utility grid imports by 81.3% and exports by 91.9%.',
        metricTag: '−81.3% grid imports',
      },
      {
        index: '03',
        title: 'Economic Privacy',
        accent: 'text-indigo-700',
        summary: 'Households should not have to expose private generation costs, consumption routines, or real home identities.',
        role: 'Local optimization & A-PoL certificates',
        spotlight: 'Lagrangian relaxation keeps cost curves local while A-PoL proves bus proximity via Merkle trees without leaking identity.',
        metricTag: 'CoL + Merkle proof',
      },
      {
        index: '04',
        title: 'System Scalability',
        accent: 'text-amber-700',
        summary: 'Conventional blockchains introduce heavy communication, computation, and storage overhead in busy smart grids.',
        role: 'Off-chain ads & partner prioritization',
        spotlight: 'Off-chain AD saves 314 KB / 10 intervals while Priority Groups slash negotiation traffic by 75% (252 → 63 msgs/iter).',
        metricTag: '−75% traffic · 41% faster',
      },
    ];
    const selected = pillars.find((p) => p.index === activePillar) ?? pillars[1];

    return (
      <div className="flex flex-col justify-between h-full gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-2">
              02 · Economic Signals vs. Grid Reality
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
              Peer-to-Peer &amp; Transactive Energy: Promise Meets Physics
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Transactive Energy (TE) uses economic price signals to coordinate production and consumption. Click any
              pillar to see how the framework solves all four challenges together.
            </p>
          </div>
        </div>

        {/* Interactive 4-Pillar Tension Infographic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 flex-1">
          {pillars.map((item, idx) => {
            const isSelected = item.index === selected.index;
            return (
              <button
                key={item.index}
                type="button"
                onClick={() => setActivePillar(item.index)}
                className={`interactive-card animate-fade-up stagger-${idx + 1} text-left rounded-xl p-5 border flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                  isSelected
                    ? 'bg-white border-slate-900 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-semibold ${item.accent}`}>{item.index}</span>
                    {isSelected && <span className="font-mono text-[11px] font-semibold text-slate-900">Selected</span>}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mt-2 mb-2.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200">
                  <p className="text-xs font-medium text-slate-800">{item.role}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Bottom Transactive Energy Spotlight Strip */}
        <div className="bg-slate-900 text-white rounded-xl px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all" data-testid="pillar-spotlight">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="text-sm font-medium">
              <span className="text-emerald-300 font-semibold">{selected.title}:</span> {selected.spotlight}
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-300 whitespace-nowrap shrink-0">
            {selected.metricTag}
          </span>
        </div>
      </div>
    );
  }

  if (slideNumber === 4) {
    return (
      <div className="flex flex-col justify-between h-full gap-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-700 mb-1.5">
              Section 2 · Research Problem
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
              Three Critical Bottlenecks in Existing Blockchain P2P Frameworks
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Prior studies proved blockchain can enable decentralized energy trades—toggle between the legacy
              bottlenecks and how this framework resolves each flaw.
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto shrink-0" role="tablist" aria-label="Problem comparison mode">
            <button
              type="button"
              role="tab"
              aria-selected={problemView === 'bottleneck'}
              onClick={() => setProblemView('bottleneck')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                problemView === 'bottleneck' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Legacy Bottlenecks
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={problemView === 'fix'}
              onClick={() => setProblemView('fix')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                problemView === 'fix' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Proposed Remedies
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
          {/* Problem 1 */}
          <button
            type="button"
            onClick={() => setFocusedProblem(1)}
            className={`interactive-card text-left rounded-xl p-5 border flex flex-col justify-between ${
              focusedProblem === 1 ? 'bg-white border-amber-400 shadow-sm' : 'bg-white border-slate-200'
            }`}
          >
            <div className="w-full">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-amber-700">
                  {problemView === 'bottleneck' ? 'PROBLEM 01' : 'REMEDY 01'}
                </span>
                <Cpu className="w-5 h-5 text-amber-700" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {problemView === 'bottleneck' ? 'Negotiation Overhead' : 'Priority-Group Negotiation'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {problemView === 'bottleneck'
                  ? 'Many frameworks require every producer and consumer to repeatedly negotiate with one another until reaching agreement, causing message explosion.'
                  : 'Peers rank candidates by historical reputation and electrical proximity, negotiating with top Priority Group 1 first.'}
              </p>

              {/* Visual: Dense all-to-all mesh vs Focused Group 1 */}
              <svg viewBox="0 0 260 110" className="w-full h-24 bg-slate-50 rounded-lg border border-slate-100" role="img" aria-label="All-to-all negotiation mesh versus prioritized sparse links">
                {problemView === 'bottleneck'
                  ? [38, 95, 165, 222].map((x1) =>
                      [38, 95, 165, 222].map((x2) => (
                        <line key={`${x1}-${x2}`} x1={x1} y1="24" x2={x2} y2="86" stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="1.2" className="animate-flow-dash-slow" />
                      ))
                    )
                  : [38, 95, 165, 222].map((x) => (
                      <line key={x} x1={x} y1="24" x2={x} y2="86" stroke="#059669" strokeWidth="2.4" className="animate-flow-dash" />
                    ))}
                {[38, 95, 165, 222].map((x) => (
                  <g key={x}>
                    <circle cx={x} cy="24" r="8" fill="#047857" />
                    <circle cx={x} cy="86" r="8" fill="#0369A1" />
                  </g>
                ))}
              </svg>
            </div>
            <p className={`text-xs font-mono pt-3.5 border-t border-slate-100 mt-3 w-full ${problemView === 'bottleneck' ? 'text-amber-800' : 'text-emerald-800'}`}>
              {problemView === 'bottleneck'
                ? 'Impact: 252 msgs/iter in 32-peer grid · Slow convergence'
                : 'Gain: 63 msgs/iter (−75%) · 41% faster clearing'}
            </p>
          </button>

          {/* Problem 2 */}
          <button
            type="button"
            onClick={() => setFocusedProblem(2)}
            className={`interactive-card text-left rounded-xl p-5 border flex flex-col justify-between ${
              focusedProblem === 2 ? 'bg-white border-rose-400 shadow-sm' : 'bg-white border-slate-200'
            }`}
          >
            <div className="w-full">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-rose-700">
                  {problemView === 'bottleneck' ? 'PROBLEM 02' : 'REMEDY 02'}
                </span>
                <ShieldAlert className="w-5 h-5 text-rose-700" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {problemView === 'bottleneck' ? 'Trusted Third Parties' : 'Local Solvers + Smart Contracts'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {problemView === 'bottleneck'
                  ? 'Several existing systems depend on an independent entity to supervise trades and enforce commitments—exposing sensitive household trading profiles.'
                  : 'Lagrangian local solvers negotiate directly without a broker while smart meters + DR contracts enforce honest delivery.'}
              </p>

              {/* Visual: Central bottleneck vs Direct P2P Ring */}
              <svg viewBox="0 0 260 110" className="w-full h-24 bg-slate-50 rounded-lg border border-slate-100" role="img" aria-label="Centralized third party broker versus direct peer verification">
                {problemView === 'bottleneck' ? (
                  <>
                    <line x1="42" y1="26" x2="130" y2="55" stroke="#E11D48" strokeWidth="1.5" className="animate-flow-dash" />
                    <line x1="42" y1="84" x2="130" y2="55" stroke="#E11D48" strokeWidth="1.5" className="animate-flow-dash" />
                    <line x1="218" y1="26" x2="130" y2="55" stroke="#E11D48" strokeWidth="1.5" className="animate-flow-dash" />
                    <line x1="218" y1="84" x2="130" y2="55" stroke="#E11D48" strokeWidth="1.5" className="animate-flow-dash" />
                    <rect x="88" y="34" width="84" height="42" rx="6" fill="#FFF1F2" stroke="#BE123C" strokeWidth="1.5" />
                    <text x="130" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9F1239">3rd Party</text>
                    <text x="130" y="66" textAnchor="middle" fontSize="8" fill="#BE123C">Sees Private Data</text>
                  </>
                ) : (
                  <>
                    <line x1="42" y1="26" x2="218" y2="26" stroke="#059669" strokeWidth="2" className="animate-flow-dash" />
                    <line x1="42" y1="84" x2="218" y2="84" stroke="#0284C7" strokeWidth="2" className="animate-flow-dash-reverse" />
                    <line x1="42" y1="26" x2="42" y2="84" stroke="#059669" strokeWidth="2" />
                    <line x1="218" y1="26" x2="218" y2="84" stroke="#0284C7" strokeWidth="2" />
                    <rect x="88" y="40" width="84" height="30" rx="6" fill="#ECFDF5" stroke="#047857" strokeWidth="1.5" />
                    <text x="130" y="59" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">Direct P2P + DR</text>
                  </>
                )}
                {[
                  [42, 26],
                  [42, 84],
                  [218, 26],
                  [218, 84],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="8" fill="#334155" />
                ))}
              </svg>
            </div>
            <p className={`text-xs font-mono pt-3.5 border-t border-slate-100 mt-3 w-full ${problemView === 'bottleneck' ? 'text-rose-800' : 'text-emerald-800'}`}>
              {problemView === 'bottleneck'
                ? 'Impact: Centralization bottleneck & privacy exposure'
                : 'Gain: Private local costs + cryptographic settlement'}
            </p>
          </button>

          {/* Problem 3 */}
          <button
            type="button"
            onClick={() => setFocusedProblem(3)}
            className={`interactive-card text-left rounded-xl p-5 border flex flex-col justify-between ${
              focusedProblem === 3 ? 'bg-white border-sky-400 shadow-sm' : 'bg-white border-slate-200'
            }`}
          >
            <div className="w-full">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-sky-700">
                  {problemView === 'bottleneck' ? 'PROBLEM 03' : 'REMEDY 03'}
                </span>
                <Database className="w-5 h-5 text-sky-700" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {problemView === 'bottleneck' ? 'Blockchain Storage Bloat' : 'Off-Chain Advertisement DB'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {problemView === 'bottleneck'
                  ? 'Writing every hourly advertisement and intermediate negotiation message directly onto the blockchain overwhelms validators.'
                  : 'Hourly offers stay in an off-chain Advertisement Database (AD); only finalized signed trades ever touch the public ledger.'}
              </p>

              {/* Visual: Bloated stacked chain vs Lean Finalized Blocks */}
              <svg viewBox="0 0 260 110" className="w-full h-24 bg-slate-50 rounded-lg border border-slate-100" role="img" aria-label="Bloated blockchain versus lean settlement-only blocks">
                {[18, 66, 114, 162, 210].map((x, idx) => {
                  const h = problemView === 'bottleneck' ? 38 + idx * 8 : 22;
                  const y = problemView === 'bottleneck' ? 56 - idx * 8 : 72;
                  return (
                    <g key={x}>
                      <rect
                        x={x}
                        y={y}
                        width="34"
                        height={h}
                        rx="4"
                        fill={problemView === 'bottleneck' ? (idx > 2 ? '#0369A1' : '#7DD3FC') : '#059669'}
                        className="transition-all duration-300"
                      />
                      <text
                        x={x + 17}
                        y="87"
                        textAnchor="middle"
                        fontSize="7.5"
                        fontWeight="600"
                        fill={problemView === 'bottleneck' ? (idx > 2 ? '#FFFFFF' : '#0C4A6E') : '#FFFFFF'}
                      >
                        {problemView === 'bottleneck' ? 'AD+MSG' : 'FINAL'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <p className={`text-xs font-mono pt-3.5 border-t border-slate-100 mt-3 w-full ${problemView === 'bottleneck' ? 'text-sky-800' : 'text-emerald-800'}`}>
              {problemView === 'bottleneck'
                ? 'Impact: +16 blocks / 314 KB in 10 intervals (ads alone)'
                : 'Gain: 0 KB advertisement bloat on-chain'}
            </p>
          </button>
        </div>
      </div>
    );
  }

  // Slide 5: Main Idea / Core Insight (Interactive Mechanism -> Settlement Ledger Mapping)
  const mechanisms = [
    {
      num: '1',
      title: 'Off-Chain Advertisement Database (AD)',
      desc: 'Keeps noisy hourly offers & demands out of blockchain blocks.',
      solves: 'Solves Storage Bloat',
      color: 'text-sky-700',
      linkedLedgerIdx: 0,
      ledgerNote: 'Eliminates 16 blocks (314 KB) of hourly offer noise per 10 intervals so Block headers stay lean.',
    },
    {
      num: '2',
      title: 'Reputation & Location-Aware Prioritization',
      desc: 'Groups nearby, reliable peers first to cut negotiation chatter.',
      solves: 'Solves Negotiation Overhead',
      color: 'text-emerald-700',
      linkedLedgerIdx: 3,
      ledgerNote: 'DR Smart Contract updates reputation scores after each delivery—feeding directly into next hour’s Priority Groups.',
    },
    {
      num: '3',
      title: 'Decentralized Lagrangian Optimization',
      desc: 'Peers negotiate directly without exposing private cost/utility curves.',
      solves: 'Eliminates Trusted Broker',
      color: 'text-amber-700',
      linkedLedgerIdx: 1,
      ledgerNote: 'Off-chain iterations converge privately, then lock payment via a single dual-signed Negotiation + LP commitment.',
    },
    {
      num: '4',
      title: 'Anonymous Proof of Location (A-PoL)',
      desc: 'Verifies electrical grid distance via Merkle CoL without leaking identity.',
      solves: 'Protects Household Privacy',
      color: 'text-indigo-700',
      linkedLedgerIdx: 2,
      ledgerNote: 'Verified CoL + Smart Meter Energy Injection (EI) confirm physical location and delivery without revealing homeowner identity.',
    },
  ];
  const selectedMech = mechanisms.find((m) => m.num === activeMechanism) ?? mechanisms[0];
  const ledgerItems = [
    'Final dual-signed Negotiation Transaction',
    'Consumer Late Payment (LP) Transaction',
    'Smart Meter Energy Injection (EI) Proof',
    'Dispute Resolution (DR) Smart Contract',
  ];

  return (
    <div className="flex flex-col justify-between h-full gap-4">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 mb-1.5">
          Section 2 · Main Research Idea
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-2">
          Core Insight: Use Blockchain Selectively, Not Everywhere
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Participants preferentially trade with nearby, trustworthy partners, negotiate privately off-chain, and commit
          only finalized verifiable settlements to the public blockchain. Click a mechanism to trace its ledger link.
        </p>
      </div>

      {/* Interactive Funnel Infographic: 4 Mechanisms -> Lightweight On-Chain Settlement */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex-1 min-h-0 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
          <div className="lg:col-span-6 space-y-2">
            {mechanisms.map((row) => {
              const isSelected = row.num === selectedMech.num;
              return (
                <button
                  key={row.num}
                  type="button"
                  onClick={() => setActiveMechanism(row.num)}
                  className={`interactive-card w-full text-left rounded-lg px-4 py-2.5 border flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`font-mono text-xs font-semibold mt-0.5 ${isSelected ? 'text-emerald-300' : row.color}`}>
                      0{row.num}
                    </span>
                    <div>
                      <h3 className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-900'}`}>{row.title}</h3>
                      <p className={`text-xs ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>{row.desc}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium whitespace-nowrap shrink-0 hidden sm:inline ${isSelected ? 'text-emerald-300' : row.color}`}>
                    {row.solves}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-1 flex justify-center">
            <ArrowRight className="w-7 h-7 text-emerald-600 rotate-90 lg:rotate-0 transition-transform" />
          </div>

          <div className="lg:col-span-4 bg-slate-900 text-white rounded-xl p-5 flex flex-col justify-between h-full">
            <div>
              <p className="text-xs font-mono font-medium text-emerald-400 mb-1.5">
                Minimal On-Chain Footprint
              </p>
              <h3 className="font-display text-xl font-semibold leading-snug mb-2.5">
                Verifiable Settlement Ledger
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Only transactions requiring cryptographic trust and financial auditability are stored on-chain:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {ledgerItems.map((label, idx) => {
                  const isHighlighted = idx === selectedMech.linkedLedgerIdx;
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md transition-colors ${
                        isHighlighted ? 'bg-emerald-500/20 text-white font-medium' : 'text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${isHighlighted ? 'text-emerald-300' : 'text-emerald-500/70'}`} />
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-700 text-xs text-slate-300 leading-snug" data-testid="mechanism-ledger-note">
              <span className="font-mono text-emerald-300 font-semibold">Link 0{selectedMech.num}:</span>{' '}
              {selectedMech.ledgerNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
