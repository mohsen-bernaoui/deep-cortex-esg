from dataclasses import dataclass
from pathlib import Path
from typing import Optional
import pickle
@dataclass
class ModelConfig:
    # Required parameters (must be overridden)
    model_name: str
    target_column: str
    raw_data_path: Optional[str] = None
    path: Optional[str] = None

    # Default parameters (can be overridden)
    time_column: str = "Year"
    drop_columns: Optional[list] = None
    lags: Optional[list] = None
    window_sizes: Optional[list] = None
    feature_numbers: int = 15
    split_ratio: float = 0.8
    year_slip: int = 2017
    dart_lags: int = 12
    dart_input_chunk_length: int = 24
    dart_output_chunk_length: int = 12
    dart_n_epochs: int = 100
    dart_regression_train_n_points: int = 20
    n_top_models: int = 3
    
    @property
    def data_paths(self):
        base_dir = Path(__file__).parent.parent  # Goes up to ESG Data New directory
        return {
            "raw": base_dir / f"Data/Raw/{self.raw_data_path}.xlsx",
            "processed": base_dir / f"Data/Processed/{self.model_name}_processed.csv"
        }
    
    def save_model(self, model):
        """Save the model to a file named 'model.pkl' in the same directory structure as self.path"""
        base_dir = Path(__file__).parent.parent  # ESG Data New
        model_dir = base_dir / "Models" / self.path

        # Ensure the directory exists
        model_dir.mkdir(parents=True, exist_ok=True)

        model_path = model_dir / "model.pkl"
        with open(model_path, 'wb') as f:
            pickle.dump(model, f)
    
    def validate(self):
        """Validate configuration"""
        if not self.data_paths['raw'].exists():
            raise FileNotFoundError(f"Raw data not found at {self.data_paths['raw'].absolute()}")