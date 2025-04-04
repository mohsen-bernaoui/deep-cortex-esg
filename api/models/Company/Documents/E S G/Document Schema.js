const mongoose = require("mongoose");

const EsgDocumentSchema = new mongoose.Schema(
  {
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    Title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255,
    },
    DocumentDescription: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    Size: {
      type: Number,
      required: true,
      min: [1, "File size must be greater than 0 bytes"],
    },
    UploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Owner",
      required: true,
      index: true,
    },
    ResourceUrl: {
      type: String,
      required: true,
      trim: true,
    },
    Type: {
      type: String,
      enum: ["Word", "PDF", "Excel", "CSV"],
      required: true,
    },
    Status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    Comments: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
    Quarter: {
      type: String,
      enum: ["Q1", "Q2", "Q3", "Q4"],
      required: true,
    },
    Year: {
      type: Number,
      required: true,
      min: 2000,
    },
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
      ref: "EsgDocument",
    },
    Active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

EsgDocumentSchema.index(
  { CompanyId: 1, Quarter: 1, Year: 1, Title: 1 },
  { unique: true }
);
EsgDocumentSchema.index({ Size: 1 });
EsgDocumentSchema.index({ UploadedBy: 1 });
EsgDocumentSchema.index({ Type: 1 });
EsgDocumentSchema.index({ Status: 1 });
EsgDocumentSchema.index({ Quarter: 1, Year: 1 });
EsgDocumentSchema.index({ Version: 1 });
EsgDocumentSchema.index({ Active: 1 });

EsgDocumentSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastVersion = await this.constructor
      .findOne({ CompanyId: this.CompanyId, Title: this.Title })
      .sort({ Version: -1 })
      .select("Version");

    this.Version = lastVersion ? lastVersion.Version + 1 : 1;
  }
  next();
});

module.exports = EsgDocumentSchema;
