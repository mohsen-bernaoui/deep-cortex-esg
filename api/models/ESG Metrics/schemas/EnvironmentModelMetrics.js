const mongoose = require("mongoose");
const BaseModelMetricsSchema = require("./BaseModelMetrics");

// Environment Model
const EnvironmentSchema = new mongoose.Schema({
  category: { type: String, default: "environment", enum: ["environment"] },
  environmentSpecificData: {
    category: String,
    subcategory: String,
    gri_reference: String,
  },
});
const EnvironmentModel = mongoose.model(
  "EnvironmentModel",
  EnvironmentSchema.add(BaseModelMetricsSchema)
);
module.exports = EnvironmentModel;