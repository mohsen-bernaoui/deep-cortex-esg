import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../../../.."))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class SupplierPerformanceImprovementConfig(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="SupplierPerformanceImprovementConfig",
            target_column="Termination_3yr_avg",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            raw_data_path="P_Popular Indicators",
            lags=[1, 2, 3],
            feature_numbers=100,
            split_ratio=0.8,
            year_slip=2017,train_end="2017-12-31",
            test_end="2023-12-31",
            n_top_models=3,
            n_splits=5,
            n_iter=20,
            random_state=42,
            epochs=200,
            batch_size=32,
            path="Gouvernance/Evaluation Socialeet Environnementale des Fournisseurs/GRI 308-2/Pourcentage de fournisseurs dont la relation a été résiliée",
        )
