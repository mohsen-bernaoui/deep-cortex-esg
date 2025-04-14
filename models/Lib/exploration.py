"""
Auto-generated from Util\1_data_exploration.ipynb
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class ExplorationTools:
    """Tools for exploration"""

    def load_data(self, config: ModelConfig) -> pd.DataFrame:
        """Load and preprocess raw data"""
        if str(config.data_paths['raw']).endswith('.xlsx'):
            df = pd.read_excel(config.data_paths['raw'], sheet_name=0)
        else:
            df = pd.read_csv(config.data_paths['raw'])
        return df.drop(columns=config.drop_columns, errors='ignore')

    def reshape_esg_data(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        Reshapes raw ESG data from wide to long format and cleans it.
    
        Processes World Development Indicators format data by:
        1. Melting wide format to long format
        2. Extracting years from column headers
        3. Converting values to numeric
        4. Pivoting to time series format
        5. Ensuring complete year range
    
        Parameters:
            df: Raw DataFrame in WDI format with 'Series Name' column
                and year columns like '2020 [YR2020]'
            
        Returns:
            pd.DataFrame: Cleaned DataFrame with 'Year' column and 
            each indicator as a separate column
        """
        # 1. Melt from wide to long format
        df_long = df.melt(
            id_vars=['Series Name'],
            var_name='Year',
            value_name='Value'
        )
    
        # 2. Extract year from strings like "2020 [YR2020]"
        df_long['Year'] = (
            df_long['Year']
            .str.extract(r'(\d{4})', expand=False)  # Extract 4-digit year
            .dropna()  # Remove non-year entries
            .astype(int)  # Convert to integer
        )
    
        # 3. Convert values to numeric, coercing errors to NaN
        df_long['Value'] = pd.to_numeric(df_long['Value'], errors='coerce')
    
        # 4. Pivot to time series format (years as index)
        df = df_long.pivot_table(
            index='Year',
            columns='Series Name',
            values='Value',
            aggfunc='first'  # Take first value if duplicates exist
        )
    
        # 5. Ensure complete year range (no gaps)
        full_year_range = range(df_long['Year'].min(), df_long['Year'].max() + 1)
        df = df.reindex(full_year_range)
    
        # 6. Reset index to make Year a column again
        df_clean = df.reset_index().rename_axis(None, axis=1)
    
        return df_clean

    def clean_data(self, df: pd.DataFrame) -> pd.DataFrame:
        """Cleans the DataFrame by dropping NaN values."""
        # Replace gaps back from the next valid value in: 'Adjusted savings: energy depletion (% of GNI)', 'Adjusted savings: energy depletion (current US$)' and 91 other columns
        df = df.fillna({'Adjusted savings: energy depletion (% of GNI)': df['Adjusted savings: energy depletion (% of GNI)'].bfill(), 'Adjusted savings: energy depletion (current US$)': df['Adjusted savings: energy depletion (current US$)'].bfill(), 'Agriculture, forestry, and fishing, value added (% of GDP)': df['Agriculture, forestry, and fishing, value added (% of GDP)'].bfill(), 'Air transport, freight (million ton-km)': df['Air transport, freight (million ton-km)'].bfill(), 'Air transport, passengers carried': df['Air transport, passengers carried'].bfill(), 'Air transport, registered carrier departures worldwide': df['Air transport, registered carrier departures worldwide'].bfill(), 'Alternative and nuclear energy (% of total energy use)': df['Alternative and nuclear energy (% of total energy use)'].bfill(), 'Annual freshwater withdrawals, agriculture (% of total freshwater withdrawal)': df['Annual freshwater withdrawals, agriculture (% of total freshwater withdrawal)'].bfill(), 'Annual freshwater withdrawals, domestic (% of total freshwater withdrawal)': df['Annual freshwater withdrawals, domestic (% of total freshwater withdrawal)'].bfill(), 'Annual freshwater withdrawals, industry (% of total freshwater withdrawal)': df['Annual freshwater withdrawals, industry (% of total freshwater withdrawal)'].bfill(), 'Annual freshwater withdrawals, total (% of internal resources)': df['Annual freshwater withdrawals, total (% of internal resources)'].bfill(), 'Annual freshwater withdrawals, total (billion cubic meters)': df['Annual freshwater withdrawals, total (billion cubic meters)'].bfill(), 'Bird species, threatened': df['Bird species, threatened'].bfill(), 'Carbon dioxide (CO2) emissions (total) excluding LULUCF (% change from 1990)': df['Carbon dioxide (CO2) emissions (total) excluding LULUCF (% change from 1990)'].bfill(), 'Carbon dioxide (CO2) emissions (total) excluding LULUCF (Mt CO2e)': df['Carbon dioxide (CO2) emissions (total) excluding LULUCF (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Agriculture (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Agriculture (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Building (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Building (Energy) (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Fugitive Emissions (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Fugitive Emissions (Energy) (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Industrial Combustion (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Industrial Combustion (Energy) (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Industrial Processes (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Industrial Processes (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Power Industry (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Power Industry (Energy) (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) emissions from Transport (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Transport (Energy) (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Deforestation (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Deforestation (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Forest Land (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Forest Land (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Organic Soil (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Organic Soil (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Other Land (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Other Land (Mt CO2e)'].bfill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Total excluding non-tropical fires (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Total excluding non-tropical fires (Mt CO2e)'].bfill(), 'Combustible renewables and waste (% of total energy)': df['Combustible renewables and waste (% of total energy)'].bfill(), 'Domestic credit provided by financial sector (% of GDP)': df['Domestic credit provided by financial sector (% of GDP)'].bfill(), 'Electric power consumption (kWh per capita)': df['Electric power consumption (kWh per capita)'].bfill(), 'Electricity production from coal sources (% of total)': df['Electricity production from coal sources (% of total)'].bfill(), 'Electricity production from natural gas sources (% of total)': df['Electricity production from natural gas sources (% of total)'].bfill(), 'Electricity production from oil sources (% of total)': df['Electricity production from oil sources (% of total)'].bfill(), 'Electricity production from oil, gas and coal sources (% of total)': df['Electricity production from oil, gas and coal sources (% of total)'].bfill(), 'Electricity production from renewable sources, excluding hydroelectric (% of total)': df['Electricity production from renewable sources, excluding hydroelectric (% of total)'].bfill(), 'Electricity production from renewable sources, excluding hydroelectric (kWh)': df['Electricity production from renewable sources, excluding hydroelectric (kWh)'].bfill(), 'Energy imports, net (% of energy use)': df['Energy imports, net (% of energy use)'].bfill(), 'Energy use (kg of oil equivalent per capita)': df['Energy use (kg of oil equivalent per capita)'].bfill(), 'F-gases emissions from Industrial Processes (Mt CO2e)': df['F-gases emissions from Industrial Processes (Mt CO2e)'].bfill(), 'Fertility rate, total (births per woman)': df['Fertility rate, total (births per woman)'].bfill(), 'Fish species, threatened': df['Fish species, threatened'].bfill(), 'Forest area (sq. km)': df['Forest area (sq. km)'].bfill(), 'Fossil fuel energy consumption (% of total)': df['Fossil fuel energy consumption (% of total)'].bfill(), 'GDP (current US$)': df['GDP (current US$)'].bfill(), 'GDP growth (annual %)': df['GDP growth (annual %)'].bfill(), 'GDP per unit of energy use (PPP $ per kg of oil equivalent)': df['GDP per unit of energy use (PPP $ per kg of oil equivalent)'].bfill(), 'Gross capital formation (% of GDP)': df['Gross capital formation (% of GDP)'].bfill(), 'Industry (including construction), value added (% of GDP)': df['Industry (including construction), value added (% of GDP)'].bfill(), 'Inflation, GDP deflator (annual %)': df['Inflation, GDP deflator (annual %)'].bfill(), 'Investment in energy with private participation (current US$)': df['Investment in energy with private participation (current US$)'].bfill(), 'Level of water stress: freshwater withdrawal as a proportion of available freshwater resources': df['Level of water stress: freshwater withdrawal as a proportion of available freshwater resources'].bfill(), 'Life expectancy at birth, total (years)': df['Life expectancy at birth, total (years)'].bfill(), 'Mammal species, threatened': df['Mammal species, threatened'].bfill(), 'Marine protected areas (% of territorial waters)': df['Marine protected areas (% of territorial waters)'].bfill(), 'Merchandise trade (% of GDP)': df['Merchandise trade (% of GDP)'].bfill(), 'Methane (CH4) emissions (total) excluding LULUCF (Mt CO2e)': df['Methane (CH4) emissions (total) excluding LULUCF (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Agriculture (Mt CO2e)': df['Methane (CH4) emissions from Agriculture (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Building (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Building (Energy) (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Fugitive Emissions (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Fugitive Emissions (Energy) (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Industrial Combustion (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Industrial Combustion (Energy) (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Power Industry (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Power Industry (Energy) (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Transport (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Transport (Energy) (Mt CO2e)'].bfill(), 'Methane (CH4) emissions from Waste (Mt CO2e)': df['Methane (CH4) emissions from Waste (Mt CO2e)'].bfill(), 'Military expenditure (% of GDP)': df['Military expenditure (% of GDP)'].bfill(), 'Nitrous oxide (N2O) emissions (total) excluding LULUCF (Mt CO2e)': df['Nitrous oxide (N2O) emissions (total) excluding LULUCF (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Agriculture (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Agriculture (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Building (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Building (Energy) (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Fugitive Emissions (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Fugitive Emissions (Energy) (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Industrial Combustion (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Industrial Combustion (Energy) (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Industrial Processes (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Industrial Processes (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Power Industry (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Power Industry (Energy) (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Transport (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Transport (Energy) (Mt CO2e)'].bfill(), 'Nitrous oxide (N2O) emissions from Waste (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Waste (Mt CO2e)'].bfill(), 'PM2.5 air pollution, mean annual exposure (micrograms per cubic meter)': df['PM2.5 air pollution, mean annual exposure (micrograms per cubic meter)'].bfill(), 'PM2.5 air pollution, population exposed to levels exceeding WHO guideline value (% of total)': df['PM2.5 air pollution, population exposed to levels exceeding WHO guideline value (% of total)'].bfill(), 'PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-1 value (% of total)': df['PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-1 value (% of total)'].bfill(), 'PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-2 value (% of total)': df['PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-2 value (% of total)'].bfill(), 'Plant species (higher), threatened': df['Plant species (higher), threatened'].bfill(), 'Population density (people per sq. km of land area)': df['Population density (people per sq. km of land area)'].bfill(), 'Population growth (annual %)': df['Population growth (annual %)'].bfill(), 'Population, total': df['Population, total'].bfill(), 'Poverty headcount ratio at national poverty lines (% of population)': df['Poverty headcount ratio at national poverty lines (% of population)'].bfill(), 'Public private partnerships investment in energy (current US$)': df['Public private partnerships investment in energy (current US$)'].bfill(), 'Railways, goods transported (million ton-km)': df['Railways, goods transported (million ton-km)'].bfill(), 'Renewable electricity output (% of total electricity output)': df['Renewable electricity output (% of total electricity output)'].bfill(), 'Renewable energy consumption (% of total final energy consumption)': df['Renewable energy consumption (% of total final energy consumption)'].bfill(), 'Renewable internal freshwater resources per capita (cubic meters)': df['Renewable internal freshwater resources per capita (cubic meters)'].bfill(), 'Renewable internal freshwater resources, total (billion cubic meters)': df['Renewable internal freshwater resources, total (billion cubic meters)'].bfill(), 'Surface area (sq. km)': df['Surface area (sq. km)'].bfill(), 'Tax revenue (% of GDP)': df['Tax revenue (% of GDP)'].bfill(), 'Terrestrial and marine protected areas (% of total territorial area)': df['Terrestrial and marine protected areas (% of total territorial area)'].bfill(), 'Terrestrial protected areas (% of total land area)': df['Terrestrial protected areas (% of total land area)'].bfill(), 'Urban population growth (annual %)': df['Urban population growth (annual %)'].bfill()})
        # Replace gaps forward from the previous valid value in: 'Adjusted savings: energy depletion (% of GNI)', 'Adjusted savings: energy depletion (current US$)' and 91 other columns
        df = df.fillna({'Adjusted savings: energy depletion (% of GNI)': df['Adjusted savings: energy depletion (% of GNI)'].ffill(), 'Adjusted savings: energy depletion (current US$)': df['Adjusted savings: energy depletion (current US$)'].ffill(), 'Agriculture, forestry, and fishing, value added (% of GDP)': df['Agriculture, forestry, and fishing, value added (% of GDP)'].ffill(), 'Air transport, freight (million ton-km)': df['Air transport, freight (million ton-km)'].ffill(), 'Air transport, passengers carried': df['Air transport, passengers carried'].ffill(), 'Air transport, registered carrier departures worldwide': df['Air transport, registered carrier departures worldwide'].ffill(), 'Alternative and nuclear energy (% of total energy use)': df['Alternative and nuclear energy (% of total energy use)'].ffill(), 'Annual freshwater withdrawals, agriculture (% of total freshwater withdrawal)': df['Annual freshwater withdrawals, agriculture (% of total freshwater withdrawal)'].ffill(), 'Annual freshwater withdrawals, domestic (% of total freshwater withdrawal)': df['Annual freshwater withdrawals, domestic (% of total freshwater withdrawal)'].ffill(), 'Annual freshwater withdrawals, industry (% of total freshwater withdrawal)': df['Annual freshwater withdrawals, industry (% of total freshwater withdrawal)'].ffill(), 'Annual freshwater withdrawals, total (% of internal resources)': df['Annual freshwater withdrawals, total (% of internal resources)'].ffill(), 'Annual freshwater withdrawals, total (billion cubic meters)': df['Annual freshwater withdrawals, total (billion cubic meters)'].ffill(), 'Bird species, threatened': df['Bird species, threatened'].ffill(), 'Carbon dioxide (CO2) emissions (total) excluding LULUCF (% change from 1990)': df['Carbon dioxide (CO2) emissions (total) excluding LULUCF (% change from 1990)'].ffill(), 'Carbon dioxide (CO2) emissions (total) excluding LULUCF (Mt CO2e)': df['Carbon dioxide (CO2) emissions (total) excluding LULUCF (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Agriculture (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Agriculture (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Building (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Building (Energy) (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Fugitive Emissions (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Fugitive Emissions (Energy) (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Industrial Combustion (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Industrial Combustion (Energy) (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Industrial Processes (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Industrial Processes (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Power Industry (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Power Industry (Energy) (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) emissions from Transport (Energy) (Mt CO2e)': df['Carbon dioxide (CO2) emissions from Transport (Energy) (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Deforestation (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Deforestation (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Forest Land (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Forest Land (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Organic Soil (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Organic Soil (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Other Land (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Other Land (Mt CO2e)'].ffill(), 'Carbon dioxide (CO2) net fluxes from LULUCF - Total excluding non-tropical fires (Mt CO2e)': df['Carbon dioxide (CO2) net fluxes from LULUCF - Total excluding non-tropical fires (Mt CO2e)'].ffill(), 'Combustible renewables and waste (% of total energy)': df['Combustible renewables and waste (% of total energy)'].ffill(), 'Domestic credit provided by financial sector (% of GDP)': df['Domestic credit provided by financial sector (% of GDP)'].ffill(), 'Electric power consumption (kWh per capita)': df['Electric power consumption (kWh per capita)'].ffill(), 'Electricity production from coal sources (% of total)': df['Electricity production from coal sources (% of total)'].ffill(), 'Electricity production from natural gas sources (% of total)': df['Electricity production from natural gas sources (% of total)'].ffill(), 'Electricity production from oil sources (% of total)': df['Electricity production from oil sources (% of total)'].ffill(), 'Electricity production from oil, gas and coal sources (% of total)': df['Electricity production from oil, gas and coal sources (% of total)'].ffill(), 'Electricity production from renewable sources, excluding hydroelectric (% of total)': df['Electricity production from renewable sources, excluding hydroelectric (% of total)'].ffill(), 'Electricity production from renewable sources, excluding hydroelectric (kWh)': df['Electricity production from renewable sources, excluding hydroelectric (kWh)'].ffill(), 'Energy imports, net (% of energy use)': df['Energy imports, net (% of energy use)'].ffill(), 'Energy use (kg of oil equivalent per capita)': df['Energy use (kg of oil equivalent per capita)'].ffill(), 'F-gases emissions from Industrial Processes (Mt CO2e)': df['F-gases emissions from Industrial Processes (Mt CO2e)'].ffill(), 'Fertility rate, total (births per woman)': df['Fertility rate, total (births per woman)'].ffill(), 'Fish species, threatened': df['Fish species, threatened'].ffill(), 'Forest area (sq. km)': df['Forest area (sq. km)'].ffill(), 'Fossil fuel energy consumption (% of total)': df['Fossil fuel energy consumption (% of total)'].ffill(), 'GDP (current US$)': df['GDP (current US$)'].ffill(), 'GDP growth (annual %)': df['GDP growth (annual %)'].ffill(), 'GDP per unit of energy use (PPP $ per kg of oil equivalent)': df['GDP per unit of energy use (PPP $ per kg of oil equivalent)'].ffill(), 'Gross capital formation (% of GDP)': df['Gross capital formation (% of GDP)'].ffill(), 'Industry (including construction), value added (% of GDP)': df['Industry (including construction), value added (% of GDP)'].ffill(), 'Inflation, GDP deflator (annual %)': df['Inflation, GDP deflator (annual %)'].ffill(), 'Investment in energy with private participation (current US$)': df['Investment in energy with private participation (current US$)'].ffill(), 'Level of water stress: freshwater withdrawal as a proportion of available freshwater resources': df['Level of water stress: freshwater withdrawal as a proportion of available freshwater resources'].ffill(), 'Life expectancy at birth, total (years)': df['Life expectancy at birth, total (years)'].ffill(), 'Mammal species, threatened': df['Mammal species, threatened'].ffill(), 'Marine protected areas (% of territorial waters)': df['Marine protected areas (% of territorial waters)'].ffill(), 'Merchandise trade (% of GDP)': df['Merchandise trade (% of GDP)'].ffill(), 'Methane (CH4) emissions (total) excluding LULUCF (Mt CO2e)': df['Methane (CH4) emissions (total) excluding LULUCF (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Agriculture (Mt CO2e)': df['Methane (CH4) emissions from Agriculture (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Building (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Building (Energy) (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Fugitive Emissions (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Fugitive Emissions (Energy) (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Industrial Combustion (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Industrial Combustion (Energy) (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Power Industry (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Power Industry (Energy) (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Transport (Energy) (Mt CO2e)': df['Methane (CH4) emissions from Transport (Energy) (Mt CO2e)'].ffill(), 'Methane (CH4) emissions from Waste (Mt CO2e)': df['Methane (CH4) emissions from Waste (Mt CO2e)'].ffill(), 'Military expenditure (% of GDP)': df['Military expenditure (% of GDP)'].ffill(), 'Nitrous oxide (N2O) emissions (total) excluding LULUCF (Mt CO2e)': df['Nitrous oxide (N2O) emissions (total) excluding LULUCF (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Agriculture (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Agriculture (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Building (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Building (Energy) (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Fugitive Emissions (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Fugitive Emissions (Energy) (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Industrial Combustion (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Industrial Combustion (Energy) (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Industrial Processes (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Industrial Processes (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Power Industry (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Power Industry (Energy) (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Transport (Energy) (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Transport (Energy) (Mt CO2e)'].ffill(), 'Nitrous oxide (N2O) emissions from Waste (Mt CO2e)': df['Nitrous oxide (N2O) emissions from Waste (Mt CO2e)'].ffill(), 'PM2.5 air pollution, mean annual exposure (micrograms per cubic meter)': df['PM2.5 air pollution, mean annual exposure (micrograms per cubic meter)'].ffill(), 'PM2.5 air pollution, population exposed to levels exceeding WHO guideline value (% of total)': df['PM2.5 air pollution, population exposed to levels exceeding WHO guideline value (% of total)'].ffill(), 'PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-1 value (% of total)': df['PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-1 value (% of total)'].ffill(), 'PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-2 value (% of total)': df['PM2.5 pollution, population exposed to levels exceeding WHO Interim Target-2 value (% of total)'].ffill(), 'Plant species (higher), threatened': df['Plant species (higher), threatened'].ffill(), 'Population density (people per sq. km of land area)': df['Population density (people per sq. km of land area)'].ffill(), 'Population growth (annual %)': df['Population growth (annual %)'].ffill(), 'Population, total': df['Population, total'].ffill(), 'Poverty headcount ratio at national poverty lines (% of population)': df['Poverty headcount ratio at national poverty lines (% of population)'].ffill(), 'Public private partnerships investment in energy (current US$)': df['Public private partnerships investment in energy (current US$)'].ffill(), 'Railways, goods transported (million ton-km)': df['Railways, goods transported (million ton-km)'].ffill(), 'Renewable electricity output (% of total electricity output)': df['Renewable electricity output (% of total electricity output)'].ffill(), 'Renewable energy consumption (% of total final energy consumption)': df['Renewable energy consumption (% of total final energy consumption)'].ffill(), 'Renewable internal freshwater resources per capita (cubic meters)': df['Renewable internal freshwater resources per capita (cubic meters)'].ffill(), 'Renewable internal freshwater resources, total (billion cubic meters)': df['Renewable internal freshwater resources, total (billion cubic meters)'].ffill(), 'Surface area (sq. km)': df['Surface area (sq. km)'].ffill(), 'Tax revenue (% of GDP)': df['Tax revenue (% of GDP)'].ffill(), 'Terrestrial and marine protected areas (% of total territorial area)': df['Terrestrial and marine protected areas (% of total territorial area)'].ffill(), 'Terrestrial protected areas (% of total land area)': df['Terrestrial protected areas (% of total land area)'].ffill(), 'Urban population growth (annual %)': df['Urban population growth (annual %)'].ffill()})
        return df

    def summarize_data(self, df: pd.DataFrame, config: ModelConfig) -> dict:
        """
        Generate comprehensive data summary with visualizations.

        Parameters:
            df: Input DataFrame
            config: Model configuration

        Returns:
            Dictionary containing:
            - stats: Basic statistics
            - missing: Missing value analysis
            - plots: Dictionary of matplotlib figures
        """
        summary = {
            'stats': df.describe(include='all').T.round(2),
            'missing': df.isna().sum(),
            'plots': {}
        }

        num_cols = [col for col in df.select_dtypes(include=['number']).columns if df[col].nunique() > 1]

        if num_cols:
            summary['plots']['distributions'] = self._plot_distributions(df, num_cols)
    
        # Fix: Only plot missing values if there are any
        missing_values = df.isna().sum()
        if missing_values.any():
            summary['plots']['missing_values'] = self._plot_missing_values(df)
    
        if len(num_cols) > 1:
            summary['plots']['correlation'] = self._plot_correlation(df, num_cols)
    
        if config.time_column in df.columns and config.target_column in df.columns:
            summary['plots']['time_series'] = self._plot_time_series(df, config)

        return summary

    def _plot_distributions(self, df: pd.DataFrame, num_cols: list) -> plt.Figure:
        fig, axes = plt.subplots(nrows=len(num_cols), ncols=1, figsize=(10, 3 * len(num_cols)))
        fig.suptitle('Numerical Feature Distributions', y=1.02)

        if len(num_cols) == 1:
            axes = [axes]

        for ax, col in zip(axes, num_cols):
            df[col].plot(kind='hist', ax=ax, bins=30, alpha=0.7)

            try:
                df[col].plot(kind='kde', ax=ax, secondary_y=True)
            except np.linalg.LinAlgError:
                ax.text(0.5, 0.5, 'KDE failed (Singular data)', transform=ax.transAxes,
                        ha='center', va='center', fontsize=10, color='red')

            ax.set_title(f'Distribution of {col}')
            ax.grid(True)

        plt.tight_layout()
        return fig


    def _plot_missing_values(self, df: pd.DataFrame) -> plt.Figure:
        fig = plt.figure(figsize=(10, 6))
        missing_pct = (df.isna().mean() * 100).sort_values(ascending=False)
        missing_pct[missing_pct > 0].plot(kind='bar', ax=plt.gca())
        plt.title('Percentage of Missing Values by Column')
        plt.ylabel('% Missing')
        plt.xticks(rotation=45)
        plt.grid(True)
        plt.tight_layout()
        return fig


    def _plot_correlation(self, df: pd.DataFrame, num_cols: list) -> plt.Figure:
        fig = plt.figure(figsize=(12, 8))
        corr = df[num_cols].corr()
        plt.imshow(corr, cmap='coolwarm', vmin=-1, vmax=1)
        plt.colorbar()
        plt.xticks(range(len(corr.columns)), corr.columns, rotation=90)
        plt.yticks(range(len(corr.columns)), corr.columns)
        plt.title('Feature Correlation Heatmap')
        return fig


    def _plot_time_series(self, df: pd.DataFrame, config: ModelConfig) -> plt.Figure:
        fig = plt.figure(figsize=(12, 6))
        plt.plot(df[config.time_column], df[config.target_column])
        plt.title(f'{config.target_column} over Time')
        plt.xlabel(config.time_column)
        plt.ylabel(config.target_column)
        plt.grid(True)
        return fig

    def create_target_index(df: pd.DataFrame, config: ModelConfig) -> pd.DataFrame:
        """Create target variable from raw features"""
        # Reshape data if needed (for wide format)
        if df.columns.str.contains('Series Name').any():
            df = df.melt(
                id_vars=['Series Name'],
                var_name=config.time_column,
                value_name='Value'
            )
            df[config.time_column] = (
                df[config.time_column]
                .str.extract(r'(\d{4})', expand=False)
                .dropna()
                .astype(int)
            )
            df['Value'] = pd.to_numeric(df['Value'], errors='coerce')
            df = df.pivot_table(
                index=config.time_column,
                columns='Series Name',
                values='Value',
                aggfunc='first'
            )
            df = df.reset_index().rename(columns={'index': config.time_column})
    
        # Fill missing values
        for col in df.columns:
            if col != config.time_column:
                df[col] = df[col].bfill().ffill()
    
        # Calculate target variable (example implementation)
        df[config.target_column] = calculate_target_variable(df)
    
        return df

    def calculate_target_variable(df: pd.DataFrame) -> pd.Series:
        """Example implementation for target variable calculation"""
        # Replace with your actual target calculation logic
        return (
            df.get('Feature1', 0) +
            df.get('Feature2', 0) * 0.5 -
            df.get('Feature3', 0) * 2
        )

    def plot_target_variable(df: pd.DataFrame, config: ModelConfig):
        """Plot target variable over time"""
        plt.figure(figsize=(10, 6))
        plt.plot(df[config.time_column], df[config.target_column], 
                 marker='o', linestyle='-')
        plt.title(f'{config.target_column} Over Time')
        plt.xlabel(config.time_column)
        plt.ylabel(config.target_column)
        plt.grid(True)
        plt.tight_layout()
        plt.show()

