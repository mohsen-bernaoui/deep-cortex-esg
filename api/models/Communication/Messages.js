const mongoose = require("mongoose");

const MessagesSchema = new mongoose.Schema(
  {
    Sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    Receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    Message: {
      type: String,
      required: true,
    },
    Room: {
      CompanyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true,
      },
      Users: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],
    },
    IsRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Messages", MessagesSchema);
