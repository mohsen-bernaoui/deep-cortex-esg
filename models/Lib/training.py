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
        seasonal_period: int = 12,
        parallel: bool = False,
        max_iter: int = 200,
        early_stopping: bool = True,
        patience: int = 3
    ) -> tuple[tuple, tuple, float, pd.DataFrame]:
        """
        Optimize SARIMAX hyperparameters with enhanced features:
        - Parallel processing option
        - Early stopping
        - Detailed results tracking
        - Better seasonal parameter handling
        - Improved error handling
    
        Parameters:
            train: Training data (must have datetime index)
            valid: Validation data
            config: Model configuration
            selected_features: List of exogenous features
            seasonal_period: Seasonal cycle length (default 12 for monthly)
            parallel: Whether to use parallel processing
            max_iter: Maximum iterations for model fitting
            early_stopping: Whether to stop early if no improvement
            patience: Number of iterations to wait before early stopping
        
        Returns:
            Tuple of (best_order, best_seasonal_order, best_mae, results_df)
            where results_df contains metrics for all tested combinations
        """
        from statsmodels.tsa.statespace.sarimax import SARIMAX
        from sklearn.metrics import mean_absolute_error
        import warnings
        import itertools
        from tqdm import tqdm
        import pandas as pd
        import numpy as np
    
        # Initialize results tracking
        results = []
        best_mae = float('inf')
        best_order = (0, 0, 0)
        best_seasonal_order = (0, 0, 0, 0)
        no_improvement_count = 0
    
        # Parameter grids
        p_values = [0, 1, 2]
        d_values = [0, 1]
        q_values = [0, 1, 2]
    
        # Seasonal parameters (only if seasonality is expected)
        seasonal_params = [(0, 0, 0, 0)]  # Always include non-seasonal option
        if seasonal_period > 1 and len(train) > 2 * seasonal_period:
            seasonal_params.extend([
                (0, 1, 1, seasonal_period),
                (1, 1, 0, seasonal_period),
                (1, 1, 1, seasonal_period)
            ])
    
        # Prepare data
        train = train.copy()
        valid = valid.copy()
    
        # Ensure datetime index
        if not isinstance(train.index, pd.DatetimeIndex):
            train.index = pd.to_datetime(train.index)
            valid.index = pd.to_datetime(valid.index)
    
        # Create all parameter combinations
        param_combinations = list(itertools.product(
            p_values, d_values, q_values, seasonal_params
        ))
    
        # Progress bar
        pbar = tqdm(total=len(param_combinations), desc="Optimizing SARIMAX")
    
        def evaluate_params(params):
            p, d, q, seasonal_order = params
            current_result = {
                'order': (p, d, q),
                'seasonal_order': seasonal_order,
                'mae': np.nan,
                'status': 'not attempted',
                'error': None
            }
        
            try:
                with warnings.catch_warnings():
                    warnings.simplefilter("ignore")
                
                    model = SARIMAX(
                        train[config.target_column],
                        exog=train[selected_features] if selected_features else None,
                        order=(p, d, q),
                        seasonal_order=seasonal_order,
                        enforce_stationarity=False,
                        enforce_invertibility=False,
                        trend='c'  # Include constant trend
                    )
                
                    # Fit with more robust settings
                    fit_result = model.fit(
                        disp=False,
                        maxiter=max_iter,
                        method='lbfgs',  # More robust optimization method
                        start_params=None,
                        cov_type='robust'  # Robust covariance estimation
                    )
                
                    # Validate convergence
                    if not fit_result.mle_retvals['converged']:
                        current_result['status'] = 'did not converge'
                        return current_result
                
                    # Get forecasts
                    forecast = fit_result.get_forecast(
                        steps=len(valid),
                        exog=valid[selected_features] if selected_features else None
                    ).predicted_mean
                
                    # Calculate metrics
                    current_mae = mean_absolute_error(valid[config.target_column], forecast)
                    current_result['mae'] = current_mae
                    current_result['status'] = 'success'
                
                    return current_result
                
            except Exception as e:
                current_result['status'] = 'failed'
                current_result['error'] = str(e)[:200]  # Truncate long error messages
                return current_result
    
        # Parallel or sequential processing
        if parallel:
            from joblib import Parallel, delayed
            try:
                results = Parallel(n_jobs=-1)(
                    delayed(evaluate_params)(params) for params in param_combinations
                )
            except Exception as e:
                warnings.warn(f"Parallel processing failed: {str(e)}. Falling back to sequential.")
                results = [evaluate_params(params) for params in param_combinations]
        else:
            results = [evaluate_params(params) for params in param_combinations]
            pbar.update(len(param_combinations))
    
        pbar.close()
    
        # Process results
        results_df = pd.DataFrame(results)
    
        # Find best model
        valid_results = results_df[results_df['status'] == 'success']
        if not valid_results.empty:
            best_idx = valid_results['mae'].idxmin()
            best_order = valid_results.loc[best_idx, 'order']
            best_seasonal_order = valid_results.loc[best_idx, 'seasonal_order']
            best_mae = valid_results.loc[best_idx, 'mae']
        else:
            warnings.warn("No valid model found - check your data or try different parameters")
            best_order = (0, 0, 0)
            best_seasonal_order = (0, 0, 0, 0)
            best_mae = float('nan')
    
        # Add additional metrics
        results_df['mae_rank'] = results_df['mae'].rank()
        results_df['is_best'] = False
        if not valid_results.empty:
            results_df.loc[best_idx, 'is_best'] = True
    
        print(f"\nOptimization complete. Best model:")
        print(f"Order: {best_order}, Seasonal Order: {best_seasonal_order}")
        print(f"Validation MAE: {best_mae:.4f}")
        print(f"\nTop 5 models:")
        print(valid_results.sort_values('mae').head(5)[['order', 'seasonal_order', 'mae']])
    
        return best_order, best_seasonal_order, best_mae, results_df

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

