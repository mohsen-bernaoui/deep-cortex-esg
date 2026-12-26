require("dotenv").config();
const http = require("http");
const { app, initializeApp } = require("./app");

// Uploads are written here before they go to Cloudinary.
require("fs").mkdirSync("uploads", { recursive: true });
const logger = require("./config/logger");

const startServer = async () => {
  try {
    logger.info("Initializing the app...");
    await initializeApp();
    logger.info("App initialized");

    const server = http.createServer(app);

    const PORT = process.env.PORT || 3000;
    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });

    process.on("SIGINT", () => {
      logger.info("Shutting down gracefully...");
      server.close(() => {
        logger.info("Server shut down successfully");
        process.exit(0);
      });
    });
  } catch (error) {
    logger.error("Error starting server: ", error);
    process.exit(1);
  }
};

startServer();
