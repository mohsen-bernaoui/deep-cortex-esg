"""
Auto-generated from Util\5_model_evaluation.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class EvaluationTools:
    """Tools for evaluation"""

    def analyze_residuals(
        valid: pd.DataFrame,
        forecast: pd.Series,
        config: ModelConfig
    ):
        """Analyze model residuals"""
        residuals = valid[config.target_column] - forecast

        print("\nRESIDUAL ANALYSIS:")
        print(f"Mean residual: {residuals.mean():.4f}")
        print(f"Residual std: {residuals.std():.4f}")

        plt.figure(figsize=(12,4))
        residuals.plot(
            kind='bar', 
            color=np.where(residuals >= 0, 'r', 'g')
        )
        plt.axhline(0, color='black')
        plt.title("Forecast Residuals")
        plt.ylabel("Prediction Error")
        plt.grid(True)
        plt.show()

    def create_results_dataframe(
        train: pd.DataFrame,
        valid: pd.DataFrame,
        forecast: pd.Series,
        conf_int: pd.DataFrame,
        config: ModelConfig
    ) -> pd.DataFrame:
        """Create comprehensive results dataframe"""
        results_df = pd.DataFrame({
            config.time_column: pd.concat([train.index, valid.index]),
            'Actual': pd.concat([train[config.target_column], valid[config.target_column]]),
            'Type': ['Train']*len(train) + ['Test']*len(valid)
        })

        results_df['Forecast'] = np.nan
        results_df.loc[valid.index, 'Forecast'] = forecast

        results_df['Lower CI'] = np.nan
        results_df['Upper CI'] = np.nan
        results_df.loc[valid.index, ['Lower CI', 'Upper CI']] = conf_int.values
    
        return results_df

    def plot_results(results_df: pd.DataFrame, metrics: dict, config: ModelConfig):
        """Visualize model results with COVID period highlighting"""
        plt.figure(figsize=(14, 7))

        # Convert time column to datetime if needed
        if not pd.api.types.is_datetime64_any_dtype(results_df[config.time_column]):
            results_df[config.time_column] = pd.to_datetime(results_df[config.time_column])

        # Plot training data
        plt.plot(
            results_df[results_df['Type'] == 'Train'][config.time_column],
            results_df[results_df['Type'] == 'Train']['Actual'],
            'b-', linewidth=2, label='Training Data'
        )

        # Plot actual test values
        plt.plot(
            results_df[results_df['Type'] == 'Test'][config.time_column],
            results_df[results_df['Type'] == 'Test']['Actual'],
            'go-', markersize=6, label='Actual Values'
        )

        # Plot forecasts
        plt.plot(
            results_df[results_df['Type'] == 'Test'][config.time_column],
            results_df[results_df['Type'] == 'Test']['Forecast'],
            'r--', linewidth=2, label='Forecast'
        )

        # Plot confidence interval
        plt.fill_between(
            results_df[results_df['Type'] == 'Test'][config.time_column],
            results_df[results_df['Type'] == 'Test']['Lower CI'],
            results_df[results_df['Type'] == 'Test']['Upper CI'],
            color='gray', alpha=0.2, label='95% Confidence Interval'
        )

        # Highlight COVID period (2020-2021)
        covid_start = pd.to_datetime('2020-01-01')
        covid_end = pd.to_datetime('2021-12-31')
    
        # Only highlight if COVID period is within our data range
        data_start = results_df[config.time_column].min()
        data_end = results_df[config.time_column].max()
    
        if (covid_start >= data_start) and (covid_end <= data_end):
            plt.axvspan(
                covid_start, 
                covid_end, 
                color='yellow', 
                alpha=0.1, 
                label='COVID Period'
            )
        elif (covid_start <= data_end) and (covid_end >= data_start):
            # Partial overlap case
            plt.axvspan(
                max(covid_start, data_start),
                min(covid_end, data_end),
                color='yellow',
                alpha=0.1,
                label='COVID Period (Partial)'
            )

        # Add metrics to plot
        metrics_text = "\n".join([
            f"{k}: {v:.4f}" if k != 'MAPE' else f"{k}: {v:.4f}%"
            for k, v in metrics.items()
        ])
        plt.annotate(
            metrics_text, 
            xy=(0.05, 0.15), 
            xycoords='axes fraction',
            bbox=dict(boxstyle='round', facecolor='white', alpha=0.8)
        )

        # Formatting
        plt.title(f'{config.target_column} Forecast\nActual vs Predicted', fontsize=14)
        plt.xlabel(config.time_column, fontsize=12)
        plt.ylabel(config.target_column, fontsize=12)
        plt.legend(loc='upper left')
        plt.grid(True, linestyle='--', alpha=0.7)
        plt.tight_layout()
        plt.show()

    def get_covid_metrics(results_df: pd.DataFrame, config: ModelConfig) -> dict:
        """Calculate performance metrics specifically for COVID period"""
        if not pd.api.types.is_datetime64_any_dtype(results_df[config.time_column]):
            results_df[config.time_column] = pd.to_datetime(results_df[config.time_column])
    
        covid_period = results_df[
            (results_df[config.time_column] >= '2020-01-01') & 
            (results_df[config.time_column] <= '2021-12-31') &
            (results_df['Type'] == 'Test')
        ]
    
        if len(covid_period) == 0:
            return {}
    
        return {
            'COVID_MAE': mean_absolute_error(
                covid_period['Actual'], 
                covid_period['Forecast']
            ),
            'COVID_MAPE': mean_absolute_percentage_error(
                covid_period['Actual'], 
                covid_period['Forecast']
            ) * 100,
            'COVID_RMSE': np.sqrt(
                np.mean((covid_period['Actual'] - covid_period['Forecast'])**2)
            )
        }

