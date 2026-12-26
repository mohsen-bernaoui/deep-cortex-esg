const mongoose = require("mongoose");

const PromotionRequestSchema = new mongoose.Schema(
  {
    EmployeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    Motivation: { type: String, required: true, maxlength: 500 },
    Status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    RejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    PromotedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
  },
  { timestamps: true }
);

PromotionRequestSchema.index({ EmployeeId: 1 });
PromotionRequestSchema.index({ CompanyId: 1 });
PromotionRequestSchema.index({ Status: 1 });

module.exports = mongoose.model("PromotionRequest", PromotionRequestSchema);
