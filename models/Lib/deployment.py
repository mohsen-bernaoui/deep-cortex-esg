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

    def save_ensemble_model(self,target, models_for_ensemble, ensemble_weights, 
                             feature_scaler, target_scaler, 
                             y_train, y_test, final_results,config:ModelConfig):
        """
        Save the ensemble model, scalers, training/testing data, and metadata to files.

        Parameters:
        - target (str): Original target name.
        - models_for_ensemble (dict): Dictionary of trained models.
        - ensemble_weights (dict): Weights used for the ensemble.
        - feature_scaler (scaler object): Scaler used on features.
        - target_scaler (scaler object): Scaler used on target.
        - y_train (pd.Series or pd.DataFrame): Training target data.
        - y_test (pd.Series or pd.DataFrame): Testing target data.
        - final_results (dict): Final results containing 'unscaled_predictions'.
        """
    
        # Clean target name for filename
        target_name = config.model_name
        model_filename = f"{target_name}.joblib"
        config_filename = f"{target_name}_config.json"

        # Prepare model components to save
        model_components = {
            'target_name': target_name,
            'models': models_for_ensemble,
            'weights': ensemble_weights,
            'feature_scaler': feature_scaler,
            'target_scaler': target_scaler,
            'train_data': {
                'dates': y_train.index.astype(str).tolist(),
                'values': y_train.values.tolist()
            },
            'test_data': {
                'dates': y_test.index.astype(str).tolist(),
                'actual': y_test.values.tolist(),
                'predicted': final_results['unscaled_predictions'].tolist()
            }
        }

        # Save model components
        joblib.dump(model_components, model_filename)

        # Save lightweight config
        with open(config_filename, 'w') as f:
            json.dump({
                'target_name': target_name,
                'original_target': target,
                'created_at': datetime.now().isoformat(),
                'model_types': list(models_for_ensemble.keys())
            }, f)

        print(f"Model saved to {model_filename}")
        print(f"Config saved to {config_filename}")

