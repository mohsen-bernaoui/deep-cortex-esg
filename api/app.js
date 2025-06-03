require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const { connectDB } = require("./config/db");
const Routes = require("./routes/index");
const winston = require("winston");
const rateLimit = require("express-rate-limit");
const errorHandler = require("./middlewares/errorHandler");
const loggerMiddleware = require("./middlewares/loggerMiddleware");
const { scheduleMetricsUpdate } = require("./services/cron/esgMetricsJob");
const { scheduleRagJob } = require("./services/cron/scheduleRagJob");
const logger = require("./config/logger");
const app = express();

const corsOptions = {
  origin: process.env.FRONTEND_URL_LOCAL,
  credentials: true,
  methods: "GET,POST,PUT,DELETE,OPTIONS,HEAD,PATCH",
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Access-Control-Allow-Credentials",
    "Access-Control-Allow-Origin",
  ],
};

const initializeMiddlewares = () => {
  app.use(cors(corsOptions));
  app.use(cookieParser());
  app.use(express.json());
  app.use(
    rateLimit({
      windowMs: 1080 * 60 * 1000,
      max: 1000,
      message: "Too many requests from this IP, please try again later.",
    })
  );
  app.use(loggerMiddleware);
};
app.use((req, res, next) => {
  logger.info(
    `Incoming request: ${req.method} ${req.url} - Client IP: ${
      req.ip
    } - Hardware: ${res.get("X-Powered-By")}`
  );
  next();
});
const initializeRoutes = () => {
  app.use("/", Routes);
};
app.use((err, req, res, next) => {
  logger.error(`Error: ${err.message}`);
  res.status(500).json({ message: err.message });
});
const initializeErrorHandler = () => {
  app.use(errorHandler);
};
const initializeCronJobs = () => {
  scheduleMetricsUpdate();
  scheduleRagJob();
};
const initializeApp = async () => {
  try {
    await connectDB();
    initializeMiddlewares();
    initializeRoutes();
    initializeErrorHandler();
    initializeCronJobs();
  } catch (error) {
    logger.error("Error during app initialization: ", error);
    throw error;
  }
};

module.exports = { app, initializeApp };
