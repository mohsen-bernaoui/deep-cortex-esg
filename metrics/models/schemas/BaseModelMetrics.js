// models/schemas/BaseModelMetrics.js
const mongoose = require("mongoose");

/**
 * Base schema for all model metrics
 * Contains common fields across all ESG categories
 */
const BaseModelMetricsSchema = new mongoose.Schema(
  {
    target_name: {
      type: String,
      required: true,
      index: true,
    },
    model_name: {
      type: String,
      required: true,
    },
    model_path: {
      type: String,
      required: true,
      index: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
    version: {
      type: String,
      default: "1.0",
    },
    performance_metrics: {
      MSE: Number,
      MAE: Number,
      RMSE: Number,
      R2: Number,
    },
    models: {
      type: Map,
      of: {
        type: {
          type: String,
        },
        name: {
          type: String,
        },
        parameters: mongoose.Schema.Types.Mixed,
        test_predictions: [Number],
        future_predictions: [Number],
      },
    },
    training_data: {
      last_features: [Number],
      feature_columns: [String],
      target: {
        dates: [String],
        values: [Number],
      },
    },
    test_data: {
      actual: {
        dates: [String],
        values: [Number],
      },
      predicted: {
        dates: [String],
        values: [Number],
      },
    },
    forecasts: {
      dates: [String],
      values: [Number],
      dataframe: mongoose.Schema.Types.Mixed,
    },
    configuration: {
      target_column: String,
      time_column: String,
      feature_columns: [String],
      forecast_period: String,
      forecast_steps: Number,
    },
    ensemble_details: {
      weights: mongoose.Schema.Types.Mixed,
      combined_predictions: {
        test: [Number],
        future: [Number],
      },
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    strict: false, // Allow for flexibility in model data
  }
);

// Add indexes for better query performance
BaseModelMetricsSchema.index(
  { model_path: 1, target_name: 1 },
  { unique: true }
);

module.exports = BaseModelMetricsSchema;
