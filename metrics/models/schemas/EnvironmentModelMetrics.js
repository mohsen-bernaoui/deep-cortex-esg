// models/schemas/EnvironmentModelMetrics.js
const mongoose = require("mongoose");
const BaseModelMetricsSchema = require("./BaseModelMetrics");

const EnvironmentModelMetricsSchema = new mongoose.Schema({
  category: {
    type: String,
    default: "environment",
    enum: ["environment"],
  },
  environmentSpecificData: {
    // Add environment-specific fields here if needed
    category: String,
    subcategory: String,
    gri_reference: String,
  },
});

// Create the final schema by merging with the base schema
const EnvironmentModelMetrics = mongoose.model(
  "EnvironmentModelMetrics",
  EnvironmentModelMetricsSchema.add(BaseModelMetricsSchema)
);

module.exports = EnvironmentModelMetrics;