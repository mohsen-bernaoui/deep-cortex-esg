"""
Auto-generated from Util\7_model_tuning.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class TuningTools:
    """Tools for tuning"""

    def sarimax_grid_search(self, train, exog_cols, target_col='Biodiversity_Impact_Index',
                                p_range=(0, 3), d_range=(0, 2), q_range=(0, 3),
                                seasonal_period=4, seasonal_p_range=(0, 2),
                                seasonal_d_range=(0, 1), seasonal_q_range=(0, 2)):
            """Perform grid search for SARIMAX parameters with visualization."""
            import itertools
            import warnings
            from statsmodels.tsa.statespace.sarimax import SARIMAX

            best_aic = np.inf
            best_order = None
            best_seasonal_order = None
            results = []

            # Generate parameter combinations for (p, d, q)
            pdq = itertools.product(range(p_range[0], p_range[1]+1),
                                    range(d_range[0], d_range[1]+1),
                                    range(q_range[0], q_range[1]+1))
            # Generate seasonal parameter combinations
            seasonal_pdq = itertools.product(range(seasonal_p_range[0], seasonal_p_range[1]+1),
                                             range(seasonal_d_range[0], seasonal_d_range[1]+1),
                                             range(seasonal_q_range[0], seasonal_q_range[1]+1),
                                             [seasonal_period])

            for order in pdq:
                for seasonal_order in seasonal_pdq:
                    try:
                        with warnings.catch_warnings():
                            warnings.filterwarnings("ignore")
                            mod = SARIMAX(train[target_col],
                                          exog=train[exog_cols],
                                          order=order,
                                          seasonal_order=seasonal_order,
                                          enforce_stationarity=False,
                                          enforce_invertibility=False)
                            res = mod.fit(disp=0)
                            # Store results
                            results.append({
                                'order': order,
                                'seasonal_order': seasonal_order,
                                'aic': res.aic,
                                'bic': res.bic
                            })
                            # Update best model if lower AIC found
                            if res.aic < best_aic:
                                best_aic = res.aic
                                best_order = order
                                best_seasonal_order = seasonal_order
                    except Exception as e:
                        # Skip invalid configurations
                        continue

            # Visualization of grid search performance
            self._plot_grid_search_results(results)
            return best_order, best_seasonal_order, results

    def _plot_grid_search_results(self, results):
            """Visualize grid search performance"""
            import seaborn as sns
            df = pd.DataFrame(results)
            df['param_combo'] = df.apply(lambda x: f"{x['order']}|{x['seasonal_order']}", axis=1)

            plt.figure(figsize=(15, 6))
            sns.lineplot(data=df, x='param_combo', y='aic')
            plt.title('AIC Across Parameter Combinations')
            plt.xticks(rotation=90)
            plt.tight_layout()
            plt.show()

            # Create a pivot table and plot a heatmap for AIC values
            pivot_df = pd.pivot_table(df, values='aic', columns='order', index='seasonal_order')
            plt.figure(figsize=(10, 6))
            sns.heatmap(pivot_df, annot=True, fmt=".1f")
            plt.title('AIC Heatmap')
            plt.show()

    def _plot_bayesian_convergence(self, optimizer):
            """Plot Bayesian optimization convergence."""
            plt.figure(figsize=(10, 6))
            plt.plot([res['target'] for res in optimizer.res],
                     marker='o', linestyle='--')
            plt.title('Bayesian Optimization Convergence')
            plt.xlabel('Iteration')
            plt.ylabel('Negative AIC')
            plt.show()

    def optimize_models(self, models, train_data, target_col, time_col, param_spaces, n_trials=10):
       # Reduced trials
        """Optimize models with data-length-aware parameter spaces"""
        from darts import TimeSeries
        import optuna
        from optuna.samplers import TPESampler
    
        tuned_models = {}
        series = TimeSeries.from_dataframe(train_data, time_col=time_col, value_cols=target_col)
        series_length = len(series)
    
        for name, model in models.items():
            try:
                if name not in param_spaces or series_length < 10:
                    continue
                
                # Adjust parameter spaces based on data length
                adjusted_params = {}
                for param, values in param_spaces[name].items():
                    if param == 'input_chunk_length':
                        adjusted_params[param] = [min(v, series_length//2) for v in values if v <= series_length//2]
                    elif param == 'n_epochs':
                        adjusted_params[param] = [min(v, 50) for v in values]  # Cap at 50 epochs
                    else:
                        adjusted_params[param] = values
            
                if not adjusted_params:
                    continue
                
                study = optuna.create_study(direction='minimize', sampler=TPESampler(seed=42))
            
                def objective(trial):
                    params = {}
                    for param, values in adjusted_params.items():
                        params[param] = trial.suggest_categorical(param, values)
                
                    try:
                        temp_model = type(model)(**params)
                        temp_model.fit(series)
                        pred = temp_model.predict(n=1)
                        return np.mean((pred.values() - series[-1:].values())**2)
                    except:
                        return float('inf')
            
                study.optimize(objective, n_trials=min(n_trials, 5))  # Max 5 trials
                best_model = type(model)(**study.best_params)
                best_model.fit(series)
                tuned_models[name] = best_model
            
            except Exception as e:
                print(f"Error optimizing {name}: {str(e)}")
    
        return tuned_models

    from typing import Optional, Dict, Any,List
    from darts import TimeSeries

    def enhanced_cross_validate(self,model, series: TimeSeries, 
                              covariates: Optional[TimeSeries] = None, 
                              n_splits: int = 5, 
                              min_train_size: float = 0.5) -> Dict:
        """
        Enhanced time series cross-validation with walk-forward validation
    
        Args:
            model: Model to evaluate
            series: Full time series data
            covariates: Optional covariates
            n_splits: Number of CV splits
            min_train_size: Minimum training set size as fraction of total
        
        Returns:
            Dictionary with comprehensive validation metrics
        """
        from darts.metrics import mape, rmse, mae, mase, smape
        import warnings
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            # Initialize metrics storage
            metrics = {
                'mape': [], 'smape': [], 'rmse': [], 'mae': [], 'mase': [], 'r2': []
            }
        
            # Create time-based splits
            total_length = len(series)
            min_train_points = max(5, int(total_length * min_train_size))
            step_size = max(1, (total_length - min_train_points) // n_splits)
        
            for i in range(n_splits):
                # Calculate split points
                train_size = min_train_points + i * step_size
                test_size = min(total_length - train_size, step_size)
            
                if test_size < 1:
                    continue
                
                # Split data
                train = series[:train_size]
                test = series[train_size:train_size+test_size]
            
                # Split covariates if provided
                if covariates is not None:
                    train_cov = covariates[:train_size]
                    test_cov = covariates[train_size:train_size+test_size]
                else:
                    train_cov = test_cov = None
            
                # Fit and predict with error handling
                try:
                    with warnings.catch_warnings():
                        warnings.simplefilter("ignore")
                    
                        if hasattr(model, 'supports_past_covariates') and model.supports_past_covariates:
                            model.fit(train, past_covariates=train_cov)
                            pred = model.predict(len(test), past_covariates=test_cov)
                        elif hasattr(model, 'supports_future_covariates') and model.supports_future_covariates:
                            model.fit(train, future_covariates=train_cov)
                            pred = model.predict(len(test), future_covariates=test_cov)
                        else:
                            model.fit(train)
                            pred = model.predict(len(test))
                
                    # Calculate comprehensive metrics
                    metrics['mape'].append(mape(test, pred))
                    metrics['smape'].append(smape(test, pred))
                    metrics['rmse'].append(rmse(test, pred))
                    metrics['mae'].append(mae(test, pred))
                    metrics['mase'].append(mase(test, pred, train))
                
                    # Calculate R²
                    y_true = test.univariate_values()
                    y_pred = pred.univariate_values()
                    ss_res = np.sum((y_true - y_pred)**2)
                    ss_tot = np.sum((y_true - np.mean(y_true))**2)
                    metrics['r2'].append(1 - (ss_res / ss_tot))
                
                except Exception as e:
                    logger.warning(f"Error in fold {i+1}: {str(e)}")
                    continue
        
            # Calculate summary statistics
            results = {
                'mean_mape': np.nanmean(metrics['mape']),
                'std_mape': np.nanstd(metrics['mape']),
                'mean_smape': np.nanmean(metrics['smape']),
                'std_smape': np.nanstd(metrics['smape']),
                'mean_rmse': np.nanmean(metrics['rmse']),
                'std_rmse': np.nanstd(metrics['rmse']),
                'mean_mae': np.nanmean(metrics['mae']),
                'std_mae': np.nanstd(metrics['mae']),
                'mean_mase': np.nanmean(metrics['mase']),
                'std_mase': np.nanstd(metrics['mase']),
                'mean_r2': np.nanmean(metrics['r2']),
                'std_r2': np.nanstd(metrics['r2']),
                'n_successful_folds': len([x for x in metrics['mape'] if not np.isnan(x)])
            }
        
            return results
    
        except Exception as e:
            logger.error(f"Error in cross validation: {str(e)}")
            return None

    def get_tunable_models(self, covariates: Optional[TimeSeries] = None, 
                          enable_deep_learning: bool = False) -> List[Dict]:
        """Returns model configurations with seasonal components removed"""
        from darts.models import (
            NBEATSModel, TCNModel, RNNModel, TransformerModel, TFTModel,
            AutoARIMA, Prophet, RandomForest, LightGBMModel,
            ExponentialSmoothing, ARIMA, LinearRegressionModel,
            NaiveDrift, RegressionModel, KalmanForecaster,XGBModel
        )
        from darts.utils.utils import ModelMode
        from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
        from sklearn.linear_model import Ridge 
    
        base_config = [
            # Non-seasonal ARIMA variants
            {
                'model': AutoARIMA,
                'params': [
                    {'start_p': [1, 2], 'd': [0, 1], 'start_q': [1, 2],
                     'max_p': [3, 5], 'max_q': [3, 5], 'seasonal': [False],
                     'stepwise': [True, False]}
                ],
                'metadata': {'handles_covariates': False}
            },
            {
                'model': ARIMA,
                'params': [
                    {'p': [1, 2, 3], 'd': [0, 1], 'q': [1, 2, 3],
                     'trend': [None, 'c', 't', 'ct']}
                ],
                'metadata': {'handles_covariates': False}
            },

            # # Non-seasonal Exponential Smoothing
            # {
            #     'model': ExponentialSmoothing,
            #     'params': [
            #         {'trend': [ModelMode.ADDITIVE, ModelMode.MULTIPLICATIVE],
            #          'seasonal': [None],  # Explicitly remove seasonality
            #          'damped': [True, False]}
            #     ],
            #     'metadata': {'handles_covariates': False}
            # },

            # # Prophet without seasonality
            # {
            #     'model': Prophet,
            #     'params': [
            #         {'yearly_seasonality': [False],
            #          'weekly_seasonality': [False],
            #          'daily_seasonality': [False],
            #          'changepoint_prior_scale': [0.01, 0.1, 0.5]}
            #     ],
            #     'metadata': {'handles_covariates': False}
            # },

            # Simple models
            {
                'model': NaiveDrift,
                'params': [{}],
                'metadata': {'handles_covariates': False}
            },
            {
                'model': KalmanForecaster,
                'params': [
                    {'dim_x': [1, 2],
                     'dim_z': [1],
                     'initial_state_mean': [None, 0]}
                ],
                'metadata': {'handles_covariates': False}
            },

            # Regression-based models
            {
                'model': RegressionModel,
                'params': [
                    {'lags': [1, 2],  # Reduced lag range for yearly data
                     'model': [
                        Ridge(random_state=42),
                        RandomForestRegressor(n_estimators=100, random_state=42),
                        GradientBoostingRegressor(random_state=42)
                    ]}
                ],
                'metadata': {'handles_covariates': True}
            },
            {
                'model': LightGBMModel,
                'params': [
                    {'lags': [1, 2],  # Reduced lag range
                     'lgbm_kwargs': [{
                        'n_estimators': 100,
                        'learning_rate': 0.1,
                        'num_leaves': 31
                    }]}
                ],
                'metadata': {'handles_covariates': True}
            },{
                'model': XGBModel,
                'params': [
                    {'lags': [1, 2],  # Reduced lag range
                     'xgb_kwargs': [{
                        'n_estimators': 100,
                        'learning_rate': 0.1,
                        'max_depth': 6
                    }]}
                ],
                'metadata': {'handles_covariates': True}
            },{
                'model': LinearRegressionModel,
                'params': [
                    {'lags': [1, 2],  # Reduced lag range
                     'model_kwargs': [{}]}
                ],
                'metadata': {'handles_covariates': True}
            }
        ]
    
        if enable_deep_learning:
            base_config.extend([
                # NBEATSModel (generic architecture only)
                {
                    'model': NBEATSModel,
                    'params': [
                        {'input_chunk_length': [3, 5],  # Shorter chunks for yearly data
                         'output_chunk_length': [1],
                         'generic_architecture': [True],  # Disable seasonal architecture
                         'num_stacks': [2, 3],
                         'num_layers': [2, 4],
                         'n_epochs': [50, 100]}
                    ],
                    'metadata': {'handles_covariates': False}
                },
            
                # TFTModel
                {
                    'model': TFTModel,
                    'params': [
                        {'input_chunk_length': [3, 5],
                         'output_chunk_length': [1],
                         'hidden_size': [16, 32],
                         'n_epochs': [50, 100]}
                    ],
                    'metadata': {'handles_covariates': True}
                }
            ])

        return base_config

    def tune_model(self,model_class, train_series, val_series, param_grids, covariates=None):
        best_score = float('inf')
        best_model = None
        best_params = None
        from sklearn.model_selection import ParameterGrid
        from darts.metrics import smape
        for params in ParameterGrid(param_grids):
            try:
                # Special handling for LightGBM
                if model_class.__name__ == 'LightGBMModel':
                    model = model_class(
                        lags=params.get('lags'),
                        lags_past_covariates=params.get('lags_past_covariates'),
                        **params.get('lgbm_kwargs', {})
                    )
                else:
                    model = model_class(**{k:v for k,v in params.items() 
                                         if k != 'lgbm_kwargs'})
            
                # Fit without covariates for models that don't support them
                if (hasattr(model, 'supports_past_covariates') and model.supports_past_covariates):
                    model.fit(train_series, past_covariates=covariates)
                    pred = model.predict(len(val_series), past_covariates=covariates)
                else:
                    model.fit(train_series)
                    pred = model.predict(len(val_series))
            
                current_score = smape(val_series, pred)
            
                if current_score < best_score:
                    best_score = current_score
                    best_model = model
                    best_params = params
                
            except Exception as e:
                continue
            
        return best_model, best_score, best_params

    def tune_all_models(self, train_series: TimeSeries, val_series: TimeSeries, 
                       covariates: Optional[TimeSeries] = None,
                       enable_deep_learning: bool = False,
                       cfg: ModelConfig = 3) -> List[tuple]:
        """
        Enhanced model tuning with cross-validation that returns top performing models
    
        Args:
            train_series: Training time series
            val_series: Validation time series
            covariates: Optional covariates
            enable_deep_learning: Whether to include DL models
            cfg: Model configuration object with n_top_models and cv_folds
        
        Returns:
            List of tuples with (model, score, params) for top models
        """
        models_config = self.get_tunable_models(covariates, enable_deep_learning)
        model_results = []
    
        for config in models_config:
            model_class = config['model']
            param_grids = config['params']
        
            best_model, best_score, best_params = self.tune_model(
                model_class,
                train_series,
                val_series,
                param_grids,
                covariates,
            )
        
            if best_model:
                model_results.append((best_model, best_score, best_params))
    
        # Sort by score and return top models
        model_results.sort(key=lambda x: x[1])
        return model_results[:cfg.n_top_models]

    def select_top_models(self, model_results, cfg:ModelConfig=3):
        """
        Enhanced model selection considering:
        - Performance metrics
        - Model diversity
        - Computational efficiency
        """
        # First sort by primary metric (SMAPE)
        model_results.sort(key=lambda x: x[1])
    
        # Select top performers while ensuring diversity
        selected_models = []
        model_families = set()
    
        for model, score, params in model_results:
            model_family = model.__class__.__name__
        
            # Skip if we already have a model from this family
            if model_family in model_families:
                continue
            
            selected_models.append((model, score, params))
            model_families.add(model_family)
        
            if len(selected_models) >= cfg.n_top_models:
                break
    
        return selected_models

    def create_proper_ensemble(self, top_models, train_series, val_series, 
                             train_covariates=None, val_covariates=None, scaler=None):
        """
        Creates and evaluates an ensemble model with proper handling of covariates and unscaling
    
        Args:
            top_models: List of top performing models (model, score, params)
            train_series: Scaled training time series
            val_series: Scaled validation time series
            train_covariates: Optional scaled training covariates
            val_covariates: Optional scaled validation covariates
            scaler: Scaler object for inverse transformation
        
        Returns:
            Tuple of (ensemble model, metrics dictionary)
        """
        from darts.models import NaiveEnsembleModel
        from darts.metrics import smape, mape, rmse, mae
        import logging
        import matplotlib.pyplot as plt
        import matplotlib.patches as patches
        from matplotlib import dates as mdates
        import pandas as pd
        from sklearn.base import clone
        from darts.models import RegressionModel
    
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
    
        try:
            # 1. Prepare fresh UNFITTED model instances
            ensemble_models = []
            for model, _, params in top_models:
                try:
                    if isinstance(model, RegressionModel):
                        new_model = RegressionModel(
                            lags=params.get('lags'),
                            model=clone(params['model']),
                            lags_past_covariates=params.get('lags_past_covariates')
                        )
                    else:
                        new_model = model.__class__(**params)
                    ensemble_models.append(new_model)
                except Exception as e:
                    logger.warning(f"Couldn't prepare {model.__class__.__name__}: {str(e)}")
                    continue

            if len(ensemble_models) < 2:
                logger.error("Need at least 2 models for ensemble")
                return None, None

            # 2. Create ensemble
            ensemble = NaiveEnsembleModel(
                forecasting_models=ensemble_models,
                train_forecasting_models=True,
                show_warnings=False
            )

            # 3. Fit ensemble
            logger.info("Fitting ensemble...")
            try:
                if train_covariates is not None and any(m.supports_past_covariates for m in ensemble_models):
                    ensemble.fit(train_series, past_covariates=train_covariates)
                else:
                    ensemble.fit(train_series)
            except Exception as e:
                logger.error(f"Error fitting ensemble: {str(e)}")
                return None, None

            # 4. Make predictions
            logger.info("Making predictions...")
            try:
                if val_covariates is not None and any(m.supports_past_covariates for m in ensemble_models):
                    pred = ensemble.predict(len(val_series), past_covariates=val_covariates)
                else:
                    pred = ensemble.predict(len(val_series))
            except Exception as e:
                logger.error(f"Error making predictions: {str(e)}")
                return None, None

            # 5. Unscale predictions and series if scaler is provided
            if scaler is not None:
                try:
                    pred = scaler.inverse_transform(pred)
                    unscaled_train = scaler.inverse_transform(train_series)
                    unscaled_val = scaler.inverse_transform(val_series)
                except Exception as e:
                    logger.error(f"Error during unscaling: {str(e)}")
                    return None, None
            else:
                unscaled_train = train_series
                unscaled_val = val_series

            # 6. Evaluate the predictions
            try:
                metrics = {
                    'smape': smape(unscaled_val, pred),
                    'mape': mape(unscaled_val, pred),
                    'rmse': rmse(unscaled_val, pred),
                    'mae': mae(unscaled_val, pred)
                }
            except Exception as e:
                logger.error(f"Error calculating metrics: {str(e)}")
                return None, None

            # 7. Enhanced Plotting with unscaled data
            try:
                # Main plot with all series
                plt.figure(figsize=(16, 8))
                ax = plt.gca()
            
                unscaled_train.plot(label='Training', color='tab:blue', linewidth=1.5)
                unscaled_val.plot(label='Validation', color='tab:orange', linewidth=1.5)
                pred.plot(label=f'Ensemble Forecast (SMAPE: {metrics["smape"]:.2f}%)', 
                         color='tab:green', linewidth=2, linestyle='--')
            
                # Add COVID highlighting if applicable
                if hasattr(unscaled_train, 'time_index') and len(unscaled_train.time_index) > 0:
                    try:
                        covid_start = pd.Timestamp('2020-03-01')
                        covid_end = pd.Timestamp('2021-12-31')
                    
                        series_start = unscaled_train.time_index[0]
                        series_end = unscaled_val.time_index[-1]
                    
                        if series_start <= covid_end and series_end >= covid_start:
                            ax.axvspan(max(covid_start, series_start), 
                                     min(covid_end, series_end), 
                                     color='red', alpha=0.1, label='COVID Period')
                            ax.axvline(covid_start, color='red', linestyle=':', alpha=0.7, linewidth=1)
                            ax.axvline(covid_end, color='red', linestyle=':', alpha=0.7, linewidth=1)
                            ax.text(covid_start + pd.Timedelta(days=30), 
                                   ax.get_ylim()[1] * 0.95, 
                                   'COVID Period', 
                                   color='red', 
                                   fontsize=10,
                                   bbox=dict(facecolor='white', alpha=0.8, edgecolor='none'))
                    except Exception as e:
                        logger.warning(f"Couldn't add COVID highlighting: {str(e)}")

                plt.title(f"Ensemble Forecast (Unscaled)\nSMAPE: {metrics['smape']:.2f}% | RMSE: {metrics['rmse']:.2f}", fontsize=12)
                plt.legend(bbox_to_anchor=(1.05, 1), loc='upper left')
                plt.grid(True, which='both', linestyle='--', linewidth=0.5, alpha=0.7)
                ax.xaxis.set_major_locator(mdates.YearLocator())
                ax.xaxis.set_major_formatter(mdates.DateFormatter('%Y'))
                plt.tight_layout()
                plt.show()

                # Zoomed-in view of validation period
                plt.figure(figsize=(12, 4))
                unscaled_val.plot(label='Validation')
                pred.plot(label='Ensemble Forecast')
                plt.title(f"Forecast vs Actual (Validation Period)\nSMAPE: {metrics['smape']:.2f}%")
                plt.legend()
                plt.grid(True)
                plt.show()
            
            except Exception as e:
                logger.warning(f"Couldn't generate plot: {str(e)}")

            return ensemble, metrics

        except Exception as e:
            logger.error(f"Error in ensemble creation: {str(e)}")
            return None, None

    def create_optimized_ensemble(self, top_models, train_series, val_series, 
                                train_covariates=None, val_covariates=None, scaler=None):
        """
        Creates an optimized ensemble with weighted predictions based on validation performance.
        Handles scaled inputs and returns unscaled outputs if scaler is provided.
    
        Args:
            top_models: List of (model, score, params) - models trained on scaled data
            train_series: Scaled training time series
            val_series: Scaled validation time series
            train_covariates: Optional scaled training covariates
            val_covariates: Optional scaled validation covariates
            scaler: Scaler object for inverse transformation (required for unscaling)
        
        Returns:
            tuple: (ensemble_info dict, metrics dict) with unscaled values if scaler provided
        """
        from darts import TimeSeries
        import numpy as np
        import matplotlib.pyplot as plt
        from matplotlib import dates as mdates
        import pandas as pd
        import logging
        from darts.metrics import smape, mape, rmse, mae
    
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
    
        try:
            # Get predictions from all scaled models
            all_predictions = []
            all_models = []
            model_weights = []
            model_names = []
        
            for model, score, _ in top_models:
                try:
                    if hasattr(model, 'supports_past_covariates') and model.supports_past_covariates:
                        pred = model.predict(len(val_series), past_covariates=val_covariates)
                    else:
                        pred = model.predict(len(val_series))
                    
                    all_predictions.append(pred)
                    all_models.append(model)
                    model_names.append(model.__class__.__name__)
                    model_weights.append(1 / (score + 1e-6))  # Inverse weighting
                except Exception as e:
                    logger.warning(f"Error getting prediction from {model.__class__.__name__}: {str(e)}")
                    continue
        
            if len(all_predictions) < 2:
                logger.error("Need at least 2 models for ensemble")
                return None, None
        
            # Calculate weighted prediction (still scaled at this point)
            model_weights = np.array(model_weights)
            model_weights /= model_weights.sum()
            weighted_pred = all_predictions[0] * model_weights[0]
            for pred, weight in zip(all_predictions[1:], model_weights[1:]):
                weighted_pred += pred * weight

            # Unscale predictions and series if scaler provided
            if scaler is not None:
                try:
                    unscaled_train = scaler.inverse_transform(train_series)
                    unscaled_val = scaler.inverse_transform(val_series)
                    unscaled_pred = scaler.inverse_transform(weighted_pred)
                    unscaled_all_preds = [scaler.inverse_transform(p) for p in all_predictions]
                except Exception as e:
                    logger.error(f"Error during unscaling: {str(e)}")
                    return None, None
            else:
                logger.warning("No scaler provided - returning scaled outputs")
                unscaled_train = train_series
                unscaled_val = val_series
                unscaled_pred = weighted_pred
                unscaled_all_preds = all_predictions

            # Calculate metrics on unscaled data
            metrics = {
                'smape': smape(unscaled_val, unscaled_pred),
                'mape': mape(unscaled_val, unscaled_pred),
                'rmse': rmse(unscaled_val, unscaled_pred),
                'mae': mae(unscaled_val, unscaled_pred)
            }

            # Create ensemble info dictionary
            ensemble_info = {
                'weighted_prediction': unscaled_pred,
                'component_predictions': unscaled_all_preds,
                'component_models': all_models,
                'model_weights': model_weights,
                'model_names': model_names,
                'metrics': metrics,
                'scaler_used': scaler is not None
            }

            # Plotting with unscaled data
            self._plot_ensemble_results(unscaled_train, unscaled_val, unscaled_pred,
                                      unscaled_all_preds, model_names, model_weights, metrics)
        
            return ensemble_info, metrics

        except Exception as e:
            logger.error(f"Error in optimized ensemble creation: {str(e)}")
            return None, None

    def _plot_ensemble_results(self, train_series, val_series, ensemble_pred,
                             component_preds, model_names, model_weights, metrics):
        """Helper function for plotting ensemble results"""
        import matplotlib.pyplot as plt
        from matplotlib import dates as mdates
        import pandas as pd
    
        # Main plot
        plt.figure(figsize=(16, 8))
        ax = plt.gca()
        train_series.plot(label='Training', color='tab:blue', linewidth=1.5)
        val_series.plot(label='Validation', color='tab:orange', linewidth=1.5)
        ensemble_pred.plot(label=f'Ensemble Forecast (SMAPE: {metrics["smape"]:.2f}%)',
                         color='tab:green', linewidth=2, linestyle='--')
    
        for pred, name, weight in zip(component_preds, model_names, model_weights):
            pred.plot(label=f'{name} (weight: {weight:.2f})', alpha=0.3, linewidth=1)
    
        # COVID period highlighting
        if hasattr(train_series, 'time_index') and len(train_series.time_index) > 0:
            try:
                covid_start = pd.Timestamp('2020-03-01')
                covid_end = pd.Timestamp('2021-12-31')
                series_start = train_series.time_index[0]
                series_end = val_series.time_index[-1]
                if series_start <= covid_end and series_end >= covid_start:
                    ax.axvspan(max(covid_start, series_start), 
                             min(covid_end, series_end), 
                             color='red', alpha=0.1, label='COVID Period')
                    ax.axvline(covid_start, color='red', linestyle=':', alpha=0.7, linewidth=1)
                    ax.axvline(covid_end, color='red', linestyle=':', alpha=0.7, linewidth=1)
                    ax.text(covid_start + pd.Timedelta(days=30), 
                           ax.get_ylim()[1] * 0.95, 
                           'COVID Period', 
                           color='red', 
                           fontsize=10,
                           bbox=dict(facecolor='white', alpha=0.8, edgecolor='none'))
            except Exception as e:
                pass

        plt.title(f"Optimized Ensemble Forecast\nSMAPE: {metrics['smape']:.2f}% | RMSE: {metrics['rmse']:.2f}")
        plt.legend(bbox_to_anchor=(1.05, 1), loc='upper left')
        plt.grid(True, which='both', linestyle='--', linewidth=0.5, alpha=0.7)
        ax.xaxis.set_major_locator(mdates.YearLocator())
        ax.xaxis.set_major_formatter(mdates.DateFormatter('%Y'))
        plt.tight_layout()
        plt.show()

        # Zoomed validation plot
        plt.figure(figsize=(12, 4))
        val_series.plot(label='Validation')
        ensemble_pred.plot(label='Ensemble Forecast')
        for pred, name in zip(component_preds, model_names):
            pred.plot(label=name, alpha=0.3)
        plt.title(f"Validation Period Forecast\nSMAPE: {metrics['smape']:.2f}%")
        plt.legend()
        plt.grid(True)
        plt.show()

    def evaluate_ensemble(self,ensemble_model, train_series, val_series, covariates=None):
        """Proper evaluation of ensemble model with cross-validation"""
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        from darts.metrics import smape, mape, rmse, mae
        try:
            # Make predictions
            if covariates is not None and any(m.supports_past_covariates for m in ensemble_model.forecasting_models):
                pred = ensemble_model.predict(len(val_series), past_covariates=covariates)
            else:
                pred = ensemble_model.predict(len(val_series))

            # Calculate metrics
            metrics = {
                'smape': smape(val_series, pred),
                'mape': mape(val_series, pred),
                'rmse': rmse(val_series, pred),
                'mae': mae(val_series, pred)
            }
        
            return metrics
        except Exception as e:
            logger.error(f"Error evaluating ensemble: {str(e)}")
            return None

    def create_ensemble(self, models_dict, weights=None, X_test_scaled=None, y_test_scaled=None, target_scaler=None, evaluator=None):
        """
        Creates an ensemble model from multiple individual models.
    
        Args:
            models_dict: Dictionary of model information including:
                - 'model': The trained model object
                - 'test_pred_unscaled': Unscaled test predictions
                - 'future_pred_unscaled': Unscaled future predictions
                - 'name': Model name
            weights: Dictionary of weights for each model
            X_test_scaled: Scaled test features
            y_test_scaled: Scaled test target
            target_scaler: Target scaler object
            evaluator: Evaluator object
        
        Returns:
            Dictionary containing ensemble results
        """
        if weights is None:
            # Default to equal weights if none provided
            weights = {name: 1/len(models_dict) for name in models_dict.keys()}
        else:
            # Normalize weights to sum to 1
            total_weight = sum(weights.values())
            weights = {name: w/total_weight for name, w in weights.items()}
    
        print("\nCreating ensemble with weights:")
        for name, weight in weights.items():
            print(f"{name}: {weight:.2f}")
    
        # Collect all test predictions (already unscaled)
        all_test_preds = {}
        all_future_preds = {}
    
        for name, model_info in models_dict.items():
            all_test_preds[name] = model_info['test_pred_unscaled']
            all_future_preds[name] = model_info['future_pred_unscaled']
    
        # Create weighted ensemble predictions
        ensemble_test_pred = np.zeros_like(y_test_scaled)
        ensemble_future_pred = np.zeros_like(model_info['future_pred_unscaled'])  # Use any model's future pred as template
    
        for name in all_test_preds.keys():
            ensemble_test_pred += all_test_preds[name] * weights[name]
            ensemble_future_pred += all_future_preds[name] * weights[name]
    
        # Evaluate ensemble
        y_test_unscaled = target_scaler.inverse_transform(y_test_scaled.reshape(-1, 1)).flatten()
    
        # Make sure evaluator is properly passed to evaluate_model
        unscaled_metrics = evaluator.evaluate_model(
            y_test_unscaled, 
            ensemble_test_pred, 
            "Ensemble", 
            target_scaler  # Pass the scaler here
        )
    
        return {
            'unscaled_predictions': ensemble_test_pred,
            'future_predictions': ensemble_future_pred,
            'unscaled_metrics': unscaled_metrics,
            'weights': weights,
            'individual_test_preds': all_test_preds,
            'individual_future_preds': all_future_preds
        }

