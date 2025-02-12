const mongoose = require("mongoose");
const Company = require("./Company");
const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" },
    dateofbirth: { type: Date, required: true },
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    occupation: { type: String, required: false },
    phoneNumber: { type: Number, maxLength: 8, required: true },
    address: { type: String, required: false },
    userDescription: { type: String, required: false },
    gender: {
      type: String,
      enum: ["Male", "Female"],
      default: "Male",
      required: true,
    },
    isVerifiedByCompany: { type: Boolean, default: false },
    lastLogin: { type: Date },
    active: { type: Boolean, default: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    dateCreated: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
