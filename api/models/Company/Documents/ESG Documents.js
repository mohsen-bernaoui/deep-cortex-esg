const mongoose = require("mongoose");

const ESGSchema = new mongoose.Schema(
  {
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    Environnement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EnviromentDocuments",
    },
    Social: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SocialDocuments",
    },
    Gouvernance: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GovernanceDocuments",
    },
  },
  { timestamps: true }
);

ESGSchema.index({ CompanyId: 1 });

module.exports = mongoose.model("ESGDocuments", ESGSchema);
