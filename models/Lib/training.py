"""
Auto-generated from Util\4_model_training.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class TrainingTools:
    """Tools for training"""

    def optimize_sarimax(
        train: pd.DataFrame,
        config: ModelConfig,
        selected_features: list
    ) -> tuple[tuple, float]:
        """Optimize SARIMAX hyperparameters"""
        best_mae = float('inf')
        best_order = None

        for p in range(0, 3):
            for d in range(0, 2):
                for q in range(0, 3):
                    try:
                        model = SARIMAX(
                            train[config.target_column],
                            exog=train[selected_features],
                            order=(p,d,q),
                            seasonal_order=(0,0,0,0)
                        )
                        results = model.fit(disp=False, maxiter=200)

                        forecast = results.get_forecast(
                            steps=len(valid),
                            exog=valid[selected_features]
                        ).predicted_mean

                        current_mae = mean_absolute_error(
                            valid[config.target_column], 
                            forecast
                        )
                        if current_mae < best_mae:
                            best_mae = current_mae
                            best_order = (p,d,q)
                    except:
                        continue
                    
        return best_order, best_mae

    def train_final_model(
        train: pd.DataFrame,
        valid: pd.DataFrame,
        config: ModelConfig,
        selected_features: list,
        best_order: tuple
    ) -> tuple:
        """Train final SARIMAX model"""
        final_model = SARIMAX(
            train[config.target_column],
            exog=train[selected_features],
            order=best_order,
            seasonal_order=(0,0,0,0)
        )
        results = final_model.fit(disp=False)
    
        forecast_obj = results.get_forecast(
            steps=len(valid),
            exog=valid[selected_features]
        )
        forecast = forecast_obj.predicted_mean
        conf_int = forecast_obj.conf_int()
    
        metrics = {
            'MAE': mean_absolute_error(valid[config.target_column], forecast),
            'MAPE': mean_absolute_percentage_error(
                valid[config.target_column], 
                forecast
            ) * 100,
            'RMSE': np.sqrt(np.mean((
                valid[config.target_column] - forecast
            )**2))
        }
    
        return results, forecast, conf_int, metrics

