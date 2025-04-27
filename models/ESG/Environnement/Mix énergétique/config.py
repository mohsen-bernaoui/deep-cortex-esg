import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../.."))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class SharedPower(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="shared_power",
            target_column="share_power_industry",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            window_sizes=[3, 6],
            raw_data_path="P_Data_Extract_From_World_Development_Indicators(1)",
            lags=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            dart_lags=12,
            dart_input_chunk_length=6,
            dart_output_chunk_length=1,
            dart_n_epochs=30,
            dart_regression_train_n_points=20,
            feature_numbers=15,
            split_ratio=0.7,
            year_slip=2012,
            n_top_models=2,
            forecast_horizon=3,
            path="Environnement/Mix_énergétique/Shared_Power",
        )
