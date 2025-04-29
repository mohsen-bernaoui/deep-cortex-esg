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
                                        forecasts_df, feature_columns, y_test, final_results, cfg):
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
            cfg: Configuration object
        """
        import os
        import joblib
        import json
        import numpy as np
        from datetime import datetime
        from pathlib import Path
    
        # Prepare save directory
        project_root = Path("C:/Users/PC/Desktop/DeepCortex BETA/ESG Data New")
        save_dir = project_root / "Models" / cfg.path.lstrip("/")
        os.makedirs(save_dir, exist_ok=True)
    
        # Get unscaled last training features if needed
        try:
            if feature_scaler is not None:
                last_train_features_unscaled = feature_scaler.inverse_transform(
                    X_train[-1:].reshape(1, -1) if isinstance(X_train, np.ndarray) else X_train.iloc[-1:].values.reshape(1, -1)
                )
            else:
                last_train_features_unscaled = (
                    X_train[-1:].tolist() if isinstance(X_train, np.ndarray) else X_train.iloc[-1:].values.tolist()
                )
        except Exception as e:
            print(f"Error inverse transforming features: {str(e)}")
            last_train_features_unscaled = None
    
        # Safely prepare model information
        model_info_dict = {}
        for name, model_info in models_for_ensemble.items():
            try:
                model_obj = model_info['model']
                model_type = type(model_obj).__name__
            
                # Handle different model types
                if model_type == 'str':  # For Naive model
                    params = {}
                elif hasattr(model_obj, 'get_params'):
                    params = model_obj.get_params()
                elif hasattr(model_obj, 'params'):  # For statsmodels
                    params = model_obj.params.to_dict() if hasattr(model_obj.params, 'to_dict') else str(model_obj.params)
                else:
                    params = {}
            
                model_info_dict[name] = {
                    'type': model_type,
                    'name': model_info.get('name', name),
                    'parameters': params
                }
            except Exception as e:
                print(f"Error processing model {name}: {str(e)}")
                model_info_dict[name] = {
                    'type': 'Unknown',
                    'name': name,
                    'parameters': {}
                }
    
        # Prepare model components with all unscaled data
        model_components = {
            'metadata': {
                'target_name': cfg.target_column,
                'model_name': cfg.model_name,
                'created_at': datetime.now().isoformat(),
                'version': '1.0',
                'units': 'original_scale'
            },
            'models': model_info_dict,
            'weights': {k: float(v) for k, v in ensemble_weights.items()},  # Ensure JSON serializable
            'scalers': {
                'feature_scaler': feature_scaler,
                'target_scaler': target_scaler
            },
            'training_data': {
                'last_features': last_train_features_unscaled.tolist()[0] if last_train_features_unscaled is not None else None,
                'feature_columns': feature_columns,
                'target': {
                    'dates': y_train.index.astype(str).tolist() if hasattr(y_train, 'index') else list(range(len(y_train))),
                    'values': y_train.tolist() if hasattr(y_train, 'tolist') else list(y_train)
                }
            },
            'test_data': {
                'actual': {
                    'dates': y_test.index.astype(str).tolist() if hasattr(y_test, 'index') else list(range(len(y_test))),
                    'values': y_test.tolist() if hasattr(y_test, 'tolist') else list(y_test)
                },
                'predicted': {
                    'dates': y_test.index.astype(str).tolist() if hasattr(y_test, 'index') else list(range(len(final_results))),
                    'values': final_results.tolist() if hasattr(final_results, 'tolist') else list(final_results)
                }
            },
            'forecasts': {
                'dates': [str(date) for date in forecasts_df.index],
                'values': forecasts_df['Forecast'].tolist(),
                'dataframe': forecasts_df.to_dict('list')
            },
            'configuration': {
                'target_column': cfg.target_column,
                'time_column': cfg.time_column,
                'feature_columns': feature_columns,
                'forecast_period': f"{cfg.years_forecast} years",
                'forecast_steps': cfg.forecast_steps,
                'model_types': list(models_for_ensemble.keys())
            }
        }
    
        # Save model
        model_filename = save_dir / f"{cfg.model_name}.pkl"
        try:
            joblib.dump(model_components, model_filename)
            print(f"Unscaled ensemble model saved to {model_filename}")
        except Exception as e:
            print(f"Error saving model: {str(e)}")
            return None
    
        # Save human-readable report
        report_filename = save_dir / f"{cfg.model_name}_report.json"
        try:
            with open(report_filename, 'w') as f:
                json.dump({
                    'model_name': cfg.model_name,
                    'target_variable': cfg.target_column,
                    'creation_date': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    'model_components': list(models_for_ensemble.keys()),
                    'ensemble_weights': {k: round(float(v), 4) for k, v in ensemble_weights.items()},
                    'forecast_summary': {
                        'period': f"{cfg.years_forecast} years",
                        'steps': cfg.forecast_steps,
                        'values': forecasts_df['Forecast'].tolist(),
                        'dates': [str(date) for date in forecasts_df.index]
                    },
                    'performance_metrics': final_results.get('metrics', {}) if hasattr(final_results, 'get') else {}
                }, f, indent=4)
            print(f"Report saved to {report_filename}")
        except Exception as e:
            print(f"Error saving report: {str(e)}")
            return None
    
        return {
            'model_path': str(model_filename),
            'report_path': str(report_filename),
            'forecast_values': forecasts_df['Forecast'].tolist(),
            'forecast_dates': [str(date) for date in forecasts_df.index]
        }

