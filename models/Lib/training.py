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
        self,
        train: pd.DataFrame,
        valid: pd.DataFrame,
        config: ModelConfig,
        selected_features: list,
        seasonal_period: int = 12  # Add seasonal period parameter
    ) -> tuple[tuple, tuple, float]:
        """
        Optimize SARIMAX hyperparameters with better error handling and seasonal options
    
        Parameters:
            train: Training data (must have datetime index)
            valid: Validation data
            config: Model configuration
            selected_features: List of exogenous features
            seasonal_period: Seasonal cycle length (default 12 for monthly)
        
        Returns:
            Tuple of (best_order, best_seasonal_order, best_mae)
        """
        best_mae = float('inf')
        best_order = (1, 1, 1)  # Reasonable default
        best_seasonal_order = (0, 0, 0, 0)  # No seasonality default
    
        # Parameter grids - expanded with more reasonable ranges
        p_values = [0, 1, 2]
        d_values = [0, 1]
        q_values = [0, 1, 2]
        seasonal_values = [(0, 0, 0, 0)]  # Start with no seasonality

        import warnings
        from statsmodels.tsa.statespace.sarimax import SARIMAX
        from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error
    
        # Only add seasonal parameters if data suggests seasonality
        if len(train) > 2 * seasonal_period:
            seasonal_values.append((0, 1, 1, seasonal_period))
    
        for p in p_values:
            for d in d_values:
                for q in q_values:
                    for seasonal_order in seasonal_values:
                        try:
                            with warnings.catch_warnings():
                                warnings.simplefilter("ignore")
                            
                                model = SARIMAX(
                                    endog=train[config.target_column],
                                    exog=train[selected_features] if selected_features else None,
                                    order=(p, d, q),
                                    seasonal_order=seasonal_order,
                                    enforce_stationarity=False,
                                    enforce_invertibility=False,
                                    initialization='approximate_diffuse'
                                )
                            
                                results = model.fit(disp=False, maxiter=200)
                            
                                # Get forecasts
                                forecast = results.get_forecast(
                                    steps=len(valid),
                                    exog=valid[selected_features] if selected_features else None
                                ).predicted_mean
                            
                                current_mae = mean_absolute_error(
                                    valid[config.target_column],
                                    forecast
                                )
                            
                                if current_mae < best_mae:
                                    best_mae = current_mae
                                    best_order = (p, d, q)
                                    best_seasonal_order = seasonal_order
                                
                        except Exception as e:
                            continue
    
        if best_mae == float('inf'):
            warnings.warn("No valid model found - check your data or try different parameters")
    
        return best_order, best_seasonal_order, best_mae

    def train_final_model(
        self,
        train: pd.DataFrame,
        valid: pd.DataFrame,
        config: ModelConfig,
        selected_features: list,
        best_order: tuple
    ) -> tuple:
        """Train final SARIMAX model"""
        from statsmodels.tsa.statespace.sarimax import SARIMAX
        from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error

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

