"""
Auto-generated from Util\3_data_preparation.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class PreparationTools:
    """Tools for preparation"""

    def calculate_feature_stability(self,df: pd.DataFrame, target: str) -> pd.Series:
        """
        Calculate feature stability over time using rolling correlations
    
        Parameters:
            df: Input DataFrame
            target: Target column name for correlation calculation
            window: Rolling window size (default 5)
        
        Returns:
            Series of standard deviations of rolling correlations
        """
        corr_history = []
        window=5
        years = pd.to_numeric(df['Year']).unique()

        for year in years[window:]:
            window_data = df[df['Year'].between(year - window, year)]
            corr = window_data.select_dtypes(include=[np.number]).corr()[target].drop(target, errors='ignore')
            corr_history.append(corr)

        return pd.concat(corr_history, axis=1).std(axis=1)

    def prepare_model_data(self, df: pd.DataFrame, target: str, correlations: pd.Series, 
                          window: int = 5, num_features: int = 15) -> tuple[pd.DataFrame,list[str]]:
        """
        Prepare data for modeling by selecting stable, relevant features
    
        Parameters:
            df: Input DataFrame containing the data
            target: Name of the target variable column
            correlations: Pre-calculated feature correlations with target
            window: Rolling window size for stability calculation (default 5)
            num_features: Number of top features to select (default 15)
        
        Returns:
            List of selected feature names
        """
        # Calculate feature stability
        corr_history = []
        years = pd.to_numeric(df['Year']).unique()

        for year in years[window:]:
            window_data = df[df['Year'].between(year - window, year)]
            corr = window_data.select_dtypes(include=[np.number]).corr()[target].drop(target, errors='ignore')
            corr_history.append(corr)

        # Calculate standard deviation of rolling correlations
        corr_std = pd.concat(corr_history, axis=1).std(axis=1)

        # Select features based on correlation stability and strength
        selected_features = [
            f for f in correlations.index
            if f != target and                   # Exclude target column
               f in df.columns and               # Ensure feature exists in DataFrame
               corr_std.get(f, 1) < 0.5 and      # Check stability (std < 0.5)
               not np.isclose(abs(correlations[f]), 1.0, atol=1e-8)  # Exclude perfect correlations
        ][:num_features]  # Select top N features

        if 'Year' in selected_features:
            selected_features.remove('Year')

        # Include target and selected features (excluding Year)
        columns_needed = [target] + selected_features
        columns_needed = list(dict.fromkeys(columns_needed))  # ensure no duplicates

        model_data = df[columns_needed].copy()

        # Convert and set datetime index
        model_data.index = pd.to_datetime(df['Year'], format='%Y')

        return model_data.dropna(),selected_features

    def add_lag_target_variable(self, df: pd.DataFrame,config: ModelConfig, target: str, selected_features: list) -> pd.DataFrame:
        """
        Add lagged target variable to DataFrame
    
        Parameters:
            df: Input DataFrame containing the data
            target: Name of the target variable column
            lag: Lag period (default 1)
        
        Returns:
            DataFrame with lagged target variable added
        """
        lag=config.lags
        for lag in [1, 2, 3]:
            lag_col = f'{target}_lag{lag}'
            if lag_col not in df.columns:
                df[lag_col] = df[target].shift(lag)
            if lag_col not in selected_features:
                selected_features.append(lag_col)

        # Drop missing values caused by lagging
        df = df.dropna()

        # Final check to avoid duplicated columns
        selected_features = list(dict.fromkeys(selected_features))
        return df, selected_features

    def train_test_split(
        self,
        model_data: pd.DataFrame, 
        config: ModelConfig
    ) -> tuple[pd.DataFrame, pd.DataFrame]:
        """Split data into train and test sets
    
        Parameters:
            model_data: DataFrame with datetime index
            config: Model configuration containing split parameters
        
        Returns:
            Tuple of (train_data, test_data)
        """
        train = model_data.loc[:config.year_test_size]
        valid = model_data.loc[config.year_test_size:]
    
        return train, valid

