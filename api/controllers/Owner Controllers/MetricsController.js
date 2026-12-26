const Company = require("../../models/Company/Company");
const Employee = require("../../models/Company/Roles/Employee");
const VerificationDocument = require("../../models/Company/Documents/Verification Documents");
const ESGMetrics = require("../../models/ESG Metrics/schemas/ESGMetrics");
const LeaveRequest = require("../../models/Company/Company Requests/Leave Request");
const JoinRequest = require("../../models/Company/Company Requests/Join Request");
const mongoose = require("mongoose");
const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

class MetricsController {
  async getCompanyMetrics(req, res) {
    try {
      const { companyId } = req.params;
      const { period = "30j" } = req.query;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).json({ error: "Invalid company ID" });
      }

      const periodDays = { "7j": 7, "30j": 30, "90j": 90, "1an": 365 }[period] || 30;
      const since = daysAgo(periodDays);
      const prevSince = daysAgo(periodDays * 2);

      // Employee counts
      const [employeeCount, prevEmployeeCount] = await Promise.all([
        Employee.countDocuments({ CompanyId: companyId, Active: true }),
        Employee.countDocuments({
          CompanyId: companyId,
          Active: true,
          createdAt: { $lt: since },
        }),
      ]);
      const employeeGrowth =
        prevEmployeeCount > 0
          ? Math.round(((employeeCount - prevEmployeeCount) / prevEmployeeCount) * 100)
          : 0;

      // Document counts
      const [documentCount, prevDocumentCount] = await Promise.all([
        VerificationDocument.countDocuments({ CompanyId: companyId }),
        VerificationDocument.countDocuments({
          CompanyId: companyId,
          createdAt: { $lt: since },
        }),
      ]);
      const documentGrowth =
        prevDocumentCount > 0
          ? Math.round(((documentCount - prevDocumentCount) / prevDocumentCount) * 100)
          : 0;

      // Validation rate
      const [totalDocs, validatedDocs] = await Promise.all([
        VerificationDocument.countDocuments({ CompanyId: companyId }),
        VerificationDocument.countDocuments({ CompanyId: companyId, Status: "verified" }),
      ]);
      const validationRate = totalDocs > 0 ? Math.round((validatedDocs / totalDocs) * 100) : 0;

      // ESG score — use latest record
      const latestESG = await ESGMetrics.findOne({ company: companyId })
        .sort({ year: -1, quarter: -1 })
        .lean();
      const esgScore = latestESG ? Math.round(latestESG.overall_esg_score || 0) : 0;

      // Document trend (last N days, grouped by day)
      const docTrendRaw = await VerificationDocument.aggregate([
        {
          $match: {
            CompanyId: new mongoose.Types.ObjectId(companyId),
            createdAt: { $gte: since },
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]);
      const documentTrend = docTrendRaw.map((d) => ({ date: d._id, count: d.count }));

      // Document distribution by status
      const docDistRaw = await VerificationDocument.aggregate([
        { $match: { CompanyId: new mongoose.Types.ObjectId(companyId) } },
        { $group: { _id: "$Status", value: { $sum: 1 } } },
      ]);
      const documentDistribution = docDistRaw.map((d) => ({
        name: d._id || "inconnu",
        value: d.value,
      }));

      // Document activity (uploaded vs validated per period segment)
      const docActivityRaw = await VerificationDocument.aggregate([
        {
          $match: {
            CompanyId: new mongoose.Types.ObjectId(companyId),
            createdAt: { $gte: since },
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            uploaded: { $sum: 1 },
            validated: {
              $sum: { $cond: [{ $eq: ["$Status", "verified"] }, 1, 0] },
            },
          },
        },
        { $sort: { _id: 1 } },
      ]);
      const documentActivity = docActivityRaw.map((d) => ({
        date: d._id,
        uploaded: d.uploaded,
        validated: d.validated,
      }));

      // ESG scores breakdown
      const esgScores = latestESG
        ? [
            {
              category: "Environnement",
              score: Math.round(latestESG.environment_score || 0),
              average: 60,
            },
            {
              category: "Social",
              score: Math.round(latestESG.social_score || 0),
              average: 58,
            },
            {
              category: "Gouvernance",
              score: Math.round(latestESG.governance_score || 0),
              average: 55,
            },
          ]
        : [];

      // Employee trend
      const empTrendRaw = await Employee.aggregate([
        {
          $match: {
            CompanyId: new mongoose.Types.ObjectId(companyId),
            createdAt: { $gte: since },
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]);
      const employeeTrend = empTrendRaw.map((d) => ({ date: d._id, count: d.count }));

      res.status(200).json({
        employeeCount,
        employeeGrowth,
        documentCount,
        documentGrowth,
        validationRate,
        validationRateChange: 0,
        esgScore,
        esgScoreChange: 0,
        documentTrend,
        documentDistribution,
        documentActivity,
        esgScores,
        employeeTrend,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to fetch company metrics",
        details: error.message,
      });
    }
  }

  async exportCompanyMetrics(req, res) {
    try {
      const { companyId } = req.params;
      const { period = "30j", format = "csv" } = req.query;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).json({ error: "Invalid company ID" });
      }

      const periodDays = { "7j": 7, "30j": 30, "90j": 90, "1an": 365 }[period] || 30;
      const since = new Date(Date.now() - periodDays * 24 * 60 * 60 * 1000);

      const [employeeCount, documentCount, validatedDocs, totalDocs] = await Promise.all([
        Employee.countDocuments({ CompanyId: companyId, Active: true }),
        VerificationDocument.countDocuments({ CompanyId: companyId }),
        VerificationDocument.countDocuments({ CompanyId: companyId, Status: "verified" }),
        VerificationDocument.countDocuments({ CompanyId: companyId }),
      ]);

      const latestESG = await ESGMetrics.findOne({ company: companyId })
        .sort({ year: -1, quarter: -1 })
        .lean();

      const validationRate = totalDocs > 0 ? Math.round((validatedDocs / totalDocs) * 100) : 0;
      const esgScore = latestESG ? Math.round(latestESG.overall_esg_score || 0) : 0;

      const csvRows = [
        ["Métrique", "Valeur", "Période"],
        ["Employés actifs", employeeCount, period],
        ["Documents totaux", documentCount, period],
        ["Documents validés", validatedDocs, period],
        ["Taux de validation (%)", validationRate, period],
        ["Score ESG", esgScore, period],
      ];

      const csvContent = csvRows.map((row) => row.join(",")).join("\n");
      const filename = `metrics-${companyId}-${period}.csv`;

      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
      return res.status(200).send(csvContent);
    } catch (error) {
      res.status(500).json({
        error: "Failed to export company metrics",
        details: error.message,
      });
    }
  }
}

module.exports = new MetricsController();
