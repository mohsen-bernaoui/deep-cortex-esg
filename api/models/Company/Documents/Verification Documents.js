const mongoose = require("mongoose");

const VerificationSchema = new mongoose.Schema(
  {
    UploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Owner",
      required: true,
      index: true,
    },
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    ResourceUrl: {
      type: String,
      required: true,
      trim: true,
    },
    Title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255,
    },
    Category: {
      type: String,
      enum: [
        "Documents Juridiques & Administratifs",
        "Documents Fiscaux & Comptables",
        "Documents Sociaux & RH",
        "Documents Bancaires & Financiers",
        "Certifications & Conformité",
      ],
      required: true,
    },
    DocumentDescription: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    Comments: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    Type: {
      type: String,
      enum: ["Word", "PDF"],
      required: true,
    },
    Size: {
      type: Number,
      required: true,
      min: [1, "File size must be greater than 0 bytes"],
    },
    Extension: {
      type: String,
      required: true,
      trim: true,
      match: [/^\.[a-zA-Z0-9]+$/, "Invalid file extension format"],
    },
    Validated: { type: Boolean, default: false },
    ReviewDate: { type: Date },
    AccessControl: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Owner",
      },
    ],
    Version: { type: Number, default: 1 },
    PreviousVersion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VerificationDocuments",
    },
    Active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

VerificationSchema.index(
  { CompanyId: 1, Title: 1, Version: -1 },
  { unique: true }
);
VerificationSchema.index({ UploadedBy: 1 });
VerificationSchema.index({ Type: 1 });
VerificationSchema.index({ Validated: 1, Active: 1 });
VerificationSchema.index({ Version: 1 });
VerificationSchema.index({ Active: 1 });

VerificationSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastVersion = await this.constructor
      .findOne({ CompanyId: this.CompanyId, Title: this.Title })
      .sort({ Version: -1 })
      .select("Version");

    this.Version = lastVersion ? lastVersion.Version + 1 : 1;
  }
  next();
});

module.exports = mongoose.model("VerificationDocuments", VerificationSchema);
