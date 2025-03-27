const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User Id is required in the Employee model"],
    },
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: [true, "Company is required in the Employee model"],
    },
    CompanyEmail: {
      type: String,
      unique: [true, "This email already exists"],
      match: [
        /^([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
        "Please enter a valid email",
      ],
    },
    Occupation: { type: String, required: true, maxlength: 50 },
    LinkedInProfile: {
      type: String,
      unique: true,
      match: [
        /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,6}(\/[a-zA-Z0-9\-._~:\/?#[\]@!$&'()*+,;=]*)?$/,
        "Please enter a valid LinkedIn Profile URL",
      ],
    },
    UserDescription: { type: String, maxlength: 500, required: true },
    DateOfEmployment: { type: Date, default: Date.now },
    PromotionRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PromotionRequest",
    },
    RemovedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    JoinApprovedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    PromotionApprovedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    Active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

EmployeeSchema.index({ UserId: 1 });
EmployeeSchema.index({ CompanyId: 1 });
EmployeeSchema.index({ CompanyEmail: 1 });
EmployeeSchema.index({ DateOfEmployment: 1 });
EmployeeSchema.index({ PromotionRequest: 1 });

module.exports = mongoose.model("Employee", EmployeeSchema);
