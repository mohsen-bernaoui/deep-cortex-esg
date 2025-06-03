// Base Performance Metrics
export interface PerformanceMetrics {
    MSE?: number;
    MAE?: number;
    RMSE?: number;
    R2?: number;
}

// Model Details
export interface ModelDetails {
    type: string;
    name: string;
    parameters: Record<string, number>;
    test_predictions: number[];
    future_predictions: number[];
}

// Training Data
export interface TrainingData {
    last_features: number[];
    feature_columns: string[];
    target: {
        dates: string[];
        values: number[];
    };
}

// Test Data
export interface TestData {
    actual: {
        dates: string[];
        values: number[];
    };
    predicted: {
        dates: string[];
        values: number[];
    };
}

// Forecasts
export interface Forecasts {
    dates: string[];
    values: number[];
    dataframe: Record<string, number>;
}

// Configuration
export interface ModelConfiguration {
    target_column: string;
    time_column: string;
    feature_columns: string[];
    forecast_period: string;
    forecast_steps: number;
}

// Ensemble Details
export interface EnsembleDetails {
    weights: Record<string, number>;
    combined_predictions: {
        test: number[];
        future: number[];
    };
}
// Rag Analysis
export interface RagAnalysis {
    generated_text: string;
    model_used: string;
    rag_context_used: boolean;
    context_chunks_count: number;
    processing_time_seconds: number;
    rag_error: string;
    last_updated: Date;
}

// Base Model Metrics
export interface BaseModelMetrics {
    _id?: string;
    target_name: string;
    model_name: string;
    model_path: string;
    created_at?: Date;
    version?: string;
    performance_metrics: PerformanceMetrics;
    models: Record<string, ModelDetails>;
    training_data: TrainingData;
    test_data: TestData;
    forecasts: Forecasts;
    configuration: ModelConfiguration;
    ensemble_details: EnsembleDetails;
    rag_analysis?: RagAnalysis;
    lastUpdated?: Date;
    createdAt?: Date;
    updatedAt?: Date;
    
}