const mongoose = require("mongoose");
const BaseModelMetricsSchema = require("./BaseModelMetrics");
// Governance Model
const GovernanceSchema = new mongoose.Schema({
  category: { type: String, default: "governance", enum: ["governance"] },
  governanceSpecificData: {
    category: String,
    subcategory: String,
    gri_reference: String,
  },
});
const GovernanceModel = mongoose.model(
  "GovernanceModel",
  GovernanceSchema.add(BaseModelMetricsSchema)
);
module.exports = GovernanceModel;