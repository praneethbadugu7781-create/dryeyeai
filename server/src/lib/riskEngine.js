function calculateRisk(answers) {
  let score = 0;
  const weights = {
    screenTime: { low: 5, medium: 15, high: 25, extreme: 35 },
    sleep: { good: 0, fair: 10, poor: 20, veryPoor: 30 },
    burning: { never: 0, rarely: 8, sometimes: 18, often: 28, always: 35 },
    redness: { never: 0, rarely: 6, sometimes: 14, often: 22, always: 30 },
    contactLenses: { no: 0, occasionally: 8, daily: 15 },
    acExposure: { low: 0, medium: 10, high: 18 },
    blurredVision: { never: 0, rarely: 7, sometimes: 15, often: 24, always: 32 },
    waterIntake: { high: 0, medium: 8, low: 16, veryLow: 24 },
    blinkAwareness: { good: 0, fair: 10, poor: 20 },
  };

  score += weights.screenTime[answers.screenTime] ?? 15;
  score += weights.sleep[answers.sleep] ?? 10;
  score += weights.burning[answers.burning] ?? 10;
  score += weights.redness[answers.redness] ?? 10;
  score += weights.contactLenses[answers.contactLenses] ?? 5;
  score += weights.acExposure[answers.acExposure] ?? 8;
  score += weights.blurredVision[answers.blurredVision] ?? 10;
  score += weights.waterIntake[answers.waterIntake] ?? 8;
  score += weights.blinkAwareness[answers.blinkAwareness] ?? 10;

  const riskPercentage = Math.min(98, Math.max(8, Math.round(score * 1.15)));
  const eyeHealthScore = Math.max(12, 100 - riskPercentage);
  const confidence = Math.min(97, 72 + Math.floor(riskPercentage / 8));

  let riskLevel = "low";
  if (riskPercentage >= 65) riskLevel = "high";
  else if (riskPercentage >= 38) riskLevel = "moderate";

  const insights = buildInsights(answers, riskLevel);
  const recommendations = buildRecommendations(answers, riskLevel);
  const precautions = buildPrecautions(riskLevel);

  return {
    riskScore: riskPercentage,
    riskLevel,
    eyeHealthScore,
    confidence,
    insights,
    recommendations,
    precautions,
    screenTimeAnalysis: analyzeScreenTime(answers.screenTime),
    sleepImpactAnalysis: analyzeSleep(answers.sleep),
  };
}

function analyzeScreenTime(level) {
  const map = {
    low: "Your daily screen exposure is within a healthier range. Maintain the 20-20-20 rule during focused work.",
    medium: "Moderate screen time may contribute to reduced blink rate. Schedule micro-breaks every 30 minutes.",
    high: "Extended screen sessions are a major dry eye driver. Consider blue-light filters and intentional blinking exercises.",
    extreme: "Critical digital strain detected. Your tear film stability is likely compromised — reduce continuous screen blocks immediately.",
  };
  return map[level] || map.medium;
}

function analyzeSleep(level) {
  const map = {
    good: "Adequate sleep supports ocular surface repair and tear production rhythms.",
    fair: "Sleep quality may be limiting overnight corneal recovery. Aim for 7–8 hours consistently.",
    poor: "Insufficient sleep correlates with increased inflammatory markers affecting the eyes.",
    veryPoor: "Severe sleep deficit significantly elevates dry eye risk — prioritize sleep hygiene this week.",
  };
  return map[level] || map.fair;
}

function buildInsights(answers, riskLevel) {
  const list = [];
  if (["high", "extreme"].includes(answers.screenTime)) {
    list.push("Digital eye strain patterns detected from prolonged screen exposure.");
  }
  if (["often", "always"].includes(answers.burning)) {
    list.push("Frequent burning sensation suggests evaporative dry eye component.");
  }
  if (answers.blinkAwareness === "poor") {
    list.push("Low blink awareness during screen use is a primary modifiable risk factor.");
  }
  if (answers.acExposure === "high") {
    list.push("High AC exposure may accelerate tear film evaporation in your environment.");
  }
  if (riskLevel === "low" && list.length === 0) {
    list.push("Your symptom profile indicates relatively healthy ocular surface habits.");
  }
  if (list.length === 0) {
    list.push("AI detected mixed lifestyle factors — targeted habit changes can lower your risk.");
  }
  return list.slice(0, 4);
}

function buildRecommendations(answers, riskLevel) {
  const recs = [
    "Follow the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds.",
    "Use preservative-free artificial tears if symptoms persist beyond 2 weeks.",
    "Keep indoor humidity between 40–60% when using air conditioning.",
  ];
  if (answers.waterIntake === "low" || answers.waterIntake === "veryLow") {
    recs.push("Increase daily water intake to at least 2 liters for tear film hydration.");
  }
  if (answers.contactLenses === "daily") {
    recs.push("Limit contact lens wear hours and use lubricating drops compatible with lenses.");
  }
  if (riskLevel === "high") {
    recs.push("Schedule a comprehensive dry eye evaluation with an ophthalmologist within 2 weeks.");
  }
  return recs.slice(0, 5);
}

function buildPrecautions(riskLevel) {
  const base = [
    "Avoid rubbing your eyes — it damages the tear film and corneal epithelium.",
    "Position screens slightly below eye level to reduce lid aperture and evaporation.",
    "Take full blink breaks — complete lid closure restores tear distribution.",
  ];
  if (riskLevel === "high") {
    base.push("Do not ignore persistent redness or vision changes — seek medical care promptly.");
  }
  return base;
}

module.exports = { calculateRisk };
