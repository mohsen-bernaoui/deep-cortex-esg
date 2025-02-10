const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./User");
const Companyschema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    Employee: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    organizationName: { type: String, required: true },
    organizationDescription: { type: String },
    organizationLogo: { type: String },
    country: { type: String },
    PhoneNumber: { type: String },
    address: { type: String },
    websiteURL: { type: String, required: false },
    organizationDocument: { type: String },
    verified: { type: Boolean, default: false },
    isDocumentSubmitted: { type: Boolean, default: false },
    dateOfFoundation: { type: Date },
    founderName: { type: String },
    organizationType: {
      type: String,
      enum: ["NGO", "Company", "Startup"],
      required: true,
    },
    sectorOfActivity: {
      type: String,
    },
  },
  { timestamps: true }
);
Companyschema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
Companyschema.pre(
  "findOneAndDelete",
  { document: false, query: true },
  async function (next) {
    const company = await this.model.findOne(this.getFilter());
    if (company) {
      await this.model.deleteMany({ _id: company._id });
    }
    next();
  }
);

module.exports = mongoose.model("Company", Companyschema);
