import pandas as pd
import numpy as np

def prepare_data(file_path):
    # Load data
    df = pd.read_csv(file_path)
    
    # Convert Date
    df['Date'] = pd.to_datetime(df['Date'])
    df = df.sort_values('Date')
    
    # Check for missing values
    df['Price'] = df['Price'].interpolate(method='linear')
    
    # Calculate Log Returns (better for stationarity)
    df['Log_Price'] = np.log(df['Price'])
    
    return df

if __name__ == "__main__":
    # Test loading
    data = prepare_data('data/BrentPrice_Index.csv')
    print(data.head())