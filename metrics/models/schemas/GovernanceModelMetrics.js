// models/schemas/GovernanceModelMetrics.js
const mongoose = require("mongoose");
const BaseModelMetricsSchema = require("./BaseModelMetrics");

const GovernanceModelMetricsSchema = new mongoose.Schema({
  category: {
    type: String,
    default: "governance",
    enum: ["governance"],
  },
  governanceSpecificData: {
    // Add governance-specific fields here if needed
    category: String,
    subcategory: String,
    gri_reference: String,
  },
});

// Create the final schema by merging with the base schema
const GovernanceModelMetrics = mongoose.model(
  "GovernanceModelMetrics",
  GovernanceModelMetricsSchema.add(BaseModelMetricsSchema)
);

module.exports = GovernanceModelMetrics; // models/schemas/BaseModelMetrics.js
