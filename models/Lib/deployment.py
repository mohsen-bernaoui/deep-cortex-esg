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

    def save_ensemble_model(self, target, models_for_ensemble, ensemble_weights, 
                           feature_scaler, target_scaler, 
                           y_train, y_test, final_results, config: ModelConfig):
        """
        Save the ensemble model, scalers, training/testing data, and metadata to files
        in the correct nested Models subdirectory based on the config path.
        """
        import joblib
        import json
        from datetime import datetime
        import os
        from pathlib import Path

        # Get the base project root (ESG Data New)
        project_root = Path("C:/Users/PC/Desktop/DeepCortex BETA/ESG Data New")
    
        # Construct the full save path using the config's path (keeping the directory structure)
        save_dir = project_root / "Models" / config.path.lstrip("/")
        os.makedirs(save_dir, exist_ok=True)
    
        # Clean target name for filename
        target_name = config.model_name
        model_filename = save_dir / f"{target_name}.joblib"
        config_filename = save_dir / f"{target_name}_config.json"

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
                'predicted': final_results.tolist()
            },
            'config_path': config.path
        }

        # Save model components
        joblib.dump(model_components, str(model_filename))

        # Save lightweight config
        with open(str(config_filename), 'w') as f:
            json.dump({
                'target_name': target_name,
                'original_target': target,
                'created_at': datetime.now().isoformat(),
                'model_types': list(models_for_ensemble.keys()),
                'save_path': str(save_dir)
            }, f, indent=4)

        print(f"Model saved to {model_filename}")
        print(f"Config saved to {config_filename}")

