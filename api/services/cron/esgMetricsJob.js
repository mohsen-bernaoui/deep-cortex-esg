const cron = require("node-cron");
const {
  syncAllESGModels,
  updateESGMetrics,
} = require("../api/modelMetricsService");

const scheduleMetricsUpdate = () => {
  // Run daily at 2 AM
  cron.schedule("0 2 * * *", async () => {
    try {
      const results = await syncAllESGModels();
      await updateESGMetrics(results);
    } catch (error) {
      console.error(
        "Error during scheduled ESG metrics update:",
        error.message
      );
    }
  });
  console.log("Scheduled ESG metrics update for 2 AM daily");
};

const runManualUpdate = async () => {
  try {
    const results = await syncAllESGModels();
    const metrics = await updateESGMetrics(results);
    return metrics;
  } catch (error) {
    console.error("Error in manual update:", error.message);
    throw error;
  }
};

module.exports = {
  scheduleMetricsUpdate,
  runManualUpdate,
};
