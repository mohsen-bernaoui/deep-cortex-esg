const mongoose = require("mongoose");

const UserSecuritySchema = new mongoose.Schema(
  {
    UserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ResetPasswordToken: { type: String },
    ResetPasswordExpire: { type: Date },
    IsVerified: { type: Boolean, default: false },
    EmailVerificationToken: String,
    EmailVerified: { type: Boolean, default: false },
    TwoFactorAuthEnabled: { type: Boolean, default: false },
    IPAddress: [{ type: String, required: true }],
    HardwareId: [{ type: String, required: true }],
  },
  { timestamps: true }
);
module.exports = mongoose.model("UserSecurity", UserSecuritySchema);
