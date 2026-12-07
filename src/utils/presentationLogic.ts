export interface SectionDefinition {
  id: string;
  number: number;
  label: string;
  shortLabel: string;
  startSlide: number; // 1-indexed
  endSlide: number; // 1-indexed
}

export const PAPER_SECTIONS: SectionDefinition[] = [
  { id: 'intro', number: 1, label: 'Introduction & Background', shortLabel: 'Intro', startSlide: 1, endSlide: 3 },
  { id: 'problem', number: 2, label: 'Research Problem & Main Idea', shortLabel: 'Problem', startSlide: 4, endSlide: 5 },
  { id: 'architecture', number: 3, label: 'Architecture & Market Model', shortLabel: 'Architecture', startSlide: 6, endSlide: 8 },
  { id: 'settlement', number: 4, label: 'Decentralized Optimization', shortLabel: 'Optimization', startSlide: 9, endSlide: 10 },
  { id: 'stages', number: 5, label: 'Four-Stage Trading Framework', shortLabel: '4 Stages', startSlide: 11, endSlide: 14 },
  { id: 'apol', number: 6, label: 'Anonymous Proof of Location', shortLabel: 'A-PoL', startSlide: 15, endSlide: 16 },
  { id: 'results', number: 7, label: 'Experimental Results', shortLabel: 'Results', startSlide: 17, endSlide: 20 },
  { id: 'conclusion', number: 8, label: 'Limitations & Conclusion', shortLabel: 'Conclusion', startSlide: 21, endSlide: 22 },
];

export const TOTAL_SLIDES = 22;
export const BASE_SLIDE_WIDTH = 1280;
export const BASE_SLIDE_HEIGHT = 720;

export function computeSlideFitScale(
  availableWidth: number,
  availableHeight: number,
  baseWidth: number = BASE_SLIDE_WIDTH,
  baseHeight: number = BASE_SLIDE_HEIGHT
): number {
  if (
    !Number.isFinite(availableWidth) ||
    !Number.isFinite(availableHeight) ||
    availableWidth <= 0 ||
    availableHeight <= 0 ||
    baseWidth <= 0 ||
    baseHeight <= 0
  ) {
    return 1;
  }
  const rawScale = Math.min(availableWidth / baseWidth, availableHeight / baseHeight);
  return Math.max(0.25, Math.min(2.5, Number(rawScale.toFixed(4))));
}

export function clampSlideIndex(index: number, total: number = TOTAL_SLIDES): number {
  if (!Number.isFinite(index) || total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, Math.round(index)));
}

export function getSectionForSlide(slideIndexZeroBased: number): SectionDefinition {
  const slideNum = clampSlideIndex(slideIndexZeroBased) + 1;
  const match = PAPER_SECTIONS.find((s) => slideNum >= s.startSlide && slideNum <= s.endSlide);
  return match ?? PAPER_SECTIONS[0];
}

export function getDeckProgressPercent(slideIndexZeroBased: number, total: number = TOTAL_SLIDES): number {
  if (total <= 1) return 100;
  const clamped = clampSlideIndex(slideIndexZeroBased, total);
  return Math.round(((clamped + 1) / total) * 100);
}

// Interactive Slide 8: Electrical Distance & Grid Service Charge (GSC) Model
export interface BusPeerOption {
  id: string;
  label: string;
  busNumber: number;
  electricalHops: number;
  ptdfImpact: number; // relative sensitivity factor (0..1)
  gscCentsPerKwh: number;
  lineLossPercent: number;
  gridStressLabel: 'Low Local Load' | 'Moderate Corridor' | 'Heavy Long-Path';
}

export const BUS_PEER_OPTIONS: BusPeerOption[] = [
  {
    id: 'local',
    label: 'Adjacent Rooftop Solar (Bus 7)',
    busNumber: 7,
    electricalHops: 1,
    ptdfImpact: 0.14,
    gscCentsPerKwh: 0.42,
    lineLossPercent: 1.2,
    gridStressLabel: 'Low Local Load',
  },
  {
    id: 'mid',
    label: 'Same-Feeder Battery (Bus 12)',
    busNumber: 12,
    electricalHops: 4,
    ptdfImpact: 0.48,
    gscCentsPerKwh: 1.35,
    lineLossPercent: 3.8,
    gridStressLabel: 'Moderate Corridor',
  },
  {
    id: 'distant',
    label: 'Far-Feeder Producer (Bus 29)',
    busNumber: 29,
    electricalHops: 9,
    ptdfImpact: 0.89,
    gscCentsPerKwh: 2.85,
    lineLossPercent: 8.4,
    gridStressLabel: 'Heavy Long-Path',
  },
];

export function computeTradeCostWithGsc(
  energyKwh: number,
  baseEnergyPriceCents: number,
  peer: BusPeerOption
): {
  energySubtotalCents: number;
  gscTotalCents: number;
  totalCostCents: number;
  estimatedLossKwh: number;
} {
  const safeKwh = Math.max(0, energyKwh);
  const energySubtotalCents = Number((safeKwh * baseEnergyPriceCents).toFixed(2));
  const gscTotalCents = Number((safeKwh * peer.gscCentsPerKwh).toFixed(2));
  const totalCostCents = Number((energySubtotalCents + gscTotalCents).toFixed(2));
  const estimatedLossKwh = Number(((safeKwh * peer.lineLossPercent) / 100).toFixed(2));
  return { energySubtotalCents, gscTotalCents, totalCostCents, estimatedLossKwh };
}

// Interactive Slide 12: Stage 2 Prioritization Model (Reputation + Electrical Proximity)
export interface CandidatePartner {
  id: string;
  name: string;
  bus: string;
  reputationScore: number; // 0 to 100
  proximityScore: number; // 0 to 100 (higher = electrically closer)
  offerPriceCents: number;
  availableKwh: number;
}

export interface RankedPartner extends CandidatePartner {
  combinedScore: number;
  priorityGroup: 1 | 2 | 3;
}

export const CANDIDATE_PARTNERS: CandidatePartner[] = [
  { id: 'p1', name: 'Solar Home A', bus: 'Bus 6', reputationScore: 95, proximityScore: 92, offerPriceCents: 11.2, availableKwh: 6.5 },
  { id: 'p2', name: 'Neighborhood PV B', bus: 'Bus 8', reputationScore: 68, proximityScore: 96, offerPriceCents: 10.9, availableKwh: 5.0 },
  { id: 'p3', name: 'Trusted Micro-Battery C', bus: 'Bus 19', reputationScore: 98, proximityScore: 44, offerPriceCents: 11.4, availableKwh: 8.0 },
  { id: 'p4', name: 'Community Solar D', bus: 'Bus 14', reputationScore: 82, proximityScore: 72, offerPriceCents: 11.6, availableKwh: 4.5 },
  { id: 'p5', name: 'Distant Commercial E', bus: 'Bus 28', reputationScore: 91, proximityScore: 22, offerPriceCents: 10.7, availableKwh: 10.0 },
  { id: 'p6', name: 'New Prosumer F', bus: 'Bus 24', reputationScore: 54, proximityScore: 38, offerPriceCents: 11.8, availableKwh: 3.5 },
];

export function computePartnerPriorities(
  partners: CandidatePartner[],
  reputationWeightRatio: number // 0..1, proximityWeight = 1 - reputationWeightRatio
): RankedPartner[] {
  const wRep = Math.max(0, Math.min(1, reputationWeightRatio));
  const wProx = 1 - wRep;

  const scored = partners
    .map((p) => ({
      ...p,
      combinedScore: Number((p.reputationScore * wRep + p.proximityScore * wProx).toFixed(1)),
    }))
    .sort((a, b) => b.combinedScore - a.combinedScore);

  return scored.map((p, idx) => ({
    ...p,
    priorityGroup: idx < 2 ? 1 : idx < 4 ? 2 : 3,
  }));
}

// Interactive Slide 14: Stage 4 Settlement & Dispute Resolution (DR) Smart Contract
export interface SettlementOutcome {
  agreedKwh: number;
  deliveredKwh: number;
  fulfillmentRatio: number;
  agreedPaymentCents: number;
  finalProducerPayoutCents: number;
  consumerRefundCents: number;
  disputeTriggered: boolean;
  reputationDelta: number;
  statusLabel: 'Settled in Full' | 'DR Contract Adjusted';
}

export function computeSettlementOutcome(
  agreedKwh: number,
  deliveredKwh: number,
  priceCentsPerKwh: number
): SettlementOutcome {
  const safeAgreed = Math.max(0.1, agreedKwh);
  const clampedDelivered = Math.max(0, Math.min(safeAgreed, deliveredKwh));
  const fulfillmentRatio = Number((clampedDelivered / safeAgreed).toFixed(2));
  const agreedPaymentCents = Number((safeAgreed * priceCentsPerKwh).toFixed(2));
  const disputeTriggered = clampedDelivered < safeAgreed;
  const finalProducerPayoutCents = Number((clampedDelivered * priceCentsPerKwh).toFixed(2));
  const consumerRefundCents = Number((agreedPaymentCents - finalProducerPayoutCents).toFixed(2));
  const reputationDelta = disputeTriggered ? -Math.max(4, Math.round((1 - fulfillmentRatio) * 30)) : 3;

  return {
    agreedKwh: safeAgreed,
    deliveredKwh: clampedDelivered,
    fulfillmentRatio,
    agreedPaymentCents,
    finalProducerPayoutCents,
    consumerRefundCents,
    disputeTriggered,
    reputationDelta,
    statusLabel: disputeTriggered ? 'DR Contract Adjusted' : 'Settled in Full',
  };
}

// Exact Experimental Benchmarks from Section 7 of Khorasany et al. (2021)
export const PAPER_BENCHMARKS = {
  negotiation: {
    commsWithoutPrioritization: 252,
    commsWithPrioritization: 63,
    iterationsWithoutPrioritization: 206,
    iterationsWithPrioritization: 163,
    timeWithoutPrioritizationSec: 1.11,
    timeWithPrioritizationSec: 0.65,
  },
  gridVsP2P: {
    importedGridOnlyKwh: 119,
    importedP2PKwh: 22.31,
    exportedGridOnlyKwh: 105,
    exportedP2PKwh: 8.46,
    consumerWelfareGridOnlyCents: -4143.04,
    consumerWelfareP2PCents: 62.73,
    producerWelfareGridOnlyCents: -302.03,
    producerWelfareP2PCents: 242.64,
  },
  storage: {
    onChainBlocksTenIntervals: 16,
    onChainSizeKbTenIntervals: 314,
  },
  apolLatencyMs: {
    generateCol: 663.2,
    verifyCol: 1795,
  },
} as const;

export function computeBenchmarkDeltas() {
  const n = PAPER_BENCHMARKS.negotiation;
  const g = PAPER_BENCHMARKS.gridVsP2P;
  return {
    commsReductionPct: Math.round(((n.commsWithoutPrioritization - n.commsWithPrioritization) / n.commsWithoutPrioritization) * 100),
    iterationsReductionPct: Number((((n.iterationsWithoutPrioritization - n.iterationsWithPrioritization) / n.iterationsWithoutPrioritization) * 100).toFixed(1)),
    timeReductionPct: Math.round(((n.timeWithoutPrioritizationSec - n.timeWithPrioritizationSec) / n.timeWithoutPrioritizationSec) * 100),
    importReductionPct: Number((((g.importedGridOnlyKwh - g.importedP2PKwh) / g.importedGridOnlyKwh) * 100).toFixed(1)),
    exportReductionPct: Number((((g.exportedGridOnlyKwh - g.exportedP2PKwh) / g.exportedGridOnlyKwh) * 100).toFixed(1)),
    consumerWelfareGainCents: Number((g.consumerWelfareP2PCents - g.consumerWelfareGridOnlyCents).toFixed(2)),
    producerWelfareGainCents: Number((g.producerWelfareP2PCents - g.producerWelfareGridOnlyCents).toFixed(2)),
  };
}
