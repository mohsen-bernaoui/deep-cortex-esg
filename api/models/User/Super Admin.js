const mongoose = require("mongoose");

const defaultPermissions = {
  delete: true,
  archive: true,
  promote: true,
  demote: true,
};

const SuperadminSchema = new mongoose.Schema(
  {
    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    Users: { ...defaultPermissions },
    Companies: { ...defaultPermissions },
    Documents: { ...defaultPermissions, verify: true },
    Employees: { ...defaultPermissions },
    Owners: { ...defaultPermissions },
    Superadmins: { delete: true, archive: true },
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
