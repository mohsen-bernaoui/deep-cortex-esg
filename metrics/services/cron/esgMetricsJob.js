const cron = require("node-cron");
const { syncAllESGModels, updateESGMetrics } = require("../api/modelMetricsService");

const scheduleMetricsUpdate = () => {
  // Run daily at 2 AM
  cron.schedule("0 2 * * *", async () => {
    console.log("Running scheduled ESG metrics update...");
    try {
      const results = await syncAllESGModels();
      await updateESGMetrics(results);
      console.log("ESG metrics update completed successfully");
    } catch (error) {
      console.error("Error in scheduled update:", error.message);
    }
  });
  console.log("Scheduled ESG metrics update for 2 AM daily");
};

const runManualUpdate = async () => {
  console.log("Running manual ESG metrics update...");
  try {
    const results = await syncAllESGModels();
    const metrics = await updateESGMetrics(results);
    console.log("Manual update completed successfully");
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
