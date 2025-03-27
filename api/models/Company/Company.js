const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema(
  {
    Owners: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Owner",
        required: true,
      },
    ],
    Employees: [{ type: mongoose.Schema.Types.ObjectId, ref: "Employee" }],
    CompanyInformation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CompanyInformation",
    },
    OrganizationDocument: [
      {
        CompanyVerifications: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "VerificationDocuments",
        },
        EsgDocuments: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "ESGDocuments",
        },
      },
    ],
    Verified: { type: Boolean, default: false },
    JoinRequest: [{ type: mongoose.Schema.Types.ObjectId, ref: "JoinRequest" }],
    LeaveRequest: [
      { type: mongoose.Schema.Types.ObjectId, ref: "LeaveRequest" },
    ],
    PromotionRequest: [
      { type: mongoose.Schema.Types.ObjectId, ref: "PromotionRequest" },
    ],
    Active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

CompanySchema.pre("save", function (next) {
  if (this.Owners.length > 10) {
    const error = new Error("A company cannot have more than 10 owners.");
    return next(error);
  }
  next();
});

module.exports = mongoose.model("Company", CompanySchema);
