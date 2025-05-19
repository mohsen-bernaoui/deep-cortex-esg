// models/schemas/SocialModelMetrics.js
const mongoose = require("mongoose");
const BaseModelMetricsSchema = require("./BaseModelMetrics");

const SocialModelMetricsSchema = new mongoose.Schema({
  category: {
    type: String,
    default: "social",
    enum: ["social"],
  },
  socialSpecificData: {
    // Add social-specific fields here if needed
    category: String,
    subcategory: String,
    gri_reference: String,
  },
});

// Create the final schema by merging with the base schema
const SocialModelMetrics = mongoose.model(
  "SocialModelMetrics",
  SocialModelMetricsSchema.add(BaseModelMetricsSchema)
);

module.exports = SocialModelMetrics;