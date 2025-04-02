const mongoose = require("mongoose");

const JoinRequestSchema = new mongoose.Schema(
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
      match: [
        /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,6}(\/[a-zA-Z0-9\-._~:\/?#[\]@!$&'()*+,;=]*)?$/,
        "Please enter a valid LinkedIn Profile URL",
      ],
    },
    UserDescription: { type: String, maxlength: 500, required: true },
    Status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    RejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    ApprovedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
  },
  { timestamps: true }
);
JoinRequestSchema.index({ UserId: 1 });
JoinRequestSchema.index({ CompanyId: 1 });
JoinRequestSchema.index({ CompanyEmail: 1 });
module.exports = mongoose.model("JoinRequest", JoinRequestSchema);
