const mongoose = require("mongoose");

const OwnerSchema = new mongoose.Schema(
  {
    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User Id is required in the Owner model"],
    },
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
    },
    CompanyEmail: {
      type: String,
      unique: [true, "This email already exists"],
      match: [
        /^([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
        "Please enter a valid email",
      ],
    },
    Occupation: { type: String, required: true },
    LinkedInProfile: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      default: "",
      validate: {
        validator: function (v) {
          if (v === "") return true;
          return /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_]+\/?$/.test(
            v
          );
        },
        message: (props) =>
          `${props.value} is not a valid LinkedIn profile URL!`,
      },
    },
    UserDescription: { type: String, maxlength: 500 },
    DateOfEmployment: { type: Date, default: Date.now },
    RemovedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "Owner" }],
    OwnerShip: { type: Boolean, default: false, required: true },
    PromotionApprovedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    Active: { type: Boolean, default: true },
  },
  { timestamps: true }
);
OwnerSchema.index({ CompanyEmail: 1 });
OwnerSchema.index({ UserId: 1 });
OwnerSchema.index({ OwnerShip: 1 });

module.exports = mongoose.model("Owner", OwnerSchema);
