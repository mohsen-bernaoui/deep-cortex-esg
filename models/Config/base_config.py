from dataclasses import dataclass
from pathlib import Path
from typing import Optional
@dataclass
class ModelConfig:
    # Required parameters (must be overridden)
    model_name: str
    target_column: str
    
    # Default parameters (can be overridden)
    time_column: str = "Year"
    drop_columns: Optional[list] = None
    lags: Optional[list] = None
    window_sizes: Optional[list] = None
    test_size: float = 0.2
    year_test_size: str = "2017"

    
    @property
    def data_paths(self):
        base_dir = Path(__file__).parent.parent  # Goes up to ESG Data New directory
        return {
            "raw": base_dir / "Data/Raw/P_Data_Extract_From_World_Development_Indicators(2).xlsx",
            "processed": base_dir / f"Data/Processed/{self.model_name}_processed.csv"
        }
    
    def validate(self):
        """Validate configuration"""
        if not self.data_paths['raw'].exists():
            raise FileNotFoundError(f"Raw data not found at {self.data_paths['raw'].absolute()}")