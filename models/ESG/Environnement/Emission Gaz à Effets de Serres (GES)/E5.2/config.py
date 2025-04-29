import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../../.."))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class EGESindirectsLocalisationE52(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="EGESSindirectsLocalisationE52",
            target_column="EGES_indirects_localisation",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            raw_data_path="P_Data_Extract_From_World_Development_Indicators(1)",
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
            path="Environnement/Emission_Gaz_à_Effets_de_Serres_(GES)/EGESindirectsLocalisationE52",
        )
