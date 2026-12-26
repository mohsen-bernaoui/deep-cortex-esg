const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const Owner = require("../../models/Company/Roles/Owner");

class OwnershipController {
  // Transfer ownership from one owner to another within the same company
  async transferOwnership(req, res) {
    try {
      const { oldOwnerId, newOwnerId, companyId } = req.body;

      // Fetch the company details
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Fetch the old owner and ensure they have ownership (OwnerShip: true)
      const oldOwner = await Owner.findOne({
        UserId: oldOwnerId,
        CompanyId: companyId,
      });
      if (!oldOwner || !oldOwner.OwnerShip || !oldOwner.Active) {
        return res
          .status(404)
          .send({
            error: "Old owner not found, inactive, or doesn't have ownership",
          });
      }

      // Fetch the new owner and ensure they do not already have ownership
      const newOwner = await Owner.findOne({
        UserId: newOwnerId,
        CompanyId: companyId,
      });
      if (!newOwner || newOwner.OwnerShip || !newOwner.Active) {
        return res
          .status(400)
          .send({ error: "New owner is either already an owner or inactive" });
      }

      // Transfer ownership from the old owner to the new owner
      // Set OwnerShip of the old owner to false
      oldOwner.OwnerShip = false;
      await oldOwner.save();

      // Set OwnerShip of the new owner to true
      newOwner.OwnerShip = true;
      await newOwner.save();


      return res.status(200).send({
        message: "Ownership transferred successfully",
        company,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while transferring ownership",
        details: error.message,
      });
    }
  }

  // Remove an owner with majority vote from the same company
  async removeOwner(req, res) {
    try {
      const { ownerIdToRemove, companyId } = req.body;

      // Fetch the company details
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Fetch the owner to be removed and ensure they have ownership (OwnerShip: true)
      const ownerToRemove = await Owner.findOne({
        UserId: ownerIdToRemove,
        CompanyId: companyId,
      });
      if (!ownerToRemove || !ownerToRemove.OwnerShip || !ownerToRemove.Active) {
        return res
          .status(404)
          .send({
            error:
              "Owner to remove not found, inactive, or doesn't have ownership",
          });
      }

      // Each owner casts their own vote; removal needs more than half of the owners.
      const owners = { CompanyId: companyId, OwnerShip: true, Active: true };
      if (!(await Owner.exists({ ...owners, UserId: req.account.id }))) {
        return res.status(403).send({ error: "Only an owner of the company can vote" });
      }
      const target = await Owner.findByIdAndUpdate(
        ownerToRemove._id,
        { $addToSet: { RemovalVotes: req.account.id } },
        { new: true }
      );
      const votes = await Owner.countDocuments({ ...owners, UserId: { $in: target.RemovalVotes } });
      const total = await Owner.countDocuments(owners);
      if (votes <= Math.floor(total / 2)) {
        return res.status(202).send({
          message: `Vote enregistré (${votes} sur ${Math.floor(total / 2) + 1} nécessaires)`,
        });
      }

      // Set OwnerShip of the owner to false (effectively removing them)
      ownerToRemove.OwnerShip = false;
      ownerToRemove.RemovedBy = target.RemovalVotes;
      ownerToRemove.RemovalVotes = [];
      await ownerToRemove.save();

      // Remove the owner from the company’s Owners list
      company.Owners.pull(ownerToRemove._id);
      await company.save();

      return res.status(200).send({
        message: "Propriétaire retiré avec succès",
        company,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while removing owner",
        details: error.message,
      });
    }
  }

  // GET /ownership/getOwnerList/:companyId — fetch all active owners for a company
  async getOwnerList(req, res) {
    try {
      const { companyId } = req.params;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).json({ error: "Invalid company ID" });
      }

      const owners = await Owner.find({ CompanyId: companyId, Active: true }).lean();
      res.status(200).json({ Owners: owners });
    } catch (error) {
      res.status(500).json({
        error: "Failed to fetch owner list",
        details: error.message,
      });
    }
  }

  // Request ownership transfer (when leaving the company, within the same company)
  async requestOwnershipTransfer(req, res) {
    try {
      const { leavingOwnerId, companyId } = req.body;

      // Fetch the company details
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Fetch the owner details who is leaving
      const leavingOwner = await Owner.findOne({
        UserId: leavingOwnerId,
        CompanyId: companyId,
      });
      if (!leavingOwner || !leavingOwner.OwnerShip || !leavingOwner.Active) {
        return res
          .status(404)
          .send({
            error: "Owner not found, inactive, or doesn't have ownership",
          });
      }

      // If the leaving owner is the only owner, they can't leave without transferring ownership
      if (company.Owners.length === 1) {
        return res.status(400).send({
          error:
            "Cannot leave the company without transferring ownership when you are the only owner",
        });
      }

      // Set the leaving owner’s ownership to false (removing them)
      leavingOwner.OwnerShip = false;
      await leavingOwner.save();

      // Remove the owner from the company's owners list
      company.Owners.pull(leavingOwner._id);
      await company.save();

      return res.status(200).send({
        message: "Ownership transfer requested successfully",
        company,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while requesting ownership transfer",
        details: error.message,
      });
    }
  }
}

module.exports = new OwnershipController();
