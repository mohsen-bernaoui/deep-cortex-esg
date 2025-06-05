const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema({
  delete: { type: Boolean, default: false },
  archive: { type: Boolean, default: false },
  promote: { type: Boolean, default: false },
  demote: { type: Boolean, default: false },
  verify: { type: Boolean, default: false },
});

const SuperadminSchema = new mongoose.Schema(
  {
    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    Users: permissionSchema,
    Companies: permissionSchema,
    Documents: permissionSchema,
    Employees: permissionSchema,
    Owners: permissionSchema,
    Superadmins: {
      delete: { type: Boolean, default: false },
      archive: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

SuperadminSchema.pre("save", async function (next) {
  const count = await mongoose.model("Superadmin").countDocuments();
  if (count >= 5) {
    const error = new Error("Maximum limit of 5 Super Admins reached.");
    return next(error);
  }
  next();
});

module.exports = mongoose.model("Superadmin", SuperadminSchema);
