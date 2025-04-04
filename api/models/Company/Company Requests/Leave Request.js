const mongoose = require("mongoose");

const LeaveRequestSchema = new mongoose.Schema(
  {
    EmployeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Company",
    },
    LeaveReason: {
      type: String,
      required: true,
      maxlength: 500,
    },
    LeaveDate: {
      type: Date,
      required: true,
    },
    LeaveDuration: {
      type: Number, // In days
      required: true,
    },
    FinalLeaveDate: {
      type: Date, // Only set when the leave is approved and permanent
    },
    LeaveType: {
      type: String,
      enum: ["temporary", "permanent", "other"],
      required: true,
    },
    Status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      required: true,
      default: "pending",
    },
    ApprovedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Owner",
    },
    Comments: {
      EmployeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
      },
      Comment: {
        type: String,
      },
      Timestamp: {
        type: Date,
        default: Date.now,
      },
    },
  },
  { timestamps: true }
);

const LeaveRequest = mongoose.model("LeaveRequest", LeaveRequestSchema);

module.exports = LeaveRequest;
