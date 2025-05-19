// models/index.js
const mongoose = require("mongoose");
const EnvironmentModelMetrics = require("./schemas/EnvironmentModelMetrics");
const SocialModelMetrics = require("./schemas/SocialModelMetrics");
const GovernanceModelMetrics = require("./schemas/GovernanceModelMetrics");
const ESGMetrics = require("./schemas/ESGMetrics");

module.exports = {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
};
