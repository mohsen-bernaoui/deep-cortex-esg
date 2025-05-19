// services/api/modelMetricsService.js
const axios = require("axios");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
} = require("../../models");

/**
 * Service for fetching and managing model metrics
 */
class ModelMetricsService {
  constructor() {
    this.baseUrl = "http://127.0.0.1:80";
    this.modelCategoryEndpoints = {
      environment: `${this.baseUrl}/environnement/models`,
      social: `${this.baseUrl}/social/models`,
      governance: `${this.baseUrl}/gouvernance/models`,
    };

    // Map API endpoints to MongoDB models
    this.modelMap = {
      environment: EnvironmentModelMetrics,
      social: SocialModelMetrics,
      governance: GovernanceModelMetrics,
    };

    // Map API category names to URL paths
    this.categoryApiPathMap = {
      environment: "environnement",
      social: "social",
      governance: "gouvernance",
    };
  }

  /**
   * Get all available models for a specific ESG category
   * @param {string} category - environment, social, or governance
   * @returns {Promise<Object>} - Object containing model paths and target names
   */
  async getAvailableModels(category) {
    try {
      const response = await axios.get(this.modelCategoryEndpoints[category]);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${category} models:`, error.message);
      throw error;
    }
  }

  /**
   * Fetch metrics for a specific model
   * @param {string} category - environment, social, or governance
   * @param {string} modelPath - Path to the model
   * @param {string} targetName - Target name for the model
   * @returns {Promise<Object>} - Model metrics data
   */
  async fetchModelMetrics(category, modelPath, targetName) {
    try {
      const apiCategory = this.categoryApiPathMap[category];
      const url = `${this.baseUrl}/${apiCategory}/ensemble`;

      const response = await axios.get(url, {
        params: {
          model_path: modelPath,
          target_name: targetName,
        },
      });

      return response.data;
    } catch (error) {
      console.error(
        `Error fetching ${category} model metrics for ${modelPath}/${targetName}:`,
        error.message
      );
      throw error;
    }
  }

  /**
   * Save or update model metrics in the database
   * @param {string} category - environment, social, or governance
   * @param {string} modelPath - Path to the model
   * @param {string} targetName - Target name for the model
   * @param {Object} metricsData - Model metrics data
   * @returns {Promise<Object>} - Saved model metrics document
   */
  async saveModelMetrics(category, modelPath, targetName, metricsData) {
    try {
      const ModelSchema = this.modelMap[category];

      // Prepare data for saving
      const dataToSave = {
        model_path: modelPath,
        target_name: targetName,
        model_name: metricsData.metadata.model_name,
        performance_metrics: metricsData.metadata.performance_metrics,
        models: metricsData.models,
        training_data: metricsData.training_data,
        test_data: metricsData.test_data,
        forecasts: metricsData.forecasts,
        configuration: metricsData.configuration,
        ensemble_details: metricsData.ensemble_details,
        lastUpdated: new Date(),
      };

      // Parse GRI reference and categories from the model path
      if (modelPath.includes("/")) {
        const pathParts = modelPath.split("/");
        if (category === "environment") {
          dataToSave.environmentSpecificData = {
            category: pathParts[1] || "",
            subcategory: pathParts[2] || "",
            gri_reference: pathParts.find((p) => p.startsWith("GRI")) || "",
          };
        } else if (category === "social") {
          dataToSave.socialSpecificData = {
            category: pathParts[1] || "",
            subcategory: pathParts[2] || "",
            gri_reference: pathParts.find((p) => p.startsWith("GRI")) || "",
          };
        } else if (category === "governance") {
          dataToSave.governanceSpecificData = {
            category: pathParts[1] || "",
            subcategory: pathParts[2] || "",
            gri_reference: pathParts.find((p) => p.startsWith("GRI")) || "",
          };
        }
      }

      // Use findOneAndUpdate with upsert to either update existing or create new
      const result = await ModelSchema.findOneAndUpdate(
        { model_path: modelPath, target_name: targetName },
        dataToSave,
        { upsert: true, new: true }
      );

      return result;
    } catch (error) {
      console.error(
        `Error saving ${category} model metrics for ${modelPath}/${targetName}:`,
        error.message
      );
      throw error;
    }
  }

  /**
   * Synchronize all models for a specific category
   * @param {string} category - environment, social, or governance
   * @returns {Promise<Array>} - Array of saved model metrics
   */
  async syncCategoryModels(category) {
    try {
      console.log(`Starting synchronization of ${category} models...`);

      // Get all available models
      const models = await this.getAvailableModels(category);
      const results = [];

      // Process each model path and its targets
      for (const [modelPath, targets] of Object.entries(models)) {
        for (const targetName of targets) {
          try {
            console.log(
              `Fetching ${category} model: ${modelPath}, target: ${targetName}`
            );

            // Fetch model metrics
            const metricsData = await this.fetchModelMetrics(
              category,
              modelPath,
              targetName
            );

            // Save to database
            const savedMetrics = await this.saveModelMetrics(
              category,
              modelPath,
              targetName,
              metricsData
            );
            results.push(savedMetrics);

            console.log(
              `Successfully saved ${category} model: ${modelPath}, target: ${targetName}`
            );
          } catch (error) {
            console.error(
              `Error processing ${category} model ${modelPath}/${targetName}:`,
              error.message
            );
            // Continue with the next model even if one fails
          }
        }
      }

      console.log(
        `Completed synchronization of ${category} models. Processed ${results.length} models.`
      );
      return results;
    } catch (error) {
      console.error(`Error syncing ${category} models:`, error.message);
      throw error;
    }
  }

  /**
   * Synchronize all ESG models (environment, social, governance)
   * @returns {Promise<Object>} - Object containing results for each category
   */
  async syncAllESGModels() {
    try {
      console.log("Starting synchronization of all ESG models...");

      const results = {
        environment: [],
        social: [],
        governance: [],
      };

      // Process each category
      for (const category of Object.keys(this.modelCategoryEndpoints)) {
        try {
          results[category] = await this.syncCategoryModels(category);
        } catch (error) {
          console.error(`Error syncing ${category} category:`, error.message);
          // Continue with the next category even if one fails
        }
      }

      console.log("Completed synchronization of all ESG models.");
      return results;
    } catch (error) {
      console.error("Error in syncAllESGModels:", error.message);
      throw error;
    }
  }
}

module.exports = new ModelMetricsService();
