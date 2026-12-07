export interface SlideMeta {
  number: number; // 1..22
  sectionId: string;
  sectionLabel: string;
  title: string;
  subtitle: string;
  summaryPoints: string[];
  speakerNotes: string;
  figureCaption: string;
}

export const SLIDES_DATA: SlideMeta[] = [
  // SECTION 1: INTRODUCTION & BACKGROUND (Slides 1–3)
  {
    number: 1,
    sectionId: 'intro',
    sectionLabel: 'Section 1 · Introduction & Background',
    title: 'Lightweight Blockchain Framework for Location-Aware Peer-to-Peer Energy Trading',
    subtitle: 'How neighborhoods with rooftop solar, home batteries, and EVs can trade clean electricity directly—fast, fairly, privately, and without overloading the grid.',
    summaryPoints: [
      'Authors: Mohsen Khorasany, Ali Dorri, Reza Razzaghi, Raja Jurdak',
      'Published in International Journal of Electrical Power & Energy Systems (2021)',
      'Bridges blockchain settlement, decentralized economics, physical grid distance, and privacy',
    ],
    speakerNotes:
      'Welcome everyone. Today we explore a landmark 2021 paper by Khorasany, Dorri, Razzaghi, and Jurdak that tackles a practical question for modern clean energy: if my house generates extra solar power at noon, how can I sell it directly to my neighbor without needing a slow, expensive central broker—and without breaking the physical power lines between us?',
    figureCaption: 'Fig. 1 — Neighborhood prosumers exchanging electricity physically over local feeders while settling agreements on a lightweight ledger.',
  },
  {
    number: 2,
    sectionId: 'intro',
    sectionLabel: 'Section 1 · Introduction & Background',
    title: 'The Energy Transition: From One-Way Grids to Active Prosumers',
    subtitle: 'Distributed Energy Resources (DERs) transform passive electricity customers into active producers and consumers.',
    summaryPoints: [
      'Legacy grids push power one way from large central power plants to passive homes',
      'Rooftop solar, home batteries, and electric vehicles allow ordinary households to generate surplus electricity',
      'Prosumers both consume and produce power, requiring flexible local coordination',
    ],
    speakerNotes:
      'For over a century, electricity flowed in one direction: huge power plants generated electricity and shipped it outward to homes. Today, rooftop solar panels, home batteries, and electric vehicles turn ordinary households into prosumers—participants who both consume and produce power. Use the toggle on this diagram to compare the legacy one-way grid with a peer-to-peer prosumer network.',
    figureCaption: 'Fig. 2 — Comparison between centralized one-way generation and distributed bidirectional prosumer energy flows.',
  },
  {
    number: 3,
    sectionId: 'intro',
    sectionLabel: 'Section 1 · Introduction & Background',
    title: 'Peer-to-Peer & Transactive Energy: Economic Promise Meets Grid Physics',
    subtitle: 'Price signals coordinate local supply and demand, yet every digital trade must respect real electrical wires.',
    summaryPoints: [
      'P2P trading lets surplus solar homes sell directly to nearby buyers with greater supplier choice',
      'Transactive Energy (TE) uses economic price signals to balance production and consumption',
      'Distant trades increase transmission costs, energy losses, and the risk of line overloading',
      'Blockchain offers decentralized trust and verification, but naive designs add heavy overhead',
    ],
    speakerNotes:
      'Peer-to-Peer trading is closely tied to Transactive Energy—using prices as a coordination language so households decide when to buy or sell. Unlike trading digital files, however, electricity obeys physics: selling power to someone miles away across congested wires wastes energy as heat and risks overloading lines. Blockchain helps peers trust each other without a central authority, but standard blockchains are far too heavy for busy smart grids.',
    figureCaption: 'Fig. 3 — The four core requirements balancing economic coordination, trust, and physical grid health.',
  },

  // SECTION 2: RESEARCH PROBLEM & MAIN IDEA (Slides 4–5)
  {
    number: 4,
    sectionId: 'problem',
    sectionLabel: 'Section 2 · Research Problem & Main Idea',
    title: 'Three Bottlenecks Limiting Existing Blockchain P2P Energy Markets',
    subtitle: 'Why conventional blockchain energy frameworks struggle to scale as neighborhoods grow.',
    summaryPoints: [
      'Negotiation Overhead: Repeated all-to-all price negotiations explode in message count as users grow',
      'Trusted Third Parties: Independent market supervisors re-introduce centralization and leak private data',
      'Blockchain Bloat: Storing every advertisement and back-and-forth message on-chain overwhelms validators',
    ],
    speakerNotes:
      'The authors pinpoint three concrete obstacles that hold back earlier blockchain energy trading proposals. First, if every seller negotiates simultaneously with every buyer, network messages explode. Second, relying on a supervising third party undermines decentralization and exposes private household trading habits. Third, dumping every energy ad and negotiation message onto the blockchain rapidly bloats storage for grid validators.',
    figureCaption: 'Fig. 4 — Diagnostic breakdown of communication, trust, and storage bottlenecks in existing P2P blockchain systems.',
  },
  {
    number: 5,
    sectionId: 'problem',
    sectionLabel: 'Section 2 · Research Problem & Main Idea',
    title: 'The Core Idea: Lightweight, Location-Aware & Privacy-Preserving by Design',
    subtitle: 'Instead of forcing blockchain to do everything, four targeted mechanisms work together.',
    summaryPoints: [
      'Prioritize nearby and trustworthy peers first so negotiations stay small and local',
      'Negotiate directly using decentralized optimization without exposing private cost or utility data',
      'Verify electrical location anonymously via cryptographic certificates (A-PoL)',
      'Record only finalized settlement transactions on the public blockchain',
    ],
    speakerNotes:
      'Here is the paper’s central philosophy: treat blockchain as a surgical verification tool, not a dumping ground. By combining off-chain ads, reputation-and-distance partner prioritization, private local negotiation, and anonymous location verification, only final agreed settlements ever touch the blockchain.',
    figureCaption: 'Fig. 5 — Architectural funnel showing how four complementary mechanisms keep on-chain ledger load minimal.',
  },

  // SECTION 3: PROPOSED ARCHITECTURE & MARKET MODEL (Slides 6–8)
  {
    number: 6,
    sectionId: 'architecture',
    sectionLabel: 'Section 3 · Proposed Architecture & Market Model',
    title: 'Two-Layer System Architecture: Physical Grid Meets Information Ledger',
    subtitle: 'Separating physical electricity delivery from digital discovery, negotiation, and verification.',
    summaryPoints: [
      'Physical Layer: Electricity distribution network, feeders, smart meters, and physical power paths',
      'Information Layer: Communication channels for advertising, partner discovery, negotiation, and public blockchain',
      'Every valid market trade requires both cryptographic agreement and an intact physical electrical path',
    ],
    speakerNotes:
      'Figure 1 of the paper organizes the system into two synchronized layers. At the bottom sits the Physical Layer—the real distribution wires carrying electrons between homes. Above it sits the Information Layer—where agents discover offers, negotiate terms, and commit final deals to the public blockchain. Click the layer filter on the diagram to inspect each plane independently.',
    figureCaption: 'Fig. 6 — Interactive two-layer architecture aligning electrical distribution lines with the public blockchain transaction plane.',
  },
  {
    number: 7,
    sectionId: 'architecture',
    sectionLabel: 'Section 3 · Proposed Architecture & Market Model',
    title: 'Market Agents & The Social Welfare Maximization Objective',
    subtitle: 'Designing market economics so both solar producers and energy consumers come out ahead.',
    summaryPoints: [
      'Producers generate surplus power (with generation costs) and sell to peers or back to the main grid',
      'Consumers have utility functions reflecting satisfaction from energy use and buy from peers or the grid',
      'Prosumers fluidly switch roles depending on hourly production vs. consumption',
      'Market goal: maximize combined Social Welfare across all participants net of grid infrastructure fees',
    ],
    speakerNotes:
      'In economics, a healthy market maximizes social welfare—the combined benefit of every seller and every buyer. Producers aim to cover generation costs and earn fair revenue; consumers aim to satisfy their energy needs at attractive prices. The main utility grid stays connected as a reliable fallback whenever local supply and demand do not perfectly match.',
    figureCaption: 'Fig. 7 — Economic value flows between producers, consumers, prosumers, and the fallback utility grid.',
  },
  {
    number: 8,
    sectionId: 'architecture',
    sectionLabel: 'Section 3 · Proposed Architecture & Market Model',
    title: 'Location Awareness: Electrical Distance & Grid Service Charge (GSC)',
    subtitle: 'Power Transfer Distribution Factors (PTDFs) turn physical grid proximity into a clear price signal.',
    summaryPoints: [
      'Electrical distance is estimated via PTDFs—measuring how a trade shifts power flows across grid lines',
      'Closer peers incur a lower Grid Service Charge (GSC); electrically distant trades cost more',
      'Acts as a decentralized economic incentive rather than heavy centralized power-flow optimization',
      'Encourages local neighborhood trading, reduces energy losses, and prevents line congestion',
    ],
    speakerNotes:
      'How do we steer trades toward nearby neighbors without a central dictator controlling every wire? The authors introduce a Grid Service Charge calculated from Power Transfer Distribution Factors, or PTDFs. Try selecting an adjacent rooftop peer versus a distant bus peer in the interactive feeder diagram: electrical distance raises the GSC, naturally rewarding local trades.',
    figureCaption: 'Fig. 8 — Interactive feeder explorer illustrating how PTDF-based electrical distance shapes Grid Service Charges and losses.',
  },

  // SECTION 4: DECENTRALIZED MARKET SETTLEMENT (Slides 9–10)
  {
    number: 9,
    sectionId: 'settlement',
    sectionLabel: 'Section 4 · Decentralized Market Settlement',
    title: 'Privacy-Preserving Decentralized Optimization via Lagrangian Relaxation',
    subtitle: 'Peers iteratively converge on mutually acceptable prices and quantities while keeping private economics secret.',
    summaryPoints: [
      'Each participant solves its own local optimization problem rather than uploading private data to a center',
      'Formulated via Lagrangian relaxation and solved iteratively using the sub-gradient projection method',
      'Only proposed prices and energy quantities are exchanged—generation costs and utility curves stay private',
    ],
    speakerNotes:
      'A classic dilemma in market optimization is privacy: a central clearinghouse usually demands everyone’s private cost curves and consumption preferences. Using Lagrangian relaxation and sub-gradient projection, each peer runs a small local math update and exchanges only candidate prices and kWh quantities until both sides converge on an equilibrium.',
    figureCaption: 'Fig. 9 — Iterative price and energy quantity convergence curve under decentralized sub-gradient projection.',
  },
  {
    number: 10,
    sectionId: 'settlement',
    sectionLabel: 'Section 4 · Decentralized Market Settlement',
    title: 'Why Decentralized Settlement Outperforms Central Market Operators',
    subtitle: 'Eliminating single-point data exposure while scaling across autonomous prosumer households.',
    summaryPoints: [
      'Centralized clearing exposes sensitive cost/consumption profiles and creates a single point of failure',
      'Decentralized settlement preserves household economic privacy and distributes computation across agents',
      'Operational and transaction constraints are satisfied naturally at convergence without a central broker',
    ],
    speakerNotes:
      'Side by side, the architectural difference is stark. In a centralized market, one operator sees everything and calculates every trade. In Khorasany et al.’s decentralized market, intelligence lives at the edge—every prosumer protects its own economic secrets while still reaching a globally coherent, constraint-respecting agreement.',
    figureCaption: 'Fig. 10 — Structural comparison of information exposure and computational topology: Centralized vs. Decentralized settlement.',
  },

  // SECTION 5: FOUR STAGES OF THE TRADING FRAMEWORK (Slides 11–14)
  {
    number: 11,
    sectionId: 'stages',
    sectionLabel: 'Section 5 · Four-Stage Trading Framework',
    title: 'End-to-End 4-Stage Lifecycle & Stage 1: Off-Chain Advertisement',
    subtitle: 'Keeping noisy hourly market announcements off the blockchain via an Advertisement Database (AD).',
    summaryPoints: [
      'Four sequential stages per 1-hour interval: 1. Advertisement → 2. Prioritization → 3. Negotiation → 4. Settlement',
      'Producers publish price, kWh available, and reputation; consumers publish energy demand',
      'Stored in an off-chain Advertisement Database (AD): readable by all peers, editable only by the grid operator',
      'Prevents high-frequency market ads from permanently bloating blockchain storage',
    ],
    speakerNotes:
      'Section 5 of the paper walks through the four stages executed every one-hour market interval. Stage 1 is Advertisement. Rather than broadcasting every temporary hourly listing onto an immutable blockchain forever, offers live in an off-chain Advertisement Database maintained by the grid operator—anyone can read offers, while only authorized updates modify entries.',
    figureCaption: 'Fig. 11 — Four-stage market pipeline highlighting Stage 1 off-chain Advertisement Database read/write boundaries.',
  },
  {
    number: 12,
    sectionId: 'stages',
    sectionLabel: 'Section 5 · Four-Stage Trading Framework',
    title: 'Stage 2: Smart Partner Prioritization via Reputation & Proximity',
    subtitle: 'Ranking peers into Priority Groups so participants negotiate with their best matches first.',
    summaryPoints: [
      'Each peer evaluates candidates on two criteria: historical delivery Reputation and electrical Proximity',
      'Participants set personal preference weights—favoring reliability, local closeness, or a balance',
      'Candidates are partitioned into Priority Groups; negotiation starts with Group 1 and expands only if needed',
      'Eliminates wasteful simultaneous negotiation with every agent in the grid',
    ],
    speakerNotes:
      'Stage 2 is the secret weapon behind the framework’s 41% speed boost. Instead of haggling with every seller across the city at once, each participant scores potential partners by reputation and electrical proximity. Drag the preference slider right here on the slide to see how shifting weight between Reputation and Proximity dynamically reorders Priority Groups 1, 2, and 3.',
    figureCaption: 'Fig. 12 — Interactive partner prioritization model partitioning candidates into sequential negotiation groups.',
  },
  {
    number: 13,
    sectionId: 'stages',
    sectionLabel: 'Section 5 · Four-Stage Trading Framework',
    title: 'Stage 3: Selective Bilateral Negotiation & Minimal On-Chain Commit',
    subtitle: 'Off-chain iterative bargaining followed by a single dual-signed blockchain record.',
    summaryPoints: [
      'Participants execute iterative decentralized optimization exclusively with their active Priority Group',
      'The grid operator supplies the Grid Service Charge (GSC) based on electrical distance between peers',
      'Once prices and energy quantities converge, both sides cryptographically sign the Negotiation Transaction',
      'Only this final mutually agreed transaction is committed to the blockchain—zero intermediate message clutter',
    ],
    speakerNotes:
      'In Stage 3, peers conduct rapid off-chain price and quantity iterations using the Lagrangian algorithm while factoring in the grid operator’s GSC. Every back-and-forth counteroffer stays strictly off-chain. Only when both parties lock in terms and apply their digital signatures does one compact Negotiation Transaction enter the blockchain.',
    figureCaption: 'Fig. 13 — Sequence diagram showing off-chain convergence, GSC lookup, dual signing, and single on-chain commit.',
  },
  {
    number: 14,
    sectionId: 'stages',
    sectionLabel: 'Section 5 · Four-Stage Trading Framework',
    title: 'Stage 4: Delivery Verification & Dispute Resolution Smart Contract',
    subtitle: 'Linking cryptographic payments directly to smart-meter-verified physical electricity injection.',
    summaryPoints: [
      'Consumer issues a Late Payment (LP) transaction referencing the signed Negotiation Transaction',
      'Producer injects electricity into the grid; its smart meter emits an Energy Injection (EI) transaction',
      'Blockchain verifies linked references, cryptographic signatures, and physical delivery before settling',
      'Dispute Resolution (DR) smart contract proportionally adjusts payment and lowers reputation if delivery falls short',
    ],
    speakerNotes:
      'What stops a seller from taking money and failing to deliver power? Stage 4 links money directly to metered physics. Use the scenario toggle on this slide to compare a Full Delivery settlement against a 60% Partial Delivery: the Dispute Resolution smart contract automatically recalculates payout to match actual injected kWh, refunds the buyer, and reduces the seller’s reputation score.',
    figureCaption: 'Fig. 14 — Interactive settlement & Dispute Resolution (DR) smart contract flow connecting LP, EI, and reputation.',
  },

  // SECTION 6: ANONYMOUS PROOF OF LOCATION (A-PoL) (Slides 15–16)
  {
    number: 15,
    sectionId: 'apol',
    sectionLabel: 'Section 6 · Anonymous Proof of Location (A-PoL)',
    title: 'The Privacy Paradox: Proving Grid Location Without Exposing Identity',
    subtitle: 'Resolving the tension between distance-based grid pricing and household privacy.',
    summaryPoints: [
      'Accurate Grid Service Charges require verifying each participant’s true electrical location on the network',
      'Directly broadcasting real addresses and identities exposes sensitive household energy habits',
      'Solution: Anonymous Proof of Location (A-PoL) issues a verifiable Certificate of Location (CoL)',
      'Peers confirm a trading partner’s grid position without ever learning who that participant actually is',
    ],
    speakerNotes:
      'Location-aware pricing creates a subtle privacy dilemma. To charge fair distance fees, the market must trust that you really live at Bus 7—otherwise a distant seller could spoof a nearby location to dodge fees. Yet sharing your exact address and identity with strangers reveals when you are home or away. The authors solve this with Anonymous Proof of Location, or A-PoL.',
    figureCaption: 'Fig. 15 — Balancing location verifiability for Grid Service Charges against cryptographic identity anonymity.',
  },
  {
    number: 16,
    sectionId: 'apol',
    sectionLabel: 'Section 6 · Anonymous Proof of Location (A-PoL)',
    title: 'Inside A-PoL: Smart Meters, Blind CA Checks & Merkle Tree Proofs',
    subtitle: 'A four-step cryptographic handshake enabling anonymous, verifiable Certificates of Location.',
    summaryPoints: [
      'Setup: Smart meters receive cryptographic keys at installation; CA links meter public key to true location',
      'Peer Verifier: Requester picks another registered smart meter to act as an independent Verifier',
      'Blind Verification: Verifier checks authenticity with the CA—CA confirms validity without revealing true location',
      'Merkle Tree Proof: Signed CoL plus a Merkle tree of multiple public keys proves ownership while hiding identity',
    ],
    speakerNotes:
      'Let’s walk through A-PoL step by step using the interactive stepper. During installation, the Certificate Authority binds each smart meter’s key to its real bus location. Later, a meter asks a peer meter to verify it; the CA confirms the meter is genuine without exposing its location to the verifier; and a Merkle tree of multiple public keys lets the owner prove certificate validity anonymously.',
    figureCaption: 'Fig. 16 — Interactive 4-step A-PoL cryptographic protocol linking Smart Meter, Verifier, CA, and Merkle Tree.',
  },

  // SECTION 7: EXPERIMENTAL RESULTS & EVALUATION (Slides 17–20)
  {
    number: 17,
    sectionId: 'results',
    sectionLabel: 'Section 7 · Experimental Results & Evaluation',
    title: 'Experimental Testbed: IEEE 33-Bus Feeder & Resource-Constrained IoT',
    subtitle: 'Validating market economics in MATLAB and blockchain execution on Java and Raspberry Pi 2 nodes.',
    summaryPoints: [
      'Standard IEEE 33-bus distribution network modeling realistic feeder topology and electrical distances',
      '32 active market participants: 14 energy producers and 18 energy consumers across 1-hour intervals',
      'Hybrid evaluation stack: market optimization in MATLAB + blockchain protocol implemented in Java',
      '3 Raspberry Pi 2 devices benchmark real-world cryptographic latency on low-power smart grid hardware',
    ],
    speakerNotes:
      'To prove the framework works beyond theory, the authors built a realistic hybrid testbed on the classic IEEE 33-bus radial distribution grid with 14 producers and 18 consumers trading in one-hour intervals. Crucially, they tested the cryptographic A-PoL overhead directly on three Raspberry Pi 2 boards—matching the modest computing power of real smart grid edge devices.',
    figureCaption: 'Fig. 17 — Schematic of the IEEE 33-bus radial feeder testbed (14 producers, 18 consumers) and MATLAB/Java/Raspberry Pi 2 stack.',
  },
  {
    number: 18,
    sectionId: 'results',
    sectionLabel: 'Section 7 · Experimental Results & Evaluation',
    title: 'Negotiation Efficiency: 75% Fewer Messages & 41% Faster Convergence',
    subtitle: 'Partner prioritization dramatically cuts network chatter and market clearing time.',
    summaryPoints: [
      'Communications per iteration plunge from 252 to 63 (a 75% drop in per-round message traffic)',
      'Total optimization iterations drop from 206 to 163 (20.9% fewer convergence cycles)',
      'End-to-end negotiation time falls from 1.11 seconds to 0.65 seconds (~41% faster settlement)',
    ],
    speakerNotes:
      'The first headline result proves the power of Stage 2 prioritization. By focusing negotiations on top-ranked reputation and proximity groups, per-iteration communications drop by three-quarters—from 252 down to just 63—and total negotiation time shrinks by roughly 41%, from 1.11 seconds to 0.65 seconds. Toggle between metrics to inspect each exact benchmark.',
    figureCaption: 'Fig. 18 — Exact benchmark comparison without vs. with prioritization (Khorasany et al., 2021, Section 7).',
  },
  {
    number: 19,
    sectionId: 'results',
    sectionLabel: 'Section 7 · Experimental Results & Evaluation',
    title: 'Economic Welfare & Local Grid Independence: Grid-Only vs. P2P',
    subtitle: 'Direct peer trading slashes grid imports by 81% and turns negative welfare into positive gains for both sides.',
    summaryPoints: [
      'Grid energy imports plunge 81.3%: from 119 kWh (grid-only) down to 22.31 kWh (P2P)',
      'Grid energy exports drop 91.9%: from 105 kWh down to 8.46 kWh as surplus stays local',
      'Consumer welfare jumps from −4,143.04 cents to +62.73 cents (+4,205.77 cents improvement)',
      'Producer welfare rises from −302.03 cents to +242.64 cents (+544.67 cents improvement)—even after GSC fees',
    ],
    speakerNotes:
      'Does P2P trading actually pay off once Grid Service Charges are included? The simulation numbers are decisive. Over 80% of grid imports and over 91% of grid exports stay locally balanced inside the community. Consumer welfare swings by more than 4,200 cents into positive territory, and producer welfare moves from −302 cents to +242.64 cents.',
    figureCaption: 'Fig. 19 — Side-by-side energy exchange (kWh) and economic welfare (cents) comparison: Grid-Only vs. Proposed P2P.',
  },
  {
    number: 20,
    sectionId: 'results',
    sectionLabel: 'Section 7 · Experimental Results & Evaluation',
    title: 'Lightweight Ledger Footprint & Raspberry Pi 2 A-PoL Performance',
    subtitle: 'Off-chain ads eliminate 314 KB of bloat while sub-2-second proofs keep privacy practical on edge hardware.',
    summaryPoints: [
      'Advertisement benchmark (10 intervals): conventional on-chain ads generate 16 blocks and 314 KB of ledger data',
      'Off-chain Advertisement Database (AD) keeps 100% of that advertisement overhead off the blockchain',
      'A-PoL on Raspberry Pi 2: Certificate of Location generation takes 663.2 ms (~0.66 s)',
      'A-PoL on Raspberry Pi 2: Certificate verification takes 1,795 ms (~1.80 s)—practical for 1-hour intervals',
    ],
    speakerNotes:
      'Finally, the authors quantify both storage savings and privacy latency. Across just ten market intervals in the advertisement benchmark, storing ads on-chain creates 16 blocks totaling 314 KB—overhead completely eliminated by the off-chain AD. Meanwhile, running A-PoL on modest Raspberry Pi 2 hardware takes 663.2 ms to generate a location certificate and 1,795 ms to verify—well under two seconds inside a one-hour market window.',
    figureCaption: 'Fig. 20 — On-chain advertisement storage avoided (10 intervals) and A-PoL Raspberry Pi 2 execution latency.',
  },

  // SECTION 8: CONCLUSION, LIMITATIONS & FUTURE RESEARCH (Slides 21–22)
  {
    number: 21,
    sectionId: 'conclusion',
    sectionLabel: 'Section 8 · Limitations & Future Research',
    title: 'Honest Assessment: Current Limitations & Open Research Frontiers',
    subtitle: 'Acknowledging remaining trust assumptions and mapping the path to fully trustless smart grids.',
    summaryPoints: [
      'Hardware Assumption: Currently assumes smart meters are tamper-resistant—future work must relax this threat model',
      'Participant Mobility: Static bus locations work for rooftops, but mobile EVs require dynamic location proofs',
      'Residual Centralization: Both the Certificate Authority (CA) and Advertisement Database (AD) remain centrally managed',
      'Future Goal: Decentralize the AD and CA so no single trusted entity remains anywhere in the stack',
    ],
    speakerNotes:
      'Great research is candid about what remains unsolved. The authors highlight three clear limitations: smart meters are assumed tamper-resistant; fixed locations do not yet account for mobile assets like electric vehicles moving between chargers; and while trading itself is decentralized, the Certificate Authority and Advertisement Database still depend on trusted operators. Each limitation directly defines a roadmap for future work.',
    figureCaption: 'Fig. 21 — Mapping current architectural assumptions to three concrete next-generation research directions.',
  },
  {
    number: 22,
    sectionId: 'conclusion',
    sectionLabel: 'Section 8 · Conclusion & Research Contributions',
    title: 'Synthesis: What Makes Blockchain Actually Work in Smart Grids',
    subtitle: 'Successful decentralized energy markets require harmonizing distributed ledgers, economics, physics, and privacy.',
    summaryPoints: [
      'Blockchain is most effective when used selectively for verifiable settlement, not raw message storage',
      'Economic incentives (PTDF-based GSC) align local profit motives with physical grid reliability',
      'Decentralized optimization + prioritization deliver scalability (41% faster, 75% fewer messages) with data privacy',
      'Anonymous Proof of Location resolves the privacy-vs-verification conflict on real edge hardware',
    ],
    speakerNotes:
      'To close: the paper’s lasting lesson goes far beyond any single algorithm. Blockchain is never a silver bullet on its own. Real-world smart grid deployments succeed only when cryptographic settlement is thoughtfully combined with decentralized economics, physical grid awareness, and privacy-preserving verification. Thank you—and I welcome your questions.',
    figureCaption: 'Fig. 22 — Four-pillar synthesis of Khorasany et al. (2021) and complete scholarly citation.',
  },
];
