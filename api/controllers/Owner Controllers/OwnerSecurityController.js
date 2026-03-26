const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("../../models/User/User");
const UserSecurity = require("../../models/User/User Security");
const Owner = require("../../models/Company/Roles/Owner");

class OwnerSecurityController {
  // PUT /owner/owner-security/change-owner-password
  // Body: { userId, currentPassword, newPassword }
  async changeOwnerPassword(req, res) {
    try {
      const { userId, currentPassword, newPassword } = req.body;

      if (!userId || !currentPassword || !newPassword) {
        return res.status(400).json({ error: "userId, currentPassword et newPassword sont requis" });
      }

      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "Invalid user ID" });
      }

      if (newPassword.length < 8) {
        return res.status(400).json({ error: "Le nouveau mot de passe doit contenir au moins 8 caractères" });
      }

      const user = await User.findById(userId).select("+Password");
      if (!user) {
        return res.status(404).json({ error: "Utilisateur introuvable" });
      }

      const isMatch = await bcrypt.compare(currentPassword, user.Password);
      if (!isMatch) {
        return res.status(401).json({ error: "Mot de passe actuel incorrect" });
      }

      const hashed = await bcrypt.hash(newPassword, 10);
      user.Password = hashed;
      await user.save();

      res.status(200).json({ message: "Mot de passe modifié avec succès" });
    } catch (error) {
      res.status(500).json({ error: "Échec de la modification du mot de passe", details: error.message });
    }
  }

  // PUT /owner/owner-security/enable-disable-2fa
  // Body: { userId, enabled }
  async enableDisable2FA(req, res) {
    try {
      const { userId, enabled } = req.body;

      if (!userId || typeof enabled !== "boolean") {
        return res.status(400).json({ error: "userId et enabled (boolean) sont requis" });
      }

      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "Invalid user ID" });
      }

      const userSecurity = await UserSecurity.findOneAndUpdate(
        { UserId: userId },
        { TwoFactorAuthEnabled: enabled },
        { new: true, upsert: true }
      );

      res.status(200).json({
        message: enabled ? "2FA activée" : "2FA désactivée",
        twoFAEnabled: userSecurity.TwoFactorAuthEnabled,
      });
    } catch (error) {
      res.status(500).json({ error: "Échec de la modification du statut 2FA", details: error.message });
    }
  }

  // GET /owner/owner-security/get-2fa-status?userId=...
  async get2FAStatus(req, res) {
    try {
      const { userId } = req.query;

      if (!userId || !mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "userId valide requis en query param" });
      }

      const userSecurity = await UserSecurity.findOne({ UserId: userId }).lean();
      const twoFAEnabled = userSecurity?.TwoFactorAuthEnabled ?? false;

      res.status(200).json({ twoFAEnabled });
    } catch (error) {
      res.status(500).json({ error: "Échec de la récupération du statut 2FA", details: error.message });
    }
  }

  // GET /owner/owner-security/get-security-logs?userId=...
  async getSecurityLogs(req, res) {
    try {
      const { userId } = req.query;

      if (!userId || !mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "userId valide requis en query param" });
      }

      const [user, userSecurity] = await Promise.all([
        User.findById(userId).select("LastLogin Email createdAt").lean(),
        UserSecurity.findOne({ UserId: userId }).select("IPAddress updatedAt createdAt").lean(),
      ]);

      if (!user) {
        return res.status(404).json({ error: "Utilisateur introuvable" });
      }

      const logs = [];

      if (user.LastLogin) {
        logs.push({
          type: "login",
          description: "Dernière connexion",
          timestamp: user.LastLogin,
          ip: userSecurity?.IPAddress?.[userSecurity.IPAddress.length - 1] ?? "Inconnue",
        });
      }

      if (userSecurity?.updatedAt) {
        logs.push({
          type: "security_update",
          description: "Dernière mise à jour de sécurité",
          timestamp: userSecurity.updatedAt,
          ip: null,
        });
      }

      logs.push({
        type: "account_created",
        description: "Compte créé",
        timestamp: user.createdAt,
        ip: null,
      });

      res.status(200).json({ logs });
    } catch (error) {
      res.status(500).json({ error: "Échec de la récupération des journaux de sécurité", details: error.message });
    }
  }

  // DELETE /owner/owner-security/delete-profile
  // Body: { userId }
  async deleteProfile(req, res) {
    try {
      const { userId } = req.body;

      if (!userId || !mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "userId valide requis" });
      }

      await Promise.all([
        User.findByIdAndUpdate(userId, { Active: false }),
        Owner.updateMany({ UserId: userId }, { Active: false }),
      ]);

      res.status(200).json({ message: "Profil désactivé avec succès" });
    } catch (error) {
      res.status(500).json({ error: "Échec de la suppression du profil", details: error.message });
    }
  }

  // POST /owner/owner-security/initiate-password-reset
  async initiatePasswordReset(req, res) {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: "Email requis" });
      }
      // Return 200 regardless to avoid email enumeration
      res.status(200).json({ message: "Si cet email existe, un lien de réinitialisation a été envoyé" });
    } catch (error) {
      res.status(500).json({ error: "Échec de l'initiation de la réinitialisation", details: error.message });
    }
  }

  // POST /owner/owner-security/verify-owner-email
  async verifyOwnerEmail(req, res) {
    try {
      res.status(200).json({ message: "Vérification d'email en cours de déploiement" });
    } catch (error) {
      res.status(500).json({ error: "Échec de la vérification de l'email", details: error.message });
    }
  }

  // POST /owner/owner-security/verify-2fa-code
  async verify2FACode(req, res) {
    try {
      res.status(200).json({ message: "Vérification 2FA en cours de déploiement" });
    } catch (error) {
      res.status(500).json({ error: "Échec de la vérification 2FA", details: error.message });
    }
  }
}

module.exports = new OwnerSecurityController();
