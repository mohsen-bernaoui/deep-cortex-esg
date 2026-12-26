// Who may reach what. The token only says who is asking; role and companies are read from the database.
const mongoose = require("mongoose");
const User = require("../models/User/User");
const Owner = require("../models/Company/Roles/Owner");
const Employee = require("../models/Company/Roles/Employee");
const LeaveRequest = require("../models/Company/Company Requests/Leave Request");
const PromotionRequest = require("../models/Company/Company Requests/Promotion Request");
const VerificationDocument = require("../models/Company/Documents/Verification Documents");

const deny = (res) => res.status(403).json({ message: "Permission denied" });
const found = (Model, id) => (mongoose.isValidObjectId(id) ? Model.findById(id) : null);

// Body and query fields that say who is acting. They may only name the caller.
const ACTOR_FIELDS = ["ownerId", "oldOwnerId", "leavingOwnerId", "uploadedBy", "newUploadedBy"];

/** A company or an acting user named in the query or the body must be the caller's own. */
function ownInput(req) {
  const { account } = req;
  if (account.role === "superadmin") return true;
  const input = [req.query || {}, req.body || {}];
  const actors = [...ACTOR_FIELDS];
  // On account pages "userId" is the account being changed.
  if (/security|settings/i.test(req.originalUrl)) actors.push("userId");
  return input.every(
    (values) =>
      [values.companyId, values.CompanyId].every((id) => !id || account.companies.includes(String(id))) &&
      actors.every((field) => !values[field] || String(values[field]) === account.id),
  );
}

/** For multipart routes: the body only exists after the upload has been read. */
const checkInput = (req, res, next) => (ownInput(req) ? next() : deny(res));

/** Lets only these roles through; with no role, any signed-in active account. Runs after checkToken. */
const allow = (...roles) => async (req, res, next) => {
  try {
    const user = await found(User, req.User?.user);
    if (!user || !user.Active) return res.status(401).json({ message: "Please sign in" });
    if (roles.length && !roles.includes(user.Role)) return deny(res);

    const id = String(user._id);
    const companies = (user.Company || []).map(String);
    req.account = { id, role: user.Role, companies };
    req.user = { _id: user._id, id, role: user.Role };
    req.User = { ...req.User, _id: user._id, role: user.Role };

    if ((roles.includes("owner") || roles.includes("employee")) && !ownInput(req)) return deny(res);
    next();
  } catch (error) {
    next(error);
  }
};

const CHECKS = {
  self: (account, id) => id === account.id,
  member: (account, id) => account.companies.includes(id),
  async ownEmployee(account, id) {
    return String((await found(Employee, id))?.UserId) === account.id;
  },
  async ownLeave(account, id) {
    const leave = await found(LeaveRequest, id);
    return !!leave && CHECKS.ownEmployee(account, leave.EmployeeId);
  },
  async colleague(account, id) {
    const owner = await found(Owner, id);
    return !!owner && account.companies.includes(String(owner.CompanyId));
  },
  async companyDocument(account, id) {
    const document = await found(VerificationDocument, id);
    return !!document && account.companies.includes(String(document.CompanyId));
  },
  async companyRequest(account, id) {
    const request = await found(PromotionRequest, id);
    return !!request && account.companies.includes(String(request.CompanyId));
  },
};

/** Checks the named route parameters, e.g. protect(router, { companyId: "member" }). */
function protect(router, params) {
  for (const [name, check] of Object.entries(params)) {
    router.param(name, async (req, res, next, value) => {
      try {
        if (req.account.role === "superadmin") return next();
        return (await CHECKS[check](req.account, String(value))) ? next() : deny(res);
      } catch (error) {
        next(error);
      }
    });
  }
}

module.exports = { allow, protect, checkInput };
