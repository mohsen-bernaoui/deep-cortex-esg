// How far each pillar's forecasts can be trusted.
// A model is "reliable" when it explains at least 70% of the variation it was tested on (R² >= 0.7).
// R² has no lower bound (a bad model can score -1e22), so shares are reported, never averages.
const RELIABLE_R2 = 0.7;
const WEIGHTS = { environment: 0.3, social: 0.3, governance: 0.4 };

const isReliable = (metric) => (metric.performance_metrics?.R2 ?? -Infinity) >= RELIABLE_R2;

const share = (metrics) =>
  metrics.length ? metrics.filter(isReliable).length / metrics.length : 0;

function scoreModels({ environment = [], social = [], governance = [] }) {
  const shares = {
    environment: share(environment),
    social: share(social),
    governance: share(governance),
  };
  const all = [...environment, ...social, ...governance];
  return {
    environment: Math.round(shares.environment * 100),
    social: Math.round(shares.social * 100),
    governance: Math.round(shares.governance * 100),
    overall: Math.round(
      100 * Object.entries(WEIGHTS).reduce((sum, [pillar, weight]) => sum + shares[pillar] * weight, 0)
    ),
    dataQuality: share(all),
    dataCompleteness: Math.min(1, all.length / 30),
  };
}

module.exports = { RELIABLE_R2, scoreModels };
