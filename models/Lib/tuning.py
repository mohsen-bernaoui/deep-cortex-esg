"""
Auto-generated from Util\7_model_tuning.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class TuningTools:
    """Tools for tuning"""

    def sarimax_grid_search(self, train, exog_cols, target_col='Biodiversity_Impact_Index',
                                p_range=(0, 3), d_range=(0, 2), q_range=(0, 3),
                                seasonal_period=4, seasonal_p_range=(0, 2),
                                seasonal_d_range=(0, 1), seasonal_q_range=(0, 2)):
            """Perform grid search for SARIMAX parameters with visualization."""
            import itertools
            import warnings
            from statsmodels.tsa.statespace.sarimax import SARIMAX

            best_aic = np.inf
            best_order = None
            best_seasonal_order = None
            results = []

            # Generate parameter combinations for (p, d, q)
            pdq = itertools.product(range(p_range[0], p_range[1]+1),
                                    range(d_range[0], d_range[1]+1),
                                    range(q_range[0], q_range[1]+1))
            # Generate seasonal parameter combinations
            seasonal_pdq = itertools.product(range(seasonal_p_range[0], seasonal_p_range[1]+1),
                                             range(seasonal_d_range[0], seasonal_d_range[1]+1),
                                             range(seasonal_q_range[0], seasonal_q_range[1]+1),
                                             [seasonal_period])

            for order in pdq:
                for seasonal_order in seasonal_pdq:
                    try:
                        with warnings.catch_warnings():
                            warnings.filterwarnings("ignore")
                            mod = SARIMAX(train[target_col],
                                          exog=train[exog_cols],
                                          order=order,
                                          seasonal_order=seasonal_order,
                                          enforce_stationarity=False,
                                          enforce_invertibility=False)
                            res = mod.fit(disp=0)
                            # Store results
                            results.append({
                                'order': order,
                                'seasonal_order': seasonal_order,
                                'aic': res.aic,
                                'bic': res.bic
                            })
                            # Update best model if lower AIC found
                            if res.aic < best_aic:
                                best_aic = res.aic
                                best_order = order
                                best_seasonal_order = seasonal_order
                    except Exception as e:
                        # Skip invalid configurations
                        continue

            # Visualization of grid search performance
            self._plot_grid_search_results(results)
            return best_order, best_seasonal_order, results

    def _plot_grid_search_results(self, results):
            """Visualize grid search performance"""
            df = pd.DataFrame(results)
            df['param_combo'] = df.apply(lambda x: f"{x['order']}|{x['seasonal_order']}", axis=1)

            plt.figure(figsize=(15, 6))
            sns.lineplot(data=df, x='param_combo', y='aic')
            plt.title('AIC Across Parameter Combinations')
            plt.xticks(rotation=90)
            plt.tight_layout()
            plt.show()

            # Create a pivot table and plot a heatmap for AIC values
            pivot_df = pd.pivot_table(df, values='aic', columns='order', index='seasonal_order')
            plt.figure(figsize=(10, 6))
            sns.heatmap(pivot_df, annot=True, fmt=".1f")
            plt.title('AIC Heatmap')
            plt.show()

    def bayesian_optimization_tuning(self, train, exog_cols, target_col, bounds, init_points=5, n_iter=10):
            """Bayesian optimization for SARIMAX parameters."""
            def _sarimax_cv(p, d, q, P, D, Q, S):
                order = (int(p), int(d), int(q))
                seasonal_order = (int(P), int(D), int(Q), int(S))
                try:
                    model = SARIMAX(train[target_col],
                                    exog=train[exog_cols],
                                    order=order,
                                    seasonal_order=seasonal_order)
                    res = model.fit(disp=0)
                    return -res.aic  # Negative AIC because BayesianOptimization maximizes the objective
                except Exception:
                    return -np.inf

            optimizer = BayesianOptimization(
                f=_sarimax_cv,
                pbounds=bounds,
                random_state=42,
            )
            optimizer.maximize(init_points=init_points, n_iter=n_iter)
            self._plot_bayesian_convergence(optimizer)
            return optimizer.max

    def _plot_bayesian_convergence(self, optimizer):
            """Plot Bayesian optimization convergence."""
            plt.figure(figsize=(10, 6))
            plt.plot([res['target'] for res in optimizer.res],
                     marker='o', linestyle='--')
            plt.title('Bayesian Optimization Convergence')
            plt.xlabel('Iteration')
            plt.ylabel('Negative AIC')
            plt.show()

    def random_forest_tuner(self, train, exog_cols, target_col, param_space, n_calls=20, random_state=42):
            """Random forest based parameter search using scikit-optimize."""
            dimensions = [
                Integer(param_space['p'][0], param_space['p'][1], name='p'),
                Integer(param_space['d'][0], param_space['d'][1], name='d'),
                Integer(param_space['q'][0], param_space['q'][1], name='q'),
                Integer(param_space['P'][0], param_space['P'][1], name='P'),
                Integer(param_space['D'][0], param_space['D'][1], name='D'),
                Integer(param_space['Q'][0], param_space['Q'][1], name='Q'),
                Integer(param_space['S'][0], param_space['S'][1], name='S'),
            ]

            @use_named_args(dimensions=dimensions)
            def _objective(**params):
                order = (params['p'], params['d'], params['q'])
                seasonal_order = (params['P'], params['D'], params['Q'], params['S'])
                try:
                    model = SARIMAX(train[target_col],
                                    exog=train[exog_cols],
                                    order=order,
                                    seasonal_order=seasonal_order)
                    res = model.fit(disp=0)
                    return -res.aic
                except Exception:
                    return -np.inf

            res = forest_minimize(_objective, dimensions, n_calls=n_calls,
                                  random_state=random_state, verbose=True)
            self._plot_param_importance(res)
            return res.x

    def _plot_param_importance(self, result):
            """Plot parameter importance from scikit-optimize results."""
            fig, ax = plt.subplots(figsize=(10, 6))
            plot_objective(result, plot_dims=list(range(7)),
                           dimensions=['p', 'd', 'q', 'P', 'D', 'Q', 'S'])
            plt.tight_layout()
            plt.show()

    def optimize_models(self, models, train_data, target_col, time_col, param_spaces, n_trials=10):
       # Reduced trials
        """Optimize models with data-length-aware parameter spaces"""
        from darts import TimeSeries
        import optuna
        from optuna.samplers import TPESampler
    
        tuned_models = {}
        series = TimeSeries.from_dataframe(train_data, time_col=time_col, value_cols=target_col)
        series_length = len(series)
    
        for name, model in models.items():
            try:
                if name not in param_spaces or series_length < 10:
                    continue
                
                # Adjust parameter spaces based on data length
                adjusted_params = {}
                for param, values in param_spaces[name].items():
                    if param == 'input_chunk_length':
                        adjusted_params[param] = [min(v, series_length//2) for v in values if v <= series_length//2]
                    elif param == 'n_epochs':
                        adjusted_params[param] = [min(v, 50) for v in values]  # Cap at 50 epochs
                    else:
                        adjusted_params[param] = values
            
                if not adjusted_params:
                    continue
                
                study = optuna.create_study(direction='minimize', sampler=TPESampler(seed=42))
            
                def objective(trial):
                    params = {}
                    for param, values in adjusted_params.items():
                        params[param] = trial.suggest_categorical(param, values)
                
                    try:
                        temp_model = type(model)(**params)
                        temp_model.fit(series)
                        pred = temp_model.predict(n=1)
                        return np.mean((pred.values() - series[-1:].values())**2)
                    except:
                        return float('inf')
            
                study.optimize(objective, n_trials=min(n_trials, 5))  # Max 5 trials
                best_model = type(model)(**study.best_params)
                best_model.fit(series)
                tuned_models[name] = best_model
            
            except Exception as e:
                print(f"Error optimizing {name}: {str(e)}")
    
        return tuned_models

