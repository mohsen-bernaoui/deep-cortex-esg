import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../../.."))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class ExtendImpactZone(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="ExtendImpactZone",
            target_column="Etendue_zones_impactees",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            window_sizes=[1, 2],
            raw_data_path="P_Data_Extract_From_World_Development_Indicators(1)",
            lags=[1, 2],
            dart_lags=2,
            dart_input_chunk_length=6,
            dart_output_chunk_length=1,
            dart_n_epochs=30,
            dart_regression_train_n_points=20,
            feature_numbers=15,
            split_ratio=0.8,
            year_slip=2017,
            n_top_models=2,
            forecast_horizon=3,
            path="Environnement/Biodiversité/Etendue Zones Impactees/ExtendImpactZone",
        )
