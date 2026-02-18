import { MarketIntelligence } from "./marketIntelligenceService";

export function calculateFeasibility(intel: MarketIntelligence): number {

  const score =
      0.4 * intel.sentimentScore +
      0.3 * intel.demandScore +
      0.2 * (100 - intel.competitionScore) +
      0.1 * (100 - intel.riskScore);

  return Math.round(score);
}
