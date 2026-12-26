const mongoose = require("mongoose");

// Master list of permission definitions for a company
const PermissionDefinitionSchema = new mongoose.Schema(
  {
    CompanyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
    id: { type: String, required: true },        // e.g. "emp_view"
    name: { type: String, required: true },
    description: { type: String, default: "" },
    category: { type: String, required: true },  // e.g. "employee", "document", "finance", "settings"
  },
  { timestamps: true }
);

// Permissions granted to a specific user within a company
const UserPermissionSchema = new mongoose.Schema(
  {
    UserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    CompanyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
    permissions: [{ type: String }],  // array of permission ids e.g. ["emp_view", "doc_add"]
  },
  { timestamps: true }
);

UserPermissionSchema.index({ UserId: 1, CompanyId: 1 }, { unique: true });
PermissionDefinitionSchema.index({ CompanyId: 1 });

const PermissionDefinition = mongoose.model("PermissionDefinition", PermissionDefinitionSchema);
const UserPermission = mongoose.model("UserPermission", UserPermissionSchema);

module.exports = { PermissionDefinition, UserPermission };
