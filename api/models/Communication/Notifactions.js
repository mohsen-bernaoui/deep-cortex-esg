const mongoose = require("mongoose");

const NotifactionsSchema = new mongoose.Schema(
  {
    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
    },
    Message: {
      type: String,
      required: true,
    },
    Type: {
      type: String,
      enum: ["urgent", "normal"],
      required: true,
    },
    Status: {
      type: String,
      enum: ["unread", "read"],
      default: "unread",
      required: true,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Notifactions", NotifactionsSchema);
