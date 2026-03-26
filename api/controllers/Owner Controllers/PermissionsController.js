const mongoose = require("mongoose");
const { PermissionDefinition, UserPermission } = require("../../models/Company/Permission");

// Default permissions seeded for every company
const DEFAULT_PERMISSIONS = [
  { id: "emp_view",  name: "Voir les employés",          description: "Peut voir la liste des employés",                category: "employee" },
  { id: "emp_add",   name: "Ajouter des employés",        description: "Peut ajouter de nouveaux employés",              category: "employee" },
  { id: "emp_edit",  name: "Modifier les employés",       description: "Peut modifier les informations des employés",    category: "employee" },
  { id: "emp_remove",name: "Supprimer des employés",      description: "Peut supprimer des employés",                    category: "employee" },
  { id: "doc_view",  name: "Voir les documents",          description: "Peut voir les documents de l'entreprise",        category: "document" },
  { id: "doc_add",   name: "Ajouter des documents",       description: "Peut ajouter de nouveaux documents",             category: "document" },
  { id: "doc_edit",  name: "Modifier les documents",      description: "Peut modifier les documents existants",          category: "document" },
  { id: "doc_delete",name: "Supprimer des documents",     description: "Peut supprimer des documents",                   category: "document" },
  { id: "fin_view",  name: "Voir les finances",           description: "Peut voir les informations financières",         category: "finance" },
  { id: "fin_edit",  name: "Modifier les finances",       description: "Peut modifier les informations financières",     category: "finance" },
  { id: "set_view",  name: "Voir les paramètres",         description: "Peut voir les paramètres de l'entreprise",       category: "settings" },
  { id: "set_edit",  name: "Modifier les paramètres",     description: "Peut modifier les paramètres de l'entreprise",  category: "settings" },
];

class PermissionsController {
  // GET /owner/permissions/:companyId
  // Returns the master list of permissions for the company (seeds defaults on first call)
  async getPermissions(req, res) {
    try {
      const { companyId } = req.params;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).json({ error: "Invalid company ID" });
      }

      let permissions = await PermissionDefinition.find({ CompanyId: companyId }).lean();

      // Seed defaults if company has no permissions yet
      if (permissions.length === 0) {
        const docs = DEFAULT_PERMISSIONS.map((p) => ({ ...p, CompanyId: companyId }));
        permissions = await PermissionDefinition.insertMany(docs);
      }

      res.status(200).json({ permissions });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch permissions", details: error.message });
    }
  }

  // GET /owner/permissions/:companyId/users
  // Returns all users' permission assignments for the company
  async getUserPermissions(req, res) {
    try {
      const { companyId } = req.params;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).json({ error: "Invalid company ID" });
      }

      const userPermissions = await UserPermission.find({ CompanyId: companyId })
        .populate("UserId", "Email")
        .lean();

      res.status(200).json({ userPermissions });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user permissions", details: error.message });
    }
  }

  // PUT /owner/permissions/:companyId/users/:userId
  // Body: { permissions: string[] }
  // Replaces the full permission set for a user in a company
  async updateUserPermissions(req, res) {
    try {
      const { companyId, userId } = req.params;
      const { permissions } = req.body;

      if (!mongoose.isValidObjectId(companyId) || !mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "Invalid company or user ID" });
      }

      if (!Array.isArray(permissions)) {
        return res.status(400).json({ error: "permissions must be an array of permission IDs" });
      }

      const userPermission = await UserPermission.findOneAndUpdate(
        { UserId: userId, CompanyId: companyId },
        { permissions },
        { new: true, upsert: true }
      );

      res.status(200).json({ message: "Permissions updated", userPermission });
    } catch (error) {
      res.status(500).json({ error: "Failed to update permissions", details: error.message });
    }
  }

  // PATCH /owner/permissions/:companyId/users/:userId/toggle
  // Body: { permissionId: string, granted: boolean }
  // Toggles a single permission for a user
  async toggleUserPermission(req, res) {
    try {
      const { companyId, userId } = req.params;
      const { permissionId, granted } = req.body;

      if (!mongoose.isValidObjectId(companyId) || !mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "Invalid company or user ID" });
      }

      if (!permissionId || typeof granted !== "boolean") {
        return res.status(400).json({ error: "permissionId and granted (boolean) are required" });
      }

      let userPermission = await UserPermission.findOne({ UserId: userId, CompanyId: companyId });

      if (!userPermission) {
        userPermission = new UserPermission({ UserId: userId, CompanyId: companyId, permissions: [] });
      }

      if (granted) {
        if (!userPermission.permissions.includes(permissionId)) {
          userPermission.permissions.push(permissionId);
        }
      } else {
        userPermission.permissions = userPermission.permissions.filter((p) => p !== permissionId);
      }

      await userPermission.save();

      res.status(200).json({ message: "Permission toggled", userPermission });
    } catch (error) {
      res.status(500).json({ error: "Failed to toggle permission", details: error.message });
    }
  }
}

module.exports = new PermissionsController();
