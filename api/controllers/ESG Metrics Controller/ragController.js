// controllers/ragController.js
const {
  runRagCronJob,
  getJobStatus,
} = require("../../services/api/ragCronJob");

/**
 * @desc    Manually trigger the RAG cron job
 * @route   POST /api/rag/run
 * @access  Private/Admin
 */
async function runRagJob(req, res) {
  try {
    console.log("Manual RAG job triggered at", new Date().toISOString());

    // Run the cron job
    await runRagCronJob();

    res.status(200).json({
      success: true,
      message: "RAG cron job completed successfully",
    });
  } catch (error) {
    console.error("Error in manual RAG job:", error);
    res.status(500).json({
      success: false,
      message: "Error running RAG cron job",
      error: error.message,
    });
  }
}

/**
 * @desc    Get status of the last RAG job
 * @route   GET /api/rag/status
 * @access  Private/Admin
 */
async function getRagJobStatus(req, res) {
  try {
    const status = getJobStatus();

    res.status(200).json({
      success: true,
      message: "RAG job status",
      data: {
        lastRun: status.lastRun,
        lastSuccess: status.lastSuccess,
        lastError: status.lastError,
        nextRun: status.nextRun,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching RAG job status",
      error: error.message,
    });
  }
}

module.exports = {
  runRagJob,
  getRagJobStatus,
};
