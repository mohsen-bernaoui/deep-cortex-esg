const mongoose = require("mongoose");

const CompanyInformationSchema = new mongoose.Schema(
  {
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: [
        true,
        "Company Id is required in the Company Information model",
      ],
    },
    CompanyName: { type: String, required: true, unique: true, index: true },
    CompanyEmail: [
      {
        type: String,
        required: true,
        unique: true,
        index: true,
        match: [
          /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          "Please enter a valid email",
        ],
      },
    ],
    CompanyPhone: [
      {
        type: String,
        required: true,
        unique: true,
        index: true,
        minlength: 8,
        maxlength: 9,
      },
    ],
    CompanyWebsite: {
      type: String,
      required: true,
      unique: true,
      index: true,
      match: [
        /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,6}(\/[\w-._~:/?#[\]@!$&'()*+,;=]*)?$/,
        "Please enter a valid website URL",
      ],
    },

    CompanyAddress: {
      CompanyCountry: { type: String, required: true, index: true },
      CompanyState: { type: String, required: true },
      CompanyCity: { type: String, required: true, index: true },
      CompanyZipCode: { type: String, required: true },
      CompanyStreet: { type: String, required: true },
    },

    CompanyType: {
      type: String,
      enum: ["NGO", "Company", "Startup"],
      required: true,
      index: true,
    },
    CompanySectorOfActivity: [{ type: String, required: true, index: true }],
    CompanyFounded: { type: Date, required: true, index: true },
    CompanyFounderName: [{ type: String, required: true, index: true }],
    CompanyDescription: { type: String, required: true, maxlength: 1000 },
    CompanySpecialities: [{ type: String }],

    CompanyLogo: { type: String },
    CompanyLinkedin: { type: String },
    CompanyTwitter: { type: String },
    CompanyFacebook: { type: String },
    CompanyInstagram: { type: String },
    CompanyYoutube: { type: String },
  },
  { timestamps: true }
);

CompanyInformationSchema.index({ CompanyCity: 1, CompanyCountry: 1 });
CompanyInformationSchema.index({ CompanyType: 1, CompanySectorOfActivity: 1 });

module.exports = mongoose.model("CompanyInformation", CompanyInformationSchema);
