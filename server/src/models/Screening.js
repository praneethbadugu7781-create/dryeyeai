const mongoose = require("mongoose");

const screeningSchema = new mongoose.Schema(
  {
    userId: { type: String, default: "anonymous" },
    answers: { type: mongoose.Schema.Types.Mixed, required: true },
    riskScore: { type: Number, required: true },
    riskLevel: { type: String, enum: ["low", "moderate", "high"], required: true },
    eyeHealthScore: { type: Number, required: true },
    confidence: { type: Number, required: true },
    insights: [String],
    recommendations: [String],
    precautions: [String],
    screenTimeAnalysis: { type: String },
    sleepImpactAnalysis: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Screening || mongoose.model("Screening", screeningSchema);
