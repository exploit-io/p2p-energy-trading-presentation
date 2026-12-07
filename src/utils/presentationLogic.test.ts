import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_SLIDE_HEIGHT,
  BASE_SLIDE_WIDTH,
  BUS_PEER_OPTIONS,
  CANDIDATE_PARTNERS,
  TOTAL_SLIDES,
  clampSlideIndex,
  computeBenchmarkDeltas,
  computePartnerPriorities,
  computeSettlementOutcome,
  computeSlideFitScale,
  computeTradeCostWithGsc,
  getDeckProgressPercent,
  getSectionForSlide,
} from './presentationLogic';

test('16:9 slide fit scale preserves aspect ratio and fits cleanly inside landscape stages', () => {
  assert.equal(BASE_SLIDE_WIDTH / BASE_SLIDE_HEIGHT, 16 / 9);
  // Exact 1280x720 container -> scale 1
  assert.equal(computeSlideFitScale(1280, 720), 1);
  // Height-constrained 1440x600 stage -> bounded by 600 / 720 = 0.8333
  assert.equal(computeSlideFitScale(1440, 600), 0.8333);
  // 1920x960 projector stage -> scales up cleanly (960 / 720 = 1.3333)
  assert.equal(computeSlideFitScale(1920, 960), 1.3333);
  // Invalid inputs safely fallback to 1
  assert.equal(computeSlideFitScale(0, 0), 1);
});

test('slide navigation clamps safely and maps to correct academic sections', () => {
  assert.equal(TOTAL_SLIDES, 22);
  assert.equal(clampSlideIndex(-5), 0);
  assert.equal(clampSlideIndex(99), 21);
  assert.equal(getSectionForSlide(0).id, 'intro');
  assert.equal(getSectionForSlide(5).id, 'architecture');
  assert.equal(getSectionForSlide(10).id, 'stages');
  assert.equal(getSectionForSlide(15).id, 'apol');
  assert.equal(getSectionForSlide(18).id, 'results');
  assert.equal(getSectionForSlide(21).id, 'conclusion');
  assert.equal(getDeckProgressPercent(0), 5);
  assert.equal(getDeckProgressPercent(21), 100);
});

test('GSC calculation rewards electrically closer peers with lower fees and losses', () => {
  const localCost = computeTradeCostWithGsc(10, 12, BUS_PEER_OPTIONS[0]);
  const distantCost = computeTradeCostWithGsc(10, 12, BUS_PEER_OPTIONS[2]);

  assert.ok(localCost.gscTotalCents < distantCost.gscTotalCents);
  assert.ok(localCost.estimatedLossKwh < distantCost.estimatedLossKwh);
  assert.equal(localCost.totalCostCents, 124.2);
  assert.equal(distantCost.totalCostCents, 148.5);
});

test('Stage 2 prioritization reorders priority groups based on reputation vs proximity weights', () => {
  const proximityHeavy = computePartnerPriorities(CANDIDATE_PARTNERS, 0.1);
  const reputationHeavy = computePartnerPriorities(CANDIDATE_PARTNERS, 0.9);

  // Under proximity-heavy weighting, Neighborhood PV B (proximity 96) enters Group 1
  assert.equal(proximityHeavy[0].priorityGroup, 1);
  assert.equal(proximityHeavy[1].priorityGroup, 1);
  assert.ok(proximityHeavy.slice(0, 2).some((p) => p.id === 'p2'));

  // Under reputation-heavy weighting, Trusted Micro-Battery C (reputation 98) enters Group 1
  assert.ok(reputationHeavy.slice(0, 2).some((p) => p.id === 'p3'));
  assert.equal(reputationHeavy[5].priorityGroup, 3);
});

test('Stage 4 Dispute Resolution smart contract adjusts payout and penalizes reputation on shortfall', () => {
  const full = computeSettlementOutcome(10, 10, 12);
  assert.equal(full.disputeTriggered, false);
  assert.equal(full.finalProducerPayoutCents, 120);
  assert.equal(full.consumerRefundCents, 0);
  assert.ok(full.reputationDelta > 0);

  const partial = computeSettlementOutcome(10, 6, 12);
  assert.equal(partial.disputeTriggered, true);
  assert.equal(partial.finalProducerPayoutCents, 72);
  assert.equal(partial.consumerRefundCents, 48);
  assert.ok(partial.reputationDelta < 0);
  assert.equal(partial.statusLabel, 'DR Contract Adjusted');
});

test('paper benchmark deltas match Khorasany et al. (2021) reported improvements', () => {
  const deltas = computeBenchmarkDeltas();
  assert.equal(deltas.commsReductionPct, 75);
  assert.equal(deltas.timeReductionPct, 41);
  assert.equal(deltas.importReductionPct, 81.3);
  assert.equal(deltas.exportReductionPct, 91.9);
  assert.equal(deltas.consumerWelfareGainCents, 4205.77);
  assert.equal(deltas.producerWelfareGainCents, 544.67);
});
