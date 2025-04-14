import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../../.."))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class WasteSentToLandfill(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="WasteSentToLandfill",
            target_column="Proportion_des_dechets_envoyes_en_decharge",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            lags=[1, 2, 3],
            window_sizes=[3, 6]
        )
