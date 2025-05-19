// models/schemas/ESGMetrics.js
const mongoose = require("mongoose");

/**
 * Main ESG Metrics schema that references the model metrics
 */
const ESGMetricsSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      index: true,
    },
    year: {
      type: Number,
      required: true,
      index: true,
    },
    quarter: {
      type: Number,
      enum: [1, 2, 3, 4],
      required: true,
    },
    // References to the specific model metrics
    environment_metrics: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "EnvironmentModelMetrics",
      },
    ],
    social_metrics: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SocialModelMetrics",
      },
    ],
    governance_metrics: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "GovernanceModelMetrics",
      },
    ],
    // Aggregated scores
    environment_score: {
      type: Number,
      min: 0,
      max: 100,
    },
    social_score: {
      type: Number,
      min: 0,
      max: 100,
    },
    governance_score: {
      type: Number,
      min: 0,
      max: 100,
    },
    overall_esg_score: {
      type: Number,
      min: 0,
      max: 100,
    },
    metadata: {
      generated_at: {
        type: Date,
        default: Date.now,
      },
      data_quality_score: {
        type: Number,
        min: 0,
        max: 1,
      },
      data_completeness: {
        type: Number,
        min: 0,
        max: 1,
      },
    },
  },
  { timestamps: true }
);

// Add a compound index for company, year, quarter
ESGMetricsSchema.index({ company: 1, year: 1, quarter: 1 }, { unique: true });

const ESGMetrics = mongoose.model("ESGMetrics", ESGMetricsSchema);

module.exports = ESGMetrics;
