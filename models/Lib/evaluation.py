"""
Auto-generated from Util\6_model_evaluation.ipynb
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

    def generate_results_table(
        self,
        results_df: pd.DataFrame,
        metrics: dict,
        config: ModelConfig,
        best_order: tuple,
        selected_features: list,
        target: str = 'Actual'
    ) -> pd.DataFrame:
        import pandas as pd
        import numpy as np
        from IPython.display import display
        from sklearn.metrics import mean_absolute_error

        results_table = results_df.copy()
        results_table = results_table.reset_index()

        required_columns = ['Year', 'Type', 'Forecast', target]
        missing_cols = [col for col in required_columns if col not in results_table.columns]
        if missing_cols:
            raise ValueError(f"Missing required columns: {missing_cols}")

        results_table['Error'] = results_table[target] - results_table['Forecast']
        results_table['Absolute_Error'] = np.abs(results_table['Error'])
        results_table['Percentage_Error'] = (np.abs(results_table['Error']/results_table[target])*100).replace([np.inf, -np.inf], np.nan)

        test_results = results_table[results_table['Type'] == 'Test'].copy()

        display_table = test_results[[
            'Year', 
            target, 
            'Forecast', 
            'Error', 
            'Absolute_Error', 
            'Percentage_Error'
        ]].copy()

        display_table.columns = [
            'Year', 
            'Actual', 
            'Predicted', 
            'Error', 
            'Absolute Error', 
            'Error %'
        ]

        print("\nDETAILED FORECAST RESULTS:")
        try:
            display(
                display_table.style.format({
                    'Actual': '{:.4f}',
                    'Predicted': '{:.4f}',
                    'Error': '{:.4f}',
                    'Absolute Error': '{:.4f}',
                    'Error %': '{:.2f}%'
                }).background_gradient(
                    cmap='Blues', 
                    subset=['Error %']
                ).set_caption("Forecast Performance Metrics")
            )
        except Exception as e:
            print("Could not display styled table:", str(e))
            display(display_table)

        print("\nMODEL PERFORMANCE ANALYSIS:")
        print(f"1. Overall MAE: {metrics.get('MAE', 'N/A'):.4f}")
        print(f"2. Best SARIMAX Order: {best_order}")

        if selected_features:
            print("3. Most Important Features:")
            for i, feat in enumerate(selected_features[:5], 1):
                print(f"   {i}. {feat}")
        else:
            print("3. No features selected (univariate model)")

        print("\n4. COVID Period Performance (2020-2021):")
        try:
            covid_period = test_results[
                (test_results['Year'] >= '2020-01-01') & 
                (test_results['Year'] <= '2021-12-31')
            ]

            if not covid_period.empty:
                covid_mae = mean_absolute_error(covid_period[target], covid_period['Forecast'])
                covid_mape = np.nanmean(covid_period['Percentage_Error'])
                print(f"   - MAE during COVID: {covid_mae:.4f}")
                print(f"   - MAPE during COVID: {covid_mape:.2f}%")

                overall_mae = metrics.get('MAE', np.nan)
                if not np.isnan(overall_mae):
                    diff = (covid_mae - overall_mae) / overall_mae * 100
                    print(f"   - Performance change: {diff:+.2f}% vs overall period")
            else:
                print("   - No test data available for COVID period")
        except Exception as e:
            print(f"   - Could not calculate COVID metrics: {str(e)}")
    


        return display_table

    def get_covid_metrics(
        self,
        results_df: pd.DataFrame,
        config: ModelConfig,
        target: str = 'Actual',
        show_plot: bool = True
    ) -> dict:
        """Calculate performance metrics and plot results for the COVID period"""
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error

        df = results_df.copy()
        time_col = config.time_column

        if time_col not in df.columns:
            if df.index.name == time_col:
                df = df.reset_index()
            else:
                raise KeyError(f"Time column '{time_col}' not found in DataFrame columns or index")

        if not pd.api.types.is_datetime64_any_dtype(df[time_col]):
            try:
                df[time_col] = pd.to_datetime(df[time_col])
            except Exception as e:
                raise ValueError(f"Could not convert time column '{time_col}' to datetime: {str(e)}")

        required_cols = [target, 'Forecast', 'Type']
        missing_cols = [col for col in required_cols if col not in df.columns]
        if missing_cols:
            raise KeyError(f"Missing required columns: {missing_cols}")

        covid_start = pd.to_datetime('2020-01-01')
        covid_end = pd.to_datetime('2021-12-31')

        covid_period = df[
            (df[time_col] >= covid_start) & 
            (df[time_col] <= covid_end) & 
            (df['Type'] == 'Test')
        ].copy()

        if covid_period.empty:
            return {}

        actual = covid_period[target]
        forecast = covid_period['Forecast']

        # Compute metrics
        mae = mean_absolute_error(actual, forecast)
        mape = mean_absolute_percentage_error(actual, forecast) * 100
        rmse = np.sqrt(np.mean((actual - forecast) ** 2))

        # Plot
        if show_plot:
            fig, ax = plt.subplots(figsize=(10, 5))
            ax.plot(covid_period[time_col], forecast, label='Forecast', marker='o', color='royalblue')
            ax.plot(covid_period[time_col], actual, label='Actual', marker='x', color='darkorange')
            ax.fill_between(
                covid_period[time_col],
                actual,
                forecast,
                color='gray',
                alpha=0.2,
                label='Error'
            )
            ax.set_title('COVID Period Forecast vs Actual')
            ax.set_xlabel('Date')
            ax.set_ylabel('Value')
            ax.legend()
            ax.grid(True)
            plt.figtext(0.15, 0.85,
                f"MAE: {mae:.2f} | MAPE: {mape:.2f}% | RMSE: {rmse:.2f}",
                fontsize=9,
                ha="left", 
                bbox=dict(facecolor='white', alpha=0.7, edgecolor='gray')
            )
            plt.tight_layout()
            plt.show()

        return {
            'COVID_MAE': mae,
            'COVID_MAPE': mape,
            'COVID_RMSE': rmse,
            'COVID_Period_Start': covid_start.strftime('%Y-%m-%d'),
            'COVID_Period_End': covid_end.strftime('%Y-%m-%d'),
            'Data_Points': len(covid_period)
        }

    def evaluate_models(self, models, train_data, test_data, target_col, time_col):
        """Evaluate models with comprehensive error handling"""
        from darts import TimeSeries
        from darts.metrics import mape, mae
        import numpy as np
    
        results = {}
        train_series = TimeSeries.from_dataframe(train_data, time_col, [target_col])
        test_series = TimeSeries.from_dataframe(test_data, time_col, [target_col])
    
        for name, model in models.items():
            try:
                # Handle very short series
                if len(test_series) < 2:
                    forecast = model.predict(n=1)
                    test_values = test_series.values()[-1]
                    pred_values = forecast.values()[-1]
                    error = np.abs(test_values - pred_values)[0]
                    results[name] = {'mae': error, 'mape': error/test_values*100}
                    continue
                
                # Standard evaluation
                forecast = model.predict(len(test_series))
                results[name] = {
                    'mae': mae(test_series, forecast),
                    'mape': mape(test_series, forecast)
                }
            
            except Exception as e:
                print(f"Error evaluating {name}: {str(e)}")
                results[name] = {'mae': np.nan, 'mape': np.nan}
    
        return results

    def generate_forecast(self, model, data, periods, target_col, time_col):
            """Generate future forecasts"""
            return model.predict(periods)

    def plot_forecast(self, history, forecast, target_col, time_col, title):
            """Visualize forecast against historical data"""
            plt.figure(figsize=(12, 6))
            plt.plot(history[time_col], history[target_col], label='Historical')
            plt.plot(forecast[time_col], forecast[target_col], label='Forecast')
            plt.title(title)
            plt.legend()
            plt.show()

    def analyze_model(self, model, train_data, test_data, target_col, time_col):
            """Generate detailed analysis for a single model"""
            from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error
        
            # Feature importance, residuals, etc.

            feature_importance = model.feature_importances_

            residuals = test_data[target_col] - model.predict(test_data)

            residuals_df = pd.DataFrame({
                'Date': test_data[time_col],
                'Residuals': residuals
            })
            residuals_df.set_index('Date', inplace=True)
            residuals_df.plot(title='Residuals Analysis')
            plt.axhline(0, color='red', linestyle='--')
            plt.show()
        
            print("Feature Importance:")
            for feature, importance in zip(train_data.columns, feature_importance):
                print(f"{feature}: {importance:.4f}")
            print("\nResiduals Analysis:")
            print(f"Mean Residual: {residuals.mean():.4f}")
            print(f"Residual Std: {residuals.std():.4f}")
            print(f"Max Residual: {residuals.max():.4f}")
            print(f"Min Residual: {residuals.min():.4f}")
            print(f"Mean Absolute Error: {mean_absolute_error(test_data[target_col], model.predict(test_data)):.4f}")
            print(f"Mean Absolute Percentage Error: {mean_absolute_percentage_error(test_data[target_col], model.predict(test_data)):.4f}%")
            print(f"Root Mean Squared Error: {np.sqrt(np.mean(residuals**2)):.4f}")

    def evaluate_ensemble(self,ensemble_model, train_series, val_series, covariates=None):
        """Proper evaluation of ensemble model with cross-validation"""
        from darts.metrics import mape, rmse, mae, mase, smape
        import logging
        # Configure logging
        logging.basicConfig(level=logging.INFO)
        logger = logging.getLogger(__name__)
        try:
            # Make predictions
            if covariates is not None and any(m.supports_past_covariates for m in ensemble_model.forecasting_models):
                pred = ensemble_model.predict(len(val_series), past_covariates=covariates)
            else:
                pred = ensemble_model.predict(len(val_series))

            # Calculate metrics
            metrics = {
                'smape': smape(val_series, pred),
                'mape': mape(val_series, pred),
                'rmse': rmse(val_series, pred),
                'mae': mae(val_series, pred)
            }
        
            return metrics
        except Exception as e:
            logger.error(f"Error evaluating ensemble: {str(e)}")
            return None

    def evaluate_model(self,y_true, y_pred, model_name, scaler=True):
        from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
        if scaler:
            y_true = scaler.inverse_transform(y_true.reshape(-1, 1)).flatten()
            y_pred = scaler.inverse_transform(y_pred.reshape(-1, 1)).flatten()
    
        mse = mean_squared_error(y_true, y_pred)
        mae = mean_absolute_error(y_true, y_pred)
        rmse = np.sqrt(mse)
        r2 = r2_score(y_true, y_pred)
    
        print(f"\n{model_name} Performance:")
        print(f"MSE: {mse:.2f}")
        print(f"MAE: {mae:.2f}")
        print(f"RMSE: {rmse:.2f}")
        print(f"R²: {r2:.2f}")
        print("-"*50)
    
        return {'MSE': mse, 'MAE': mae, 'RMSE': rmse, 'R2': r2}

    def plot_results(self, y_train, y_test, y_true, y_pred, model_name, ax, scaler=True, config: ModelConfig=None,
                     future_index=None, future_pred=None):
        # Ensure all inputs are numpy arrays
        y_true = np.asarray(y_true)
        y_pred = np.asarray(y_pred)
    
        # Handle different prediction formats
        if y_pred.ndim > 1:
            if y_pred.shape[1] > 1:  # For multivariate outputs, take first column
                y_pred = y_pred[:, 0]
            else:
                y_pred = y_pred.flatten()
    
        if y_true.ndim > 1:
            if y_true.shape[1] > 1:
                y_true = y_true[:, 0]
            else:
                y_true = y_true.flatten()
    
        # Inverse scaling if needed
        if scaler:
            y_true = scaler.inverse_transform(y_true.reshape(-1, 1)).flatten()
            y_pred = scaler.inverse_transform(y_pred.reshape(-1, 1)).flatten()
    
        # Plotting
        ax.plot(y_train.index, y_train, label='Train Actual', color='blue')
        ax.plot(y_test.index, y_true, label='Test Actual', color='green')
        ax.plot(y_test.index, y_pred, label='Test Predicted', color='red', linestyle='--')
    
        if future_index is not None and future_pred is not None:
            ax.plot(future_index, future_pred, label='Future Forecast', color='purple', linestyle=':')

        ax.set_title(f'{model_name} Forecast')
        ax.set_xlabel('Year')
        ax.set_ylabel(config.target_column)
        ax.legend()
        ax.grid(True)

