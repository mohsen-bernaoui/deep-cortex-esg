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
        self,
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
        self,
        trained: pd.DataFrame,
        valid: pd.DataFrame,
        forecasted: pd.Series,
        conf_ints: pd.DataFrame,
        config: ModelConfig
    ) -> pd.DataFrame:
        """
        Create comprehensive results dataframe combining training, validation and forecast results
    
        Parameters:
            trained: Training data DataFrame
            valid: Validation data DataFrame
            forecasted: Forecasted values as Series
            conf_ints: Confidence intervals DataFrame
            config: Model configuration
        
        Returns:
            Combined results DataFrame with actuals, forecasts and confidence intervals
        """
        # Convert indices to datetime if they aren't already
        trained.index = pd.to_datetime(trained.index)
        valid.index = pd.to_datetime(valid.index)
    
        # Create the combined results DataFrame
        results_df = pd.DataFrame({
            config.time_column: pd.concat([
                pd.Series(trained.index), 
                pd.Series(valid.index)
            ]).values,
            'Actual': pd.concat([
                trained[config.target_column], 
                valid[config.target_column]
            ]).values,
            'Type': ['Train']*len(trained) + ['Test']*len(valid)
        })
    
        # Set the time column as index
        results_df.set_index(config.time_column, inplace=True)
    
        # Add forecast and confidence intervals
        results_df['Forecast'] = np.nan
        results_df.loc[valid.index, 'Forecast'] = forecasted.values
    
        results_df['Lower_CI'] = np.nan
        results_df['Upper_CI'] = np.nan
        results_df.loc[valid.index, ['Lower_CI', 'Upper_CI']] = conf_ints.values
    
        return results_df.sort_index()

    def plot_results(self, results_df: pd.DataFrame, metrics: dict, config: ModelConfig):
        """Visualize model results with COVID period highlighting"""
        plt.figure(figsize=(14, 7))

        # Ensure time column exists and is datetime
        if config.time_column not in results_df.columns:
            if results_df.index.name == config.time_column:
                results_df = results_df.reset_index()
            else:
                raise KeyError(f"Time column '{config.time_column}' not found in DataFrame")
    
        if not pd.api.types.is_datetime64_any_dtype(results_df[config.time_column]):
            results_df[config.time_column] = pd.to_datetime(results_df[config.time_column])

        # Set time column as index for plotting
        plot_df = results_df.set_index(config.time_column)

        # Plot training data
        plt.plot(
            plot_df[plot_df['Type'] == 'Train'].index,
            plot_df[plot_df['Type'] == 'Train']['Actual'],
            'b-', linewidth=2, label='Training Data'
        )

        # Plot actual test values
        plt.plot(
            plot_df[plot_df['Type'] == 'Test'].index,
            plot_df[plot_df['Type'] == 'Test']['Actual'],
            'go-', markersize=6, label='Actual Values'
        )

        # Plot forecasts
        plt.plot(
            plot_df[plot_df['Type'] == 'Test'].index,
            plot_df[plot_df['Type'] == 'Test']['Forecast'],
            'r--', linewidth=2, label='Forecast'
        )

        # Plot confidence interval
        plt.fill_between(
            plot_df[plot_df['Type'] == 'Test'].index,
            plot_df[plot_df['Type'] == 'Test']['Lower_CI'],
            plot_df[plot_df['Type'] == 'Test']['Upper_CI'],
            color='gray', alpha=0.2, label='95% Confidence Interval'
        )

        # Highlight COVID period (2020-2021) if applicable
        covid_start = pd.to_datetime('2020-01-01')
        covid_end = pd.to_datetime('2021-12-31')
        data_start = plot_df.index.min()
        data_end = plot_df.index.max()
    
        if (covid_start <= data_end) and (covid_end >= data_start):
            plt.axvspan(
                max(covid_start, data_start),
                min(covid_end, data_end),
                color='yellow',
                alpha=0.1,
                label='COVID Period' if (covid_start >= data_start and covid_end <= data_end) 
                     else 'COVID Period (Partial)'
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

    def get_covid_metrics(self,results_df: pd.DataFrame, config: ModelConfig) -> dict:
        """Calculate performance metrics specifically for COVID period"""
        from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error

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

