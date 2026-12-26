"""
Auto-generated from Util\4_data_feature_engineering.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class Feature_engineeringTools:
    """Tools for feature engineering"""

    def add_temporal_features(self, df, config: ModelConfig) -> pd.DataFrame:
            """Add time-based features"""
            df['year'] = pd.to_datetime(df[config.time_column]).dt.year
            df['month'] = pd.to_datetime(df[config.time_column]).dt.month
            df['quarter'] = pd.to_datetime(df[config.time_column]).dt.quarter
            return df

    def add_cyclical_features(self, df):
            """Add cyclical time features"""
            def encode_cyclical(series, period):
                sin = np.sin(2 * np.pi * series / period)
                cos = np.cos(2 * np.pi * series / period)
                return sin, cos
        
            df['month_sin'], df['month_cos'] = encode_cyclical(df['month'], 12)
            df['quarter_sin'], df['quarter_cos'] = encode_cyclical(df['quarter'], 4)
            return df

    def add_lag_features(self, df, config: ModelConfig) -> pd.DataFrame:
            """Add lagged target values"""
            for lag in config.lags:
                df[f'lag_{lag}'] = df[config.target_column].shift(lag)
            return df

    def add_window_features(self, df, config: ModelConfig) -> pd.DataFrame:
            """Add rolling window statistics"""
            for window in config.window_sizes:
                df[f'rolling_mean_{window}'] = df[config.target_column].rolling(window=window).mean()
                df[f'rolling_std_{window}'] = df[config.target_column].rolling(window=window).std()
            return df

    def process(self, df):
            """Run all feature engineering steps"""
            df = self.add_temporal_features(df)
            df = self.add_cyclical_features(df)
            df = self.add_lag_features(df)
            df = self.add_window_features(df)
            return df.dropna()

