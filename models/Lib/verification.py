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

    def calculate_correlations(self, df, target='target', config=ModelConfig):
        """Calculate feature correlations with the target, excluding the target itself"""
    
        # Step 1: Compute correlations
        correlations = df.corr()[target].drop(target).sort_values(
            key=abs,
            ascending=False
        )
    
        correlations = correlations[
            (correlations.abs() < 1) & 
            (~correlations.isna())
        ]
    
        # Step 2: Split into positive and negative correlations
        pos_corr = correlations[correlations > 0].sort_values(ascending=False)
        neg_corr = correlations[correlations < 0].sort_values()

        # Step 3: Plotting
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(18, 8))

        # Positive correlations
        pos_corr.head(config.feature_numbers // 2).plot(
            kind='barh', 
            color='teal', 
            ax=ax1
        )
        ax1.set_title(f'Top Positive Correlations with {target}')
        ax1.set_xlabel('Correlation Coefficient')
        ax1.grid(True, alpha=0.3)

        # Negative correlations
        neg_corr.head(config.feature_numbers // 2).plot(
            kind='barh', 
            color='coral', 
            ax=ax2
        )
        ax2.set_title(f'Top Negative Correlations with {target}')
        ax2.set_xlabel('Correlation Coefficient')
        ax2.grid(True, alpha=0.3)

        fig.suptitle(f'Feature Correlations with {target} (Top {config.feature_numbers} Features)', fontsize=16)
        plt.tight_layout()

        # Step 4: Return
        return correlations, fig

    def check_data(self, df, target_col, time_col, expected_range):
            """Verify data quality and consistency"""
            report = {
                'missing_values': df.isnull().sum().to_dict(),
                'target_stats': df[target_col].describe().to_dict(),
                'time_range': {
                    'actual': (df[time_col].min(), df[time_col].max()),
                    'expected': expected_range
                },
                'duplicates': df.duplicated().sum()
            }
            return report

    def validate_model_inputs(self, train, test, target_col):
            """Validate model inputs meet requirements"""
            return {
                'train_size': len(train),
                'test_size': len(test),
                'target_present': target_col in train.columns and target_col in test.columns
            }

