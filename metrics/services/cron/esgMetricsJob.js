// services/cron/esgMetricsJob.js
const cron = require("node-cron");
const modelMetricsService = require("../api/modelMetricsService");
const { ESGMetrics } = require("../../models");

/**
 * ESG Metrics Job service for scheduling and executing cron jobs
 */
class ESGMetricsJob {
  constructor() {
    // Initialize the cron job schedule
    this.cronSchedule = "0 2 * * *"; // Every day at 2:00 AM
  }

  /**
   * Start the ESG metrics cron job
   */
  start() {
    console.log(`Starting ESG metrics job with schedule: ${this.cronSchedule}`);

    cron.schedule(this.cronSchedule, async () => {
      console.log(`Running ESG metrics job at ${new Date().toISOString()}`);
      try {
        await this.executeJob();
        console.log("ESG metrics job completed successfully");
      } catch (error) {
        console.error("Error executing ESG metrics job:", error.message);
      }
    });
  }

  /**
   * Execute the ESG metrics job
   * Fetches all model metrics and updates the database
   */
  async executeJob() {
    try {
      // Sync all ESG models
      const results = await modelMetricsService.syncAllESGModels();

      // Get current date to determine year and quarter
      const now = new Date();
      const year = now.getFullYear();
      const quarter = Math.floor(now.getMonth() / 3) + 1;

      // Default company - can be expanded for multiple companies
      const company = "DefaultCompany";

      // Calculate scores based on the metrics
      // This is a simplified example - you would implement your own scoring logic
      const scores = await this.calculateESGScores(results);

      // Save or update ESG metrics document
      await ESGMetrics.findOneAndUpdate(
        { company, year, quarter },
        {
          company,
          year,
          quarter,
          environment_metrics: results.environment.map((m) => m._id),
          social_metrics: results.social.map((m) => m._id),
          governance_metrics: results.governance.map((m) => m._id),
          environment_score: scores.environment,
          social_score: scores.social,
          governance_score: scores.governance,
          overall_esg_score: scores.overall,
          metadata: {
            generated_at: new Date(),
            data_quality_score: scores.dataQuality,
            data_completeness: scores.dataCompleteness,
          },
        },
        { upsert: true, new: true }
      );

      console.log(`Updated ESG metrics for ${company}, ${year} Q${quarter}`);
    } catch (error) {
      console.error("Error in ESG metrics job execution:", error.message);
      throw error;
    }
  }

  /**
   * Calculate ESG scores based on model metrics
   * @param {Object} results - Results from model metrics synchronization
   * @returns {Object} - Calculated ESG scores
   */
  async calculateESGScores(results) {
    // This is a simplified scoring algorithm
    // In a real-world scenario, you would implement a more sophisticated approach

    const getAverageR2 = (metrics) => {
      if (!metrics || metrics.length === 0) return 0;
      const validMetrics = metrics.filter(
        (m) =>
          m.performance_metrics && typeof m.performance_metrics.R2 === "number"
      );
      if (validMetrics.length === 0) return 0;

      const sum = validMetrics.reduce(
        (acc, metric) => acc + metric.performance_metrics.R2,
        0
      );
      return sum / validMetrics.length;
    };

    // Calculate average R2 scores for each category
    const envR2 = getAverageR2(results.environment);
    const socialR2 = getAverageR2(results.social);
    const govR2 = getAverageR2(results.governance);

    // Calculate category scores (scaled from 0-100)
    const envScore = Math.round(envR2 * 100);
    const socialScore = Math.round(socialR2 * 100);
    const govScore = Math.round(govR2 * 100);

    // Calculate overall score (weighted average)
    const overallScore = Math.round(
      envScore * 0.3 + socialScore * 0.3 + govScore * 0.4
    );

    // Calculate data quality metrics
    const dataCompleteness = Math.min(
      1,
      (results.environment.length +
        results.social.length +
        results.governance.length) /
        30
    );

    const dataQuality = (envR2 + socialR2 + govR2) / 3;

    return {
      environment: envScore,
      social: socialScore,
      governance: govScore,
      overall: overallScore,
      dataQuality,
      dataCompleteness,
    };
  }

  /**
   * Run the job immediately (manual trigger)
   */
  async runNow() {
    console.log("Manually triggering ESG metrics job...");
    try {
      await this.executeJob();
      console.log("Manual ESG metrics job completed successfully");
    } catch (error) {
      console.error("Error executing manual ESG metrics job:", error.message);
      throw error;
    }
  }
}

module.exports = new ESGMetricsJob();
