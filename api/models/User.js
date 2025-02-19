const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    dateofbirth: { type: Date, required: true },
    occupation: { type: String },
    phoneNumber: {
      type: String,
      required: true,
      maxlength: 9,
      minlength: 8,
      unique: true,
    },
    address: { type: String, required: true },
    userDescription: { type: String },
    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },
    isVerifiedByCompany: { type: Boolean, default: false },
    lastLogin: { type: Date },
    active: { type: Boolean, default: true },
    ownedCompanies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Company" }],
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    isAffiliated: { type: Boolean, default: false },
    role: {
      type: String,
      enum: ["pending", "employee", "owner", "superadmin"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
