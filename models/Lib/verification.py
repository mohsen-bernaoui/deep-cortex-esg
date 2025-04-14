"""
Auto-generated from Util\2_data_verification.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class VerificationTools:
    """Tools for verification"""

    def plot_seasonal_decomposition(self, df, year_col='Year', target='target', period=5):
            """
            Performs and plots seasonal decomposition of time series data.
        
            Parameters:
                df: DataFrame containing time series data
                year_col: Column name for years (default 'Year')
                target: Target variable column (default 'target')
                period: Seasonal period (default 5 years)
            
            Returns:
                matplotlib.figure.Figure
            """
            ts = df.set_index(year_col)[target]
            from statsmodels.tsa.seasonal import seasonal_decompose
        
            try:
                decomposition = seasonal_decompose(ts, model='additive', period=period)
                fig = decomposition.plot()
                fig.set_size_inches(12, 8)
                fig.suptitle(f'Seasonal Decomposition of {target}', y=1.02)
                plt.tight_layout()
                return fig
            except ValueError as e:
                print(f"Decomposition failed: {str(e)}")
                return None

    def plot_time_series(self, df, year_col='Year', target='target'):
            """
            Plots a target variable over time with proper formatting.
        
            Parameters:
                df: DataFrame containing time series data
                year_col: Column name for years (default 'Year')
                target: Target variable column (default 'target')
            
            Returns:
                matplotlib.figure.Figure
            """
            fig, ax = plt.subplots(figsize=(12, 6))
        
            ax.plot(df[year_col], df[target], 
                   marker='o', 
                   linestyle='-', 
                   color='tab:blue',
                   linewidth=2,
                   markersize=6)
        
            ax.set_title(f'{target} Over Time', pad=20)
            ax.set_xlabel(year_col, labelpad=10)
            ax.set_ylabel(target, labelpad=10)
            ax.grid(True, alpha=0.3)
        
            plt.tight_layout()
            return fig

    def calculate_correlations(self, df, target='target'):
            """Calculate feature correlations with target"""
            correlations = df.corr()[target].sort_values(
                key=abs, 
                ascending=False
            )
        
            fig, ax = plt.subplots(figsize=(10,6))
            correlations.drop(target).head(10).plot(
                kind='barh', 
                color='teal',
                ax=ax
            )
            ax.set_title(f"Top Features Correlated with {target}")
            ax.set_xlabel("Correlation Coefficient")
            ax.grid(True, alpha=0.3)
        
            plt.tight_layout()
            return correlations, fig

