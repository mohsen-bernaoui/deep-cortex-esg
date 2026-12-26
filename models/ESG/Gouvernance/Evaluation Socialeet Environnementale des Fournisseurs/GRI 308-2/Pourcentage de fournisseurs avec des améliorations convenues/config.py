import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../../../.."))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class SupplierImpactImprovementPercentage(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="SupplierImpactImprovementPercentage",
            target_column="Pourcentage_de_fournisseurs_avec_ameliorations",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            raw_data_path="P_Popular Indicators",
            lags=[1, 2, 3],
            feature_numbers=50,
            split_ratio=0.8,
            year_slip=2017,
            train_end="2017-12-31",
            test_end="2023-12-31",
            n_top_models=3,
            n_splits=5,
            n_iter=20,
            random_state=42,
            epochs=100,
            batch_size=32,
            years_forecast=5,
            forecast_steps=5,
            path="Gouvernance/Evaluation Socialeet Environnementale des Fournisseurs/GRI 308-2/Pourcentage de fournisseurs avec des améliorations convenues",
        )
