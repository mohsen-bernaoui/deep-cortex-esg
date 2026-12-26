require("dotenv").config();
const axios = require("axios");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
} = require("../../models/ESG Metrics");
const { writeFileSync, readFileSync, existsSync } = require("fs");
const path = require("path");
const STATUS_FILE = path.join(__dirname, "ragJobStatus.json");
const RAG_API_URL = process.env.RAG_API_URL;

// Helper function to get job status
function getJobStatus() {
  try {
    if (existsSync(STATUS_FILE)) {
      return JSON.parse(readFileSync(STATUS_FILE, "utf8"));
    }
    return {
      lastRun: null,
      lastSuccess: null,
      lastError: null,
      nextRun: null,
    };
  } catch (error) {
    console.error("Error reading job status file:", error);
    return {
      lastRun: null,
      lastSuccess: null,
      lastError: null,
      nextRun: null,
    };
  }
}
// Helper function to update job status
function updateJobStatus({ success, error = null }) {
  try {
    const status = {
      lastRun: new Date().toISOString(),
      lastSuccess: success
        ? new Date().toISOString()
        : getJobStatus().lastSuccess,
      lastError: error
        ? {
            message: error.message,
            timestamp: new Date().toISOString(),
          }
        : null,
      nextRun: null, // You can calculate this if you have a fixed schedule
    };

    writeFileSync(STATUS_FILE, JSON.stringify(status, null, 2));
    return status;
  } catch (error) {
    console.error("Error updating job status file:", error);
  }
}
// Fetch ESG metrics with populated references
async function getEsgMetrics() {
  return ESGMetrics.find()
    .populate("environment_metrics")
    .populate("social_metrics")
    .populate("governance_metrics")
    .exec();
}

// Process a single model for RAG analysis
async function processModelForRAG(model, esgType) {
  try {
    const requestBody = {
      esg_type: esgType,
      esg_subtype: model.model_path,
      esg_target: model.target_name,
      esg_target_metrics: model.toObject(),
      prompt: `Décrivez les métriques de performance de la cible '${
        model.target_name
      }' du secteur ${esgType}. 

Analysez les données fournies en décrivant:
- Les valeurs de performance et tendances observées
- La précision du modèle prédictif et ses indicateurs d'erreur
- L'évolution des métriques sur la période analysée
- Les patterns significatifs dans les données
- Les implications de ces résultats pour la performance ${esgType.toLowerCase()}

Fournissez une description analytique en français sous forme de paragraphes fluides. 
Basez-vous uniquement sur les données métriques fournies. 
Utilisez un style factuel et descriptif sans formulations interrogatives.`,
      model_preference: "smollm2-360m",
      max_context_chunks: 5,
    };

    // Add specific data based on ESG type
    switch (esgType) {
      case "Environnement":
        requestBody.esg_target_metrics.specificData =
          model.environmentSpecificData;
        break;
      case "Social":
        requestBody.esg_target_metrics.specificData = model.socialSpecificData;
        break;
      case "Gouvernance":
        requestBody.esg_target_metrics.specificData =
          model.governanceSpecificData;
        break;
    }
    
    
    const response = await axios.post(`${RAG_API_URL}/analyze`, requestBody);
    return response.data;
  } catch (error) {
    console.error(
      `Error processing RAG for ${esgType} model ${model.target_name}:`,
      error.message
    );
    return {
      generated_text: null,
      model_used: null,
      rag_context_used: false,
      context_chunks_count: 0,
      processing_time_seconds: 0,
      rag_error: error.message,
    };
  }
}
// Update model with RAG analysis results
async function updateModelWithRAG(model, esgType, ragResult) {
  try {
    const updateData = {
      rag_analysis: {
        generated_text: ragResult.generated_text,
        model_used: ragResult.model_used,
        rag_context_used: ragResult.rag_context_used,
        context_chunks_count: ragResult.context_chunks_count,
        processing_time_seconds: ragResult.processing_time_seconds,
        rag_error: ragResult.rag_error,
        last_updated: new Date(),
      },
      lastUpdated: new Date(),
    };

    let updatedModel;
    switch (esgType) {
      case "Environnement":
        updatedModel = await EnvironmentModelMetrics.findByIdAndUpdate(
          model._id,
          updateData,
          { new: true }
        );
        break;
      case "Social":
        updatedModel = await SocialModelMetrics.findByIdAndUpdate(
          model._id,
          updateData,
          { new: true }
        );
        break;
      case "Gouvernance":
        updatedModel = await GovernanceModelMetrics.findByIdAndUpdate(
          model._id,
          updateData,
          { new: true }
        );
        break;
      default:
        throw new Error(`Unknown ESG type: ${esgType}`);
    }

    return updatedModel;
  } catch (error) {
    console.error(
      `Error updating ${esgType} model ${model._id} with RAG results:`,
      error
    );
    throw error;
  }
}

// Process all ESG metrics and their associated models
async function processAllEsgMetrics() {
  try {
    const esgMetrics = await getEsgMetrics();

    for (const esgMetric of esgMetrics) {
      console.log(
        `Processing ESG metrics for ${esgMetric.company} (${esgMetric.year} Q${esgMetric.quarter})`
      );

      // Process Environment metrics
      for (const envModel of esgMetric.environment_metrics) {
        const ragResult = await processModelForRAG(envModel, "Environnement");
        await updateModelWithRAG(envModel, "Environnement", ragResult);
        console.log(
          `Updated Environnement model ${envModel.target_name} with RAG analysis`
        );
      }

      // Process Social metrics
      for (const socialModel of esgMetric.social_metrics) {
        const ragResult = await processModelForRAG(socialModel, "Social");
        await updateModelWithRAG(socialModel, "Social", ragResult);
        console.log(
          `Updated Social model ${socialModel.target_name} with RAG analysis`
        );
      }

      // Process Governance metrics
      for (const govModel of esgMetric.governance_metrics) {
        const ragResult = await processModelForRAG(govModel, "Gouvernance");
        await updateModelWithRAG(govModel, "Gouvernance", ragResult);
        console.log(
          `Updated Governance model ${govModel.target_name} with RAG analysis`
        );
      }
    }

    console.log("Completed processing all ESG metrics");
  } catch (error) {
    console.error("Error processing ESG metrics:", error);
    throw error;
  }
}

// Main cron job function
async function runRagCronJob() {
  try {
    await processAllEsgMetrics();
    updateJobStatus({ success: true });
    return { success: true, error: null };
  } catch (error) {
    console.error("Error in RAG cron job:", error);
    updateJobStatus({ success: false, error });
    return { success: false, error };
  }
}

module.exports = {
  runRagCronJob,
  getJobStatus,
};
