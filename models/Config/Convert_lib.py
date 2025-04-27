import nbformat
from pathlib import Path
import re


def convert_notebook(notebook_path, output_path):
    """Convert notebook to properly formatted Python class"""
    with open(notebook_path) as f:
        nb = nbformat.read(f, as_version=4)
    
    class_code = []
    for cell in nb.cells:
        if cell.cell_type == 'code':
            source = cell.source
            # Check for export tag in comment
            if '# %% [code] {"tags":["export"]}' in source:
                # Remove all notebook metadata comments
                source = '\n'.join([line for line in source.split('\n') 
                                  if not line.strip().startswith('# %%')])
                # Remove any existing class definitions
                source = re.sub(r'^class \w+:', '', source, flags=re.M)
                class_code.append(source.strip())
    
    # Generate output class
    class_name = output_path.stem.capitalize() + "Tools"
    header = f'''"""
Auto-generated from {notebook_path}
DO NOT EDIT MANUALLY
"""
from Config.base_config import ModelConfig
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

class {class_name}:
    """Tools for {output_path.stem.replace('_', ' ')}"""
'''
    
    with open(output_path, 'w') as f:
        f.write(header + '\n')
        if class_code:
            # Add proper indentation to all methods
            for code_block in class_code:
                indented_code = '\n'.join(['    ' + line if line.strip() else line 
                                         for line in code_block.split('\n')])
                f.write(indented_code + '\n\n')
        else:
            f.write('    pass  # No exported code found\n')
# Conversion pipeline
LIB_DIR = Path("Lib")
LIB_DIR.mkdir(exist_ok=True)

notebooks_to_convert = [
    ("1_data_exploration.ipynb", "exploration.py"),
    ("2_data_verification.ipynb", "verification.py"),
    ("3_data_preparation.ipynb", "preparation.py"),
    ("4_data_feature_engineering.ipynb", "feature_engineering.py"),
    ("5_model_training.ipynb", "training.py"),
    ("6_model_evaluation.ipynb", "evaluation.py"),
    ("7_model_tuning.ipynb", "tuning.py"),
    ("8_data_forecast.ipynb", "forecast.py"),
    ("9_deployment.ipynb", "deployment.py"),  
]

for nb_name, py_name in notebooks_to_convert:
    nb_path = Path("Util") / nb_name
    py_path = LIB_DIR / py_name
    if nb_path.exists():
        convert_notebook(nb_path, py_path)
        print(f"Successfully converted {nb_path} to {py_path}")
    else:
        print(f"Warning: Notebook not found - {nb_path}")