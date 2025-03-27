const logger = require("../config/logger");

const errorHandler = (err, req, res, next) => {
  logger.error(`Error: ${err.message}, Stack: ${err.stack}`);
  res.status(500).json({ error: "Something went wrong!" });
  next(err);
};

module.exports = errorHandler;
