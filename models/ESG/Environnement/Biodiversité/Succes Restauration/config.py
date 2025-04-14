import sys
import os

project_root = os.path.abspath(os.path.join(os.getcwd(), "../../../"))
if project_root not in sys.path:
    sys.path.append(project_root)

from Config.base_config import ModelConfig

class ReductionSuccess(ModelConfig):
    def __init__(self):
        super().__init__(
            model_name="ReductionSuccess",
            target_column="Succes_restauration",
            time_column="Year",
            drop_columns=['Country Name', 'Series Code', 'Country Code'],
            lags=[1, 2, 3],
            window_sizes=[3, 6]
        )
