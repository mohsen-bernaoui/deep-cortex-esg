const mongoose = require("mongoose");

const UserInformationSchema = new mongoose.Schema(
  {
    UserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    Firstname: { type: String, required: [true, "Firstname is required"] },
    Lastname: { type: String, required: [true, "Lastname is required"] },
    Dateofbirth: { type: Date, required: [true, "Date of birth is required"] },
    Occupation: { type: String , required: [true, "Occupation is required"]},
    PhoneNumber: {
      type: String,
      required: true,
      maxlength: 9,
      minlength: 8,
      unique: [true, "This phone number already exists"],
    },
    Address: {
      Country: { type: String, required: true, index: true },
      State: { type: String, required: true },
      City: { type: String, required: true, index: true },
      ZipCode: { type: String, required: true },
      Street: { type: String, required: true },
    },
    Gender: {
      type: String,
      enum: ["Male", "Female"],
      required: [true, "Gender is required"],
    },
    Active: { type: Boolean, default: true },
    IsAffiliated: { type: Boolean, default: false },
  },
  { timestamps: true }
);
UserInformationSchema.index({ PhoneNumber: 1 });
UserInformationSchema.index({ UserId: 1 });
UserInformationSchema.index({ Dateofbirth: 1 });

module.exports = mongoose.model("UserInformation", UserInformationSchema);
