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

const allowedOrigins = [
  process.env.FRONTEND_URL_LOCAL,
  process.env.FRONTEND_URL,
].filter(Boolean).map((url) => url.replace(/\/$/, ""));

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: origin ${origin} not allowed`));
    }
  },
  credentials: true,
  exposedHeaders: ["authorization"],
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
    }),
  );
  app.use(loggerMiddleware);
  app.use((req, res, next) => {
    logger.info(`Incoming request: ${req.method} ${req.url} - Client IP: ${req.ip}`);
    next();
  });
};
const initializeRoutes = () => {
  app.use("/", Routes);
};
const initializeErrorHandler = () => {
  app.use(errorHandler);
};
const initializeApp = async () => {
  try {
    await connectDB();
    initializeMiddlewares();
    initializeRoutes();
    initializeErrorHandler();
    logger.info("Routes running");
    initializeCronJobs();
  } catch (error) {
    logger.error("Error during app initialization: ", error);
    throw error;
  }
};
const initializeCronJobs = () => {
  scheduleMetricsUpdate();
  scheduleRagJob();
};
module.exports = { app, initializeApp };
