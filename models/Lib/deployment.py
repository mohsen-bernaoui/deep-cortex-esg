"""
Auto-generated from Util\9_deployment.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class DeploymentTools:
    """Tools for deployment"""

    def save_ensemble_model_with_forecast(self, target, models_for_ensemble, ensemble_weights, 
                                        feature_scaler, target_scaler, X_train, y_train, 
                                        forecasts_df, feature_columns, y_test, final_results, 
                                        ensemble_results, cfg):
        """
        Save ensemble model with forecast data in original (unscaled) units
    
        Parameters:
            target: Original target series (unscaled)
            models_for_ensemble: Dictionary of model information including:
                - 'model': The trained model object
                - 'test_pred_unscaled': Unscaled test predictions
                - 'future_pred_unscaled': Unscaled future predictions
                - 'name': Model name
            ensemble_weights: Dictionary of model weights
            feature_scaler: Feature scaler object
            target_scaler: Target scaler object
            X_train: Training features (scaled or unscaled)
            y_train: Training target values (unscaled)
            forecasts_df: DataFrame containing future forecasts (unscaled)
            feature_columns: List of feature names
            y_test: Test target values (unscaled)
            final_results: Final ensemble predictions (unscaled)
            ensemble_results: Dictionary containing ensemble metrics and predictions
            cfg: Configuration object
        """
        import os
        import joblib
        import json
        import numpy as np
        import pandas as pd
        from datetime import datetime
        from pathlib import Path
    
        try:
            # Prepare save directory
            project_root = Path("C:/Users/PC/Desktop/DeepCortex BETA/ESG Data New")
            save_dir = project_root / "Models" / cfg.path.lstrip("/")
            os.makedirs(save_dir, exist_ok=True)

            # Convert inputs to proper formats
            y_train = np.array(y_train) if not isinstance(y_train, (pd.Series, np.ndarray)) else y_train
            y_test = np.array(y_test) if not isinstance(y_test, (pd.Series, np.ndarray)) else y_test
            final_results = np.array(final_results) if not isinstance(final_results, (pd.Series, np.ndarray)) else final_results

            # Get unscaled last training features
            last_train_features_unscaled = None
            if feature_scaler is not None:
                try:
                    if isinstance(X_train, np.ndarray):
                        last_train_features_unscaled = feature_scaler.inverse_transform(X_train[-1:].reshape(1, -1))
                    elif hasattr(X_train, 'iloc'):
                        last_train_features_unscaled = feature_scaler.inverse_transform(X_train.iloc[-1:].values.reshape(1, -1))
                except Exception as e:
                    print(f"Warning: Could not inverse transform features - {str(e)}")

            # Safely prepare model information
            model_info_dict = {}
            for name, model_info in models_for_ensemble.items():
                try:
                    model_obj = model_info['model']
                    model_type = type(model_obj).__name__
                    params = {}

                    # Special handling for XGBoost models
                    if model_type in ['XGBRegressor', 'XGBClassifier', 'Booster']:
                        # Convert XGBoost model to JSON format for better compatibility
                        if hasattr(model_obj, 'save_config'):
                            config = model_obj.save_config()
                            params = {'config': json.loads(config)}
                        elif hasattr(model_obj, 'get_xgb_params'):
                            params = model_obj.get_xgb_params()
                    elif model_type != 'str':  # Skip for Naive model
                        if hasattr(model_obj, 'get_params'):
                            params = model_obj.get_params()
                        elif hasattr(model_obj, 'params'):
                            params = getattr(model_obj.params, 'to_dict', lambda: str(model_obj.params))()

                    model_info_dict[name] = {
                        'type': model_type,
                        'name': model_info.get('name', name),
                        'parameters': params,
                        'test_predictions': np.array(model_info.get('test_pred_unscaled', [])).tolist(),
                        'future_predictions': np.array(model_info.get('future_pred_unscaled', [])).tolist()
                    }
                except Exception as e:
                    print(f"Warning: Error processing model {name} - {str(e)}")
                    model_info_dict[name] = {
                        'type': 'Unknown',
                        'name': name,
                        'parameters': {},
                        'test_predictions': [],
                        'future_predictions': []
                    }

            # Get performance metrics ensuring all values are JSON serializable
            performance_metrics = {}
            if 'unscaled_metrics' in ensemble_results:
                for k, v in ensemble_results['unscaled_metrics'].items():
                    if isinstance(v, (np.generic)):
                        performance_metrics[k] = float(v)
                    else:
                        performance_metrics[k] = v

            # Prepare dates handling
            def get_dates(data):
                if hasattr(data, 'index') and hasattr(data.index, 'astype'):
                    return data.index.astype(str).tolist()
                return list(range(len(data)))

            # Prepare model components
            model_components = {
                'metadata': {
                    'target_name': cfg.target_column,
                    'model_name': cfg.model_name,
                    'created_at': datetime.now().isoformat(),
                    'version': '1.0',
                    'performance_metrics': performance_metrics
                },
                'ensemble_details': {
                    'weights': {k: float(v) for k, v in ensemble_weights.items()},
                    'performance_metrics': performance_metrics,
                    'combined_predictions': {
                        'test': np.array(final_results).tolist(),
                        'future': forecasts_df['Forecast'].tolist()
                    }
                },
                'models': model_info_dict,
                'data': {
                    'training': {
                        'features': {
                            'last_values': last_train_features_unscaled[0].tolist() if last_train_features_unscaled is not None else None,
                            'columns': feature_columns
                        },
                        'target': {
                            'dates': get_dates(y_train),
                            'values': np.array(y_train).tolist()
                        }
                    },
                    'testing': {
                        'actual': {
                            'dates': get_dates(y_test),
                            'values': np.array(y_test).tolist()
                        },
                        'predicted': {
                            'dates': get_dates(y_test),
                            'values': np.array(final_results).tolist()
                        }
                    }
                },
                'forecasts': {
                    'dates': forecasts_df.index.astype(str).tolist(),
                    'values': forecasts_df['Forecast'].tolist(),
                    'dataframe': forecasts_df.to_dict('list')
                },
                'configuration': {
                    'target_column': cfg.target_column,
                    'time_column': cfg.time_column,
                    'feature_columns': feature_columns,
                    'forecast_period': f"{cfg.years_forecast} years",
                    'forecast_steps': cfg.forecast_steps
                }
            }

            # Save model - use protocol 4 for better compatibility
            model_filename = save_dir / f"{cfg.model_name}.pkl"
        
            # Special handling for XGBoost models in the ensemble
            try:
                joblib.dump(model_components, model_filename, protocol=4, compress=('zlib', 3))
            except Exception as e:
                print(f"Standard serialization failed, trying alternative approach: {str(e)}")
                # For XGBoost models, we might need to save them separately
                if any(model['type'] in ['XGBRegressor', 'XGBClassifier', 'Booster'] 
                      for model in model_info_dict.values()):
                    # Create a temporary directory for XGBoost models
                    xgb_dir = save_dir / "xgb_models"
                    os.makedirs(xgb_dir, exist_ok=True)
                
                    # Save XGBoost models separately
                    for name, model_info in models_for_ensemble.items():
                        model_obj = model_info['model']
                        if type(model_obj).__name__ in ['XGBRegressor', 'XGBClassifier', 'Booster']:
                            model_obj.save_model(str(xgb_dir / f"{name}.json"))
                
                    # Update model components to reference the saved files
                    for name in model_info_dict:
                        if model_info_dict[name]['type'] in ['XGBRegressor', 'XGBClassifier', 'Booster']:
                            model_info_dict[name]['saved_path'] = f"xgb_models/{name}.json"
                
                    # Save the main components
                    joblib.dump(model_components, model_filename, protocol=4, compress=('zlib', 3))
        
            print(f"Ensemble model saved to {model_filename}")

            # Save report
            report_filename = save_dir / f"{cfg.model_name}_report.json"
            with open(report_filename, 'w') as f:
                json.dump({
                    'model_name': cfg.model_name,
                    'target': cfg.target_column,
                    'created': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    'models': list(models_for_ensemble.keys()),
                    'weights': {k: round(float(v), 4) for k, v in ensemble_weights.items()},
                    'performance': performance_metrics,
                    'forecast': {
                        'period': f"{cfg.years_forecast} years",
                        'steps': cfg.forecast_steps,
                        'values': forecasts_df['Forecast'].tolist(),
                        'dates': forecasts_df.index.astype(str).tolist()
                    }
                }, f, indent=4)
            print(f"Report saved to {report_filename}")

            return {
                'model_path': str(model_filename),
                'report_path': str(report_filename),
                'forecast': forecasts_df.to_dict('list'),
                'performance': performance_metrics
            }

        except Exception as e:
            print(f"Critical error in save_ensemble_model_with_forecast: {str(e)}")
            raise

