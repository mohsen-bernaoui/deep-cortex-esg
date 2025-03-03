const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema(
  {
    owner: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    employees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    organizationName: { type: String, required: true, unique: true },
    organizationDescription: { type: String, required: true },
    organizationLogo: { type: String },
    country: { type: String, required: true },
    phoneNumber: {
      type: String,
      required: true,
      maxlength: 9,
      minlength: 8,
      unique: true,
    },
    address: { type: String, required: true },
    websiteURL: { type: String, required: true, unique: true },
    organizationDocument: [{ type: String }],
    verified: { type: Boolean, default: false },
    isDocumentSubmitted: { type: Boolean, default: false },
    dateOfFoundation: { type: Date, required: true },
    founderName: { type: String, required: true },
    organizationType: {
      type: String,
      enum: ["NGO", "Company", "Startup"],
      required: true,
    },
    UserJoinRequests: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        occupation: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
    sectorOfActivity: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", CompanySchema);
