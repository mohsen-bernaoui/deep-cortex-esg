"""
Auto-generated from Util\5_model_training.ipynb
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

    def get_model_config(self, config: ModelConfig) -> dict:
        """Return model classes and parameter spaces for tuning."""
        from darts.models import (
            NBEATSModel, TCNModel, RNNModel, TransformerModel, TFTModel,
            AutoARIMA, Prophet, RandomForest, LightGBMModel,
            ExponentialSmoothing, Theta, ARIMA, LinearRegressionModel,
            RegressionEnsembleModel
        )

        model_classes = {
            "NBEATS": NBEATSModel,
            "TCN": TCNModel,
            "LSTM": RNNModel,
            "Transformer": TransformerModel,
            "TFT": TFTModel,
            "AutoARIMA": AutoARIMA,
            "Prophet": Prophet,
            "BlockRNN": RNNModel,
            "RandomForest": RandomForest,
            "LightGBM": LightGBMModel
        }

        param_spaces = {
            "NBEATS": {
                "input_chunk_length": [12, 24, 36],
                "output_chunk_length": [3, 6, 12],
                "n_epochs": [50, 100],
                "batch_size": [32, 64],
                "random_state": [42]
            },
            "TCN": {
                "input_chunk_length": [12, 24, 36],
                "output_chunk_length": [3, 6, 12],
                "kernel_size": [3, 5],
                "num_filters": [3, 5],
                "n_epochs": [50, 100],
                "random_state": [42]
            },
            "LSTM": {
                "input_chunk_length": [12, 24, 36],
                "output_chunk_length": [3, 6, 12],
                "n_rnn_layers": [1, 2],
                "hidden_dim": [20, 50],
                "n_epochs": [50, 100],
                "dropout": [0.1, 0.2],
                "random_state": [42],
                "model": ["LSTM"]
            },
            "Transformer": {
                "input_chunk_length": [12, 24, 36],
                "output_chunk_length": [3, 6, 12],
                "d_model": [16, 32],
                "nhead": [2, 4],
                "n_epochs": [50, 100],
                "random_state": [42]
            },
            "TFT": {
                "input_chunk_length": [12, 24, 36],
                "output_chunk_length": [3, 6, 12],
                "hidden_size": [16, 32],
                "lstm_layers": [1, 2],
                "n_epochs": [50, 100],
                "random_state": [42]
            },
            "BlockRNN": {
                "input_chunk_length": [12, 24, 36],
                "output_chunk_length": [3, 6, 12],
                "n_rnn_layers": [1, 2],
                "hidden_dim": [20, 50],
                "n_epochs": [50, 100],
                "random_state": [42],
                "model": ["LSTM"]
            }
        }

        preconfigured_models = [
            ("NBEATS_24_12", NBEATSModel(
                input_chunk_length=config.dart_input_chunk_length,
                output_chunk_length=config.dart_output_chunk_length,
                n_epochs=config.dart_n_epochs
            )),
            ("Transformer_24_12", TransformerModel(
                input_chunk_length=config.dart_input_chunk_length,
                output_chunk_length=config.dart_output_chunk_length,
                n_epochs=config.dart_n_epochs
            )),
            ("TFT_24_12", TFTModel(
                input_chunk_length=config.dart_input_chunk_length,
                output_chunk_length=config.dart_output_chunk_length,
                n_epochs=config.dart_n_epochs
            )),
            ("BlockRNN_LSTM", RNNModel(
                model='LSTM',
                input_chunk_length=config.dart_input_chunk_length,
                output_chunk_length=config.dart_output_chunk_length,
                n_epochs=config.dart_n_epochs
            ))
        ]

        classic_models = [
            ("ExponentialSmoothing", ExponentialSmoothing()),
            ("Theta", Theta()),
            ("ARIMA", ARIMA()),
            ("AutoARIMA", AutoARIMA()),
            ("Prophet", Prophet()),
            ("LinearRegression", LinearRegressionModel(lags=config.dart_lags)),
            ("RandomForest", RandomForest(lags=config.dart_lags)),
            ("LightGBM", LightGBMModel(lags=config.dart_lags)),
            ("RegressionEnsemble", RegressionEnsembleModel(
                forecasting_models=[
                    ExponentialSmoothing(),
                    Theta(),
                    LinearRegressionModel(lags=config.dart_lags)
                ],
                regression_train_n_points=config.dart_regression_train_n_points,
            ))
        ]

        return {
            'model_classes': model_classes,
            'param_spaces': param_spaces,
            'preconfigured_models': preconfigured_models,
            'classic_models': classic_models
        }

    def initialize_models(self, model_config, cfg: ModelConfig):
        """Initialize models with robust error handling and data checks"""
        from darts.models import TFTModel
        from darts.models import AutoARIMA
        all_models = {}
    
        # Add preconfigured models with validation
        for name, model in model_config['preconfigured_models']:
            try:
                if 'TFT' in name:
                    model = TFTModel(
                        input_chunk_length=min(12, cfg.dart_input_chunk_length),  # Reduced for short series
                        output_chunk_length=1,  # TFT works best with 1
                        n_epochs=min(50, cfg.dart_n_epochs),  # Reduced epochs
                        add_relative_index=True,
                        random_state=42
                    )
                all_models[name] = model
            except Exception as e:
                print(f"Error initializing {name}: {str(e)}")
                continue
    
        # Add classic models with reduced requirements
        for name, model in model_config['classic_models']:
            try:
                if 'ARIMA' in name:
                    model = AutoARIMA(start_p=1, start_q=1, max_p=3, max_q=3, seasonal=False)
                all_models[name] = model
            except Exception as e:
                print(f"Error initializing {name}: {str(e)}")
                continue
    
        return all_models

    def train_models(self, models, train_data, target_col, time_col):
        """Train models with adaptive parameters based on data length"""
        from darts import TimeSeries
        from darts.models import ExponentialSmoothing, AutoARIMA
    
        trained = {}
        series_length = len(train_data)
    
        try:
            series = TimeSeries.from_dataframe(
                train_data, 
                time_col=time_col, 
                value_cols=target_col
            )
        except Exception as e:
            print(f"Data conversion error: {str(e)}")
            return trained
    
        for name, model in models.items():
            try:
                # Adaptive model parameters based on data length
                if hasattr(model, 'input_chunk_length'):
                    model.input_chunk_length = min(
                        model.input_chunk_length, 
                        max(3, series_length // 3)  # At least 3, max 1/3 of series
                    )
            
                # Special handling for short series
                if series_length < 30:
                    if 'ExponentialSmoothing' in name:
                        model = ExponentialSmoothing(seasonal_periods=None)
                    elif 'ARIMA' in name:
                        model = AutoARIMA(start_p=0, start_q=0, max_p=1, max_q=1, seasonal=False)
                    elif 'Prophet' in name:
                        model.daily_seasonality = False
                        model.weekly_seasonality = False
                        model.yearly_seasonality = False
            
                model.fit(series)
                trained[name] = model
                print(f"Successfully trained {name}")
            
            except Exception as e:
                print(f"Error training {name}: {str(e)}")
    
        return trained

    from typing import Optional
    from darts import TimeSeries
    def dart_train_test_split(self,series: TimeSeries, covariates: Optional[TimeSeries] = None, 
                        cfg: ModelConfig=None) -> tuple:
        """Enhanced train-test split with validation"""
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            # Validate split ratio
            if not 0.5 <= cfg.split_ratio <= 0.95:
                raise ValueError("Split ratio should be between 0.5 and 0.95")
            
            # Split main series
            train, val = series.split_before(cfg.split_ratio)
        
            # Split covariates if provided
            if covariates is not None:
                train_cov, val_cov = covariates.split_before(cfg.split_ratio)
            else:
                train_cov, val_cov = None, None
            
            # Validate splits
            if len(train) < 5 or len(val) < 2:
                raise ValueError("Insufficient data points in train or validation sets")
            
            return train, val, train_cov, val_cov
        
        except Exception as e:
            logger.error(f"Error in train-test split: {str(e)}")
            raise

    from darts.metrics import mape
    import matplotlib.pyplot as plt
    def plot_model_comparison(self, train: TimeSeries, val: TimeSeries, 
                                model, initial_pred: TimeSeries, 
                                optimized_pred: TimeSeries, model_name: str):
            """Visualizes the initial and optimized model performance"""
            plt.figure(figsize=(15, 6))
        
            # Plot training and validation series
            train.plot(label='Training')
            val.plot(label='Validation')
        
            # Plot predictions
            initial_pred.plot(label=f'Initial {model_name} Prediction', linestyle='--')
            optimized_pred.plot(label=f'Optimized {model_name} Prediction', linestyle='--')
        
            plt.title(f'{model_name} Performance Comparison\n'
                     f'Initial MAPE: {mape(val, initial_pred):.2f}% | '
                     f'Optimized MAPE: {mape(val, optimized_pred):.2f}%')
            plt.legend()
            plt.grid(True)
            plt.show()

    def build_lstm_model(self,X_train_scaled):
        from tensorflow.keras.models import Sequential
        from tensorflow.keras.layers import LSTM, Dense, Dropout
        from tensorflow.keras.optimizers import Adam
        model = Sequential()
        model.add(LSTM(64, input_shape=(1, X_train_scaled.shape[1]), return_sequences=True))
        model.add(Dropout(0.2))
        model.add(LSTM(32))
        model.add(Dropout(0.2))
        model.add(Dense(1))
        model.compile(optimizer=Adam(learning_rate=0.001), loss='mse')
        return model

    def build_gru_model(self,X_train_scaled):
        from tensorflow.keras.models import Sequential
        from tensorflow.keras.layers import GRU, Dense, Dropout
        from tensorflow.keras.optimizers import Adam
        model = Sequential()
        model.add(GRU(64, input_shape=(1, X_train_scaled.shape[1]), return_sequences=True))
        model.add(Dropout(0.2))
        model.add(GRU(32))
        model.add(Dropout(0.2))
        model.add(Dense(1))
        model.compile(optimizer=Adam(learning_rate=0.001), loss='mse')
        return model

