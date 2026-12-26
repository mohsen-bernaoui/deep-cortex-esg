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
        train = model_data.loc[:"2012-01-01"]
        valid = model_data.loc["2013-01-01":]
    
        return train, valid

    def prepare_model_data(self, df: pd.DataFrame, target: str, correlations: pd.Series, 
                          config: ModelConfig) -> tuple[pd.DataFrame, list[str]]:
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
        ][:config.feature_numbers]

        # assemble final DataFrame with Year at the front
        columns_needed = [target] + selected_features
        model_data = df[columns_needed].copy()
        model_data.insert(0, "Year", df_year)  

        return model_data, selected_features

    def prepare_model_data_final(self,df: pd.DataFrame, target: str, correlations: pd.Series, 
                           config: ModelConfig= 15) -> tuple[pd.DataFrame, list[str]]:
        """
        Prepares model-ready data including the target and top correlated features.
        'Year' is preserved only as the index, not as a feature.

        Parameters:
            df: Input DataFrame
            target: Target column name
            correlations: Feature correlations with target
            config.feature_numbers: Number of top features to include

        Returns:
            Tuple of (prepared DataFrame, list of selected feature names)
        """
        df = df.copy()

        # Ensure 'Year' is in the DataFrame but not used as a feature
        if 'Year' not in df.columns:
            raise ValueError("'Year' column must be present in the DataFrame.")

        # Remove 'Year' from correlation if present
        correlations = correlations.drop(labels='Year', errors='ignore')

        # Select top correlated features
        selected_features = correlations.head(config.feature_numbers).index.tolist()

        # Columns to keep: target + selected features + Year
        columns_needed = ['Year', target] + selected_features
        model_df = df[columns_needed].dropna().copy()

        # Set 'Year' as datetime index
        model_df['Year'] = pd.to_datetime(model_df['Year'])
        model_df.set_index('Year', inplace=True)

        return model_df, selected_features

    def time_series_split(self, df, time_col, test_size=0.2, year_split=None):
            """Split data into train/test sets"""
            if year_split:
                train = df[df[time_col].dt.year < int(year_split)]
                test = df[df[time_col].dt.year >= int(year_split)]
            else:
                split_idx = int(len(df) * (1 - test_size))
                train, test = df.iloc[:split_idx], df.iloc[split_idx:]
            return train, test

    from darts import TimeSeries
    from typing import Optional
    def scale_data(self,train: TimeSeries, val: TimeSeries, 
                  train_cov: Optional[TimeSeries] = None, 
                  val_cov: Optional[TimeSeries] = None, 
                  Series: TimeSeries=None) -> tuple:
        """Enhanced data scaling with validation"""
    
        from darts.dataprocessing.transformers import Scaler
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            # Scale target series
            scaler = Scaler()
            train_scaled = scaler.fit_transform(train)
            val_scaled = scaler.transform(val)
            series_scaled = scaler.transform(Series)
        
            # Scale covariates if provided
            if train_cov is not None:
                cov_scaler = Scaler()
                train_cov_scaled = cov_scaler.fit_transform(train_cov)
                val_cov_scaled = cov_scaler.transform(val_cov)
            else:
                train_cov_scaled, val_cov_scaled = None, None
            
            return (train_scaled, val_scaled, series_scaled, 
                    train_cov_scaled, val_cov_scaled, scaler)
                
        except Exception as e:
            logger.error(f"Error scaling data: {str(e)}")
            raise

    from darts import TimeSeries
    def prepare_darts_data(self, df, target_col, time_col):
            """Convert pandas DataFrame to Darts TimeSeries"""
            from darts import TimeSeries 
            series = TimeSeries.from_dataframe(df, time_col=time_col, value_cols=target_col)
            covariates = TimeSeries.from_dataframe(df.drop(target_col, axis=1), time_col=time_col)
            return series, covariates

    def prepare_time_series(self,df: pd.DataFrame, target_col: str) -> TimeSeries:
        """Enhanced time series preparation with outlier handling and gap filling"""
        from darts import TimeSeries
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            # Validate input
            if target_col not in df.columns:
                raise ValueError(f"Target column {target_col} not found in DataFrame")
            
            # Create copy to avoid modifying original
            df = df.copy()
        
            # Enhanced missing value handling
            if df[target_col].isnull().sum() > 0:
                logger.info(f"Filling {df[target_col].isnull().sum()} missing values")
                # Try multiple imputation methods
                try:
                    df[target_col] = df[target_col].interpolate(method='time', limit_direction='both')
                    df[target_col] = df[target_col].ffill().bfill()
                except Exception as e:
                    logger.warning(f"Interpolation failed: {str(e)}")
                    df[target_col] = df[target_col].ffill().bfill()
        
            # Advanced outlier detection using rolling statistics
            rolling_mean = df[target_col].rolling(window=3, center=True).mean()
            rolling_std = df[target_col].rolling(window=3, center=True).std()
            df['z_score'] = (df[target_col] - rolling_mean) / rolling_std
        
            # Replace outliers with smoothed values
            outlier_mask = (df['z_score'].abs() > 2.5) | (df[target_col].isnull())
            df.loc[outlier_mask, target_col] = rolling_mean[outlier_mask]
        
            # Final fill for any remaining NaNs
            df[target_col] = df[target_col].ffill().bfill()
        
            # Convert to TimeSeries with frequency validation
            ts = TimeSeries.from_dataframe(
                df.reset_index(),
                time_col='Year',
                value_cols=target_col,
                fill_missing_dates=True,
                freq='YS'  # Yearly frequency
            )
        
            # Validate the series
            if len(ts) < 10:
                logger.warning(f"Short time series detected ({len(ts)} points). Results may be unreliable.")
            
            return ts
        
        except Exception as e:
            logger.error(f"Error preparing time series: {str(e)}")
            raise

    from darts import TimeSeries
    from typing import List
    def create_covariates(self,ts: TimeSeries, df: pd.DataFrame, selected_features: List[str]) -> TimeSeries:
        """Create enhanced covariates including external features"""
        from darts import TimeSeries
        from darts.utils.timeseries_generation import datetime_attribute_timeseries
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            time_index = ts.time_index
        
            # Create time-based covariates
            year_series = datetime_attribute_timeseries(time_index, attribute='year').astype(np.float32)
        
            # Add other numeric features as covariates
            covariate_list = [year_series]
        
            for feature in selected_features:
                if feature in df.columns and feature != ts.components[0]:
                    # Handle missing values in covariates
                    feature_vals = df[feature].interpolate(method='time').ffill().bfill().values
                    feature_series = TimeSeries.from_times_and_values(
                        time_index,
                        feature_vals,
                        columns=[feature]
                    ).astype(np.float32)
                    covariate_list.append(feature_series)
        
            # Combine all covariates by stacking one by one
            if len(covariate_list) > 1:
                covariates = covariate_list[0]
                for additional_series in covariate_list[1:]:
                    covariates = covariates.stack(additional_series)
            else:
                covariates = covariate_list[0]
            
            return covariates
        
        except Exception as e:
            logger.error(f"Error creating covariates: {str(e)}")
            raise

