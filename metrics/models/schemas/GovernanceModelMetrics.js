const mongoose = require("mongoose");
const BaseModelMetricsSchema = require("./BaseModelMetrics");
// Social Model
const SocialSchema = new mongoose.Schema({
  category: { type: String, default: "social", enum: ["social"] },
  socialSpecificData: {
    category: String,
    subcategory: String,
    gri_reference: String,
  },
});
const SocialModel = mongoose.model(
  "SocialModel",
  SocialSchema.add(BaseModelMetricsSchema)
);
module.exports = SocialModel;