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

    def calculate_feature_stability(self, df: pd.DataFrame, target: str) -> pd.Series:
        """
        Calculate feature stability over time using rolling correlations.

        Parameters:
            df: Input DataFrame
            target: Target column name for correlation calculation

        Returns:
            Series of standard deviations of rolling correlations
        """
        corr_history = []
        window = 5

        # Extract years as integers
        df = df.copy()
        df['Year_int'] = df['Year'].dt.year
        years = df['Year_int'].sort_values().unique()

        for year in years[window:]:
            window_data = df[df['Year_int'].between(year - window, year)]
            corr = window_data.select_dtypes(include=[np.number]).corr()[target].drop(target, errors='ignore')
            corr_history.append(corr)

        if corr_history:
            return pd.concat(corr_history, axis=1).std(axis=1)
        else:
            return pd.Series(dtype=float)

    def prepare_model_data(self, df: pd.DataFrame, target: str, correlations: pd.Series, 
                          window: int = 5, num_features: int = 15) -> tuple[pd.DataFrame, list[str]]:
        """
        Prepare data for modeling by selecting stable, relevant features
    
        Parameters:
            df: Input DataFrame containing the data
            target: Name of the target variable column
            correlations: Pre-calculated feature correlations with target
            window: Rolling window size for stability calculation (default 5)
            num_features: Number of top features to select (default 15)
        
        Returns:
            Tuple of model-ready DataFrame and list of selected feature names
        """
        df = df.copy()
        df['Year_int'] = df['Year'].dt.year  # Extract year from datetime

        corr_history = []
        years = df['Year_int'].sort_values().unique()

        for year in years[window:]:
            window_data = df[df['Year_int'].between(year - window, year)]
            corr = window_data.select_dtypes(include=[np.number]).corr()[target].drop(target, errors='ignore')
            corr_history.append(corr)

        if corr_history:
            corr_std = pd.concat(corr_history, axis=1).std(axis=1)
        else:
            corr_std = pd.Series(dtype=float)

        selected_features = [
            f for f in correlations.index
            if f != target and
               f in df.columns and
               corr_std.get(f, 1) < 0.5 and
               not np.isclose(abs(correlations[f]), 1.0, atol=1e-8)
        ][:num_features]

        if 'Year' in selected_features:
            selected_features.remove('Year')

        columns_needed = [target] + selected_features
        columns_needed = list(dict.fromkeys(columns_needed))

        model_data = df[columns_needed].copy()
        model_data.index = pd.to_datetime(df['Year'])  # Preserve original datetime

        return model_data.dropna(), selected_features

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
        train = model_data.loc[:'2017']
        valid = model_data.loc['2018':]
    
        return train, valid

    def prepare_model_data(self, df: pd.DataFrame, target: str, correlations: pd.Series, 
                          num_features: int = 15) -> tuple[pd.DataFrame, list[str]]:
        """
        Prepare data for modeling by selecting relevant features.
    
        Parameters:
            df: Input DataFrame containing the data
            target: Name of the target variable column
            correlations: Pre-calculated feature correlations with target
            num_features: Number of top features to select (default 15)
        
        Returns:
            Tuple of model-ready DataFrame and list of selected feature names
        """
        df = df.copy()
        df_year = df["Year"]  # save year
        df.drop(columns=["Year"], inplace=True, errors="ignore")

        # select top features
        selected_features = [
            f for f in correlations.index
            if f != target and
               f in df.columns and
               not np.isclose(abs(correlations[f]), 1.0, atol=1e-8)
        ][:num_features]

        # assemble final DataFrame with Year at the front
        columns_needed = [target] + selected_features
        model_data = df[columns_needed].copy()
        model_data.insert(0, "Year", df_year)  

        return model_data, selected_features

    def time_series_split(self, df, time_col, test_size=0.2, year_split=None):
            """Split data into train/test sets"""
            if year_split:
                train = df[df[time_col].dt.year < int(year_split)]
                test = df[df[time_col].dt.year >= int(year_split)]
            else:
                split_idx = int(len(df) * (1 - test_size))
                train, test = df.iloc[:split_idx], df.iloc[split_idx:]
            return train, test

    def scale_data(self, series):
            """Scale time series data"""
            scaler = Scaler()
            return scaler.fit_transform(series), scaler

    def prepare_darts_data(self, df, target_col, time_col):
            """Convert pandas DataFrame to Darts TimeSeries"""
            series = TimeSeries.from_dataframe(df, time_col=time_col, value_cols=target_col)
            covariates = TimeSeries.from_dataframe(df.drop(target_col, axis=1), time_col=time_col)
            return series, covariates

