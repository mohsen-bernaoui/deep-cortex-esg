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
                           forecast_horizon: int = 5, show_plot: bool = True) -> TimeSeries:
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

