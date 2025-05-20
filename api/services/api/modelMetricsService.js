const axios = require("axios");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
} = require("../../models/ESG Metrics");

const baseUrl = process.env.MODEL_API_URL;

const modelCategoryEndpoints = {
  environment: `${baseUrl}/environnement/models`,
  social: `${baseUrl}/social/models`,
  governance: `${baseUrl}/gouvernance/models`,
};

const modelMap = {
  environment: EnvironmentModelMetrics,
  social: SocialModelMetrics,
  governance: GovernanceModelMetrics,
};

const categoryApiPathMap = {
  environment: "environnement",
  social: "social",
  governance: "gouvernance",
};

async function getAvailableModels(category) {
  try {
    const response = await axios.get(modelCategoryEndpoints[category]);
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${category} models:`, error.message);
    throw error;
  }
}

async function fetchModelMetrics(category, modelPath, targetName) {
  try {
    const apiCategory = categoryApiPathMap[category];
    const url = `${baseUrl}/${apiCategory}/ensemble`;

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

async function saveModelMetrics(category, modelPath, targetName, metricsData) {
  try {
    const Model = modelMap[category];
    if (!Model) {
      throw new Error(`No model found for category: ${category}`);
    }

    const dataToSave = {
      model_path: modelPath,
      target_name: targetName,
      model_name: metricsData.metadata?.model_name || "",
      performance_metrics: metricsData.metadata?.performance_metrics || {},
      models: metricsData.models || [],
      training_data: metricsData.training_data || {},
      test_data: metricsData.test_data || {},
      forecasts: metricsData.forecasts || [],
      configuration: metricsData.configuration || {},
      ensemble_details: metricsData.ensemble_details || {},
      lastUpdated: new Date(),
    };

    // Parse GRI reference and categories from the model path
    if (modelPath.includes("/")) {
      const pathParts = modelPath.split("/");
      const commonData = {
        category: pathParts[1] || "",
        subcategory: pathParts[2] || "",
        gri_reference: pathParts.find((p) => p.startsWith("GRI")) || "",
      };

      if (category === "environment") {
        dataToSave.environmentSpecificData = commonData;
      } else if (category === "social") {
        dataToSave.socialSpecificData = commonData;
      } else if (category === "governance") {
        dataToSave.governanceSpecificData = commonData;
      }
    }

    const result = await Model.findOneAndUpdate(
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

async function syncCategoryModels(category) {
  try {
    console.log(`Starting synchronization of ${category} models...`);
    const models = await getAvailableModels(category);
    const results = [];

    for (const [modelPath, targets] of Object.entries(models)) {
      for (const targetName of targets) {
        try {
          console.log(
            `Processing ${category} model: ${modelPath}, target: ${targetName}`
          );

          const metricsData = await fetchModelMetrics(
            category,
            modelPath,
            targetName
          );

          const savedMetrics = await saveModelMetrics(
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

async function syncAllESGModels() {
  try {
    console.log("Starting synchronization of all ESG models...");

    const results = {
      environment: await syncCategoryModels("environment"),
      social: await syncCategoryModels("social"),
      governance: await syncCategoryModels("governance"),
    };

    console.log("Completed synchronization of all ESG models.");
    return results;
  } catch (error) {
    console.error("Error in syncAllESGModels:", error.message);
    throw error;
  }
}

async function calculateESGScores(results) {
  const getAverageR2 = (metrics) => {
    if (!metrics || !metrics.length) return 0;
    const validMetrics = metrics.filter(
      (m) => m.performance_metrics?.R2 !== undefined
    );
    if (!validMetrics.length) return 0;
    return (
      validMetrics.reduce((sum, m) => sum + m.performance_metrics.R2, 0) /
      validMetrics.length
    );
  };

  const envR2 = getAverageR2(results.environment || []);
  const socialR2 = getAverageR2(results.social || []);
  const govR2 = getAverageR2(results.governance || []);

  return {
    environment: Math.round(envR2 * 100),
    social: Math.round(socialR2 * 100),
    governance: Math.round(govR2 * 100),
    overall: Math.round((envR2 * 0.3 + socialR2 * 0.3 + govR2 * 0.4) * 100),
    dataQuality: (envR2 + socialR2 + govR2) / 3,
    dataCompleteness: Math.min(
      1,
      ((results.environment?.length || 0) +
        (results.social?.length || 0) +
        (results.governance?.length || 0)) /
        30
    ),
  };
}

async function updateESGMetrics(results) {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const quarter = Math.floor(now.getMonth() / 3) + 1;
    const company = "DefaultCompany";

    const scores = await calculateESGScores(results);

    const metrics = await ESGMetrics.findOneAndUpdate(
      { company, year, quarter },
      {
        company,
        year,
        quarter,
        environment_metrics: results.environment?.map((m) => m._id) || [],
        social_metrics: results.social?.map((m) => m._id) || [],
        governance_metrics: results.governance?.map((m) => m._id) || [],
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

    return metrics;
  } catch (error) {
    console.error("Error in updateESGMetrics:", error.message);
    throw error;
  }
}

module.exports = {
  getAvailableModels,
  fetchModelMetrics,
  saveModelMetrics,
  syncCategoryModels,
  syncAllESGModels,
  calculateESGScores,
  updateESGMetrics,
};
