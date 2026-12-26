"""
Auto-generated from Util\8_data_forecast.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class ForecastTools:
    """Tools for forecast"""

    from typing import Optional, Dict, Any
    from darts import TimeSeries
    def make_final_forecast(self,model, series: TimeSeries, covariates: Optional[TimeSeries] = None,
                           forecast_horizon: int = 3, show_plot: bool = True) -> TimeSeries:
        """Make final forecast with enhanced visualization"""
        import logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            # Fit model on full data
            if hasattr(model, 'supports_past_covariates') and model.supports_past_covariates:
                model.fit(series, past_covariates=covariates)
                forecast = model.predict(forecast_horizon, past_covariates=covariates)
            elif hasattr(model, 'supports_future_covariates') and model.supports_future_covariates:
                model.fit(series, future_covariates=covariates)
                forecast = model.predict(forecast_horizon, future_covariates=covariates)
            else:
                model.fit(series)
                forecast = model.predict(forecast_horizon)
        
            if show_plot:
                plt.figure(figsize=(12, 6))
                series.plot(label='Historical Data')
                forecast.plot(label=f'{forecast_horizon}-Year Forecast')
                plt.title(f'Energy Consumption Forecast - {model.__class__.__name__}')
                plt.grid(True, linestyle='--', alpha=0.7)
                plt.legend()
                plt.show()
            
            return forecast
        
        except Exception as e:
            logger.error(f"Error making forecast: {str(e)}")
            raise

    def forecast_future_years(self, ensemble_models, ensemble_weights, feature_scaler, target_scaler, 
                             X_train, y_train, n_years, cfg: ModelConfig):
        """
        Forecast future values for n_years after the training period.
    
        Returns:
            tuple: (forecast_df, forecast_values, forecast_dates)
        """
        # 1. Generate proper future dates
        last_train_date = pd.to_datetime(y_train.index[-1])
        forecast_dates = pd.date_range(
            start=last_train_date + pd.DateOffset(years=1),
            periods=n_years,
            freq='YS'
        )
    
        # 2. Create meaningful future features (not just repeating last values)
        # Here are three options - choose the most appropriate for your case:
    
        # Option 1: Simple trend projection
        def project_features(last_features, n_periods):
            """Project features forward with simple trends"""
            features = []
            for i in range(1, n_periods+1):
                new_features = last_features.copy()
                # Example: increment time-based features
                if 'Year' in X_train.columns:
                    new_features[X_train.columns.get_loc('Year')] += i
                # Add other feature projections as needed
                features.append(new_features)
            return np.array(features)
    
        # Option 2: External forecasts if available
        # (Would need to implement based on your data sources)
    
        # Option 3: Use last values with some noise
        # last_features = X_train.iloc[-1].values
        # future_features = np.array([last_features + np.random.normal(0, 0.1, size=last_features.shape) 
        #                            for _ in range(n_years)])
    
        # Using Option 1 for this example
        last_features = X_train.iloc[-1].values
        future_features = project_features(last_features, n_years)
        future_features_scaled = feature_scaler.transform(future_features)
    
        # 3. Generate predictions from each model
        ensemble_preds = []
        for model_name, model_info in ensemble_models.items():
            try:
                if model_name in ['ARIMA', 'SARIMAX']:
                    pred = model_info['model'].forecast(
                        steps=n_years, 
                        exog=future_features_scaled
                    )
                elif model_name in ['LSTM', 'GRU']:
                    X_future = future_features_scaled.reshape(
                        n_years, 1, future_features_scaled.shape[1]
                    )
                    pred = model_info['model'].predict(X_future).flatten()
                else:
                    pred = model_info['model'].predict(future_features_scaled)
            
                ensemble_preds.append(pred * ensemble_weights[model_name])
            except Exception as e:
                print(f"Error forecasting with {model_name}: {str(e)}")
                continue
    
        # 4. Combine predictions
        ensemble_pred_scaled = np.sum(ensemble_preds, axis=0)
        ensemble_pred = target_scaler.inverse_transform(
            ensemble_pred_scaled.reshape(-1, 1)).flatten()
    
        # 5. Create DataFrame
        forecast_df = pd.DataFrame({
            'Date': forecast_dates,
            'Forecast': ensemble_pred
        }).set_index('Date')
    
        # 6. Plot results with proper time alignment
        plt.figure(figsize=(12, 6))
    
        # Plot historical data
        plt.plot(y_train.index, y_train, 'b-', label='Historical')
    
        # Plot test data if available
        if hasattr(cfg, 'test_end') and cfg.test_end:
            test_mask = (y_train.index > cfg.train_end) & (y_train.index <= cfg.test_end)
            plt.plot(y_train[test_mask].index, y_train[test_mask], 'g-', label='Test Period')
    
        # Plot forecast
        plt.plot(forecast_df.index, forecast_df['Forecast'], 'r--o', label=f'{n_years}-Year Forecast')
    
        plt.title(f'{cfg.target_column} Forecast')
        plt.xlabel('Year')
        plt.ylabel(cfg.target_column)
        plt.legend()
        plt.grid(True)
        plt.show()
    
        return forecast_df, ensemble_pred, forecast_dates

