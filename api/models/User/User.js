const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    Email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "This email already exists"],
      match: [
        /^([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
        "Please enter a valid email",
      ],
    },
    Password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    UserInformation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserInformation",
    },
    UserSecurity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserSecurity",
    },
    Company: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
      },
    ],
    Superadmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Superadmin",
      select: false,
    },
    LastLogin: { type: Date },
    Active: { type: Boolean, default: true },
    Role: {
      type: String,
      enum: ["pending", "employee", "owner", "superadmin"],
      default: "pending",
    },
  },
  { timestamps: true }
);

UserSchema.index({ Email: 1 });
UserSchema.index({ Company: 1 });
UserSchema.index({ LastLogin: 1 });

module.exports = mongoose.model("User", UserSchema);
