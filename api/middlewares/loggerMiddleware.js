const logger = require("../config/logger");

const loggerMiddleware = (req, res, next) => {
  logger.info(`Request: ${req.method} ${req.url}`);

  res.on("finish", () => {
    logger.info(
      `Response: ${req.method} ${req.url} - Status: ${
        res.statusCode
      } - Response Time: ${res.get(
        "X-Response-Time"
      )} - Response Size: ${res.get("Content-Length")} - Hardware: ${res.get(
        "X-Powered-By"
      )} - Client IP: ${req.ip}`
    );
  });

  next();
};

module.exports = loggerMiddleware;
