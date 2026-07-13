from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, '..', 'data')

@app.route('/api/data')
def get_data():
    try:
        # Load files
        df = pd.read_csv(os.path.join(DATA_DIR, 'processed_brent_data.csv'))
        events_df = pd.read_csv(os.path.join(DATA_DIR, 'events.csv'))
        
        # 1. Clean empty rows
        df = df.dropna(subset=['Date', 'Price'])
        events_df = events_df.dropna(subset=['Date', 'Event'])

        # 2. Force exact Column Names (React depends on these)
        # We lowercase everything first, then rename to Capitalized
        df.columns = [c.lower() for c in df.columns]
        df = df.rename(columns={'date': 'Date', 'price': 'Price'})

        events_df.columns = [c.lower() for c in events_df.columns]
        events_df = events_df.rename(columns={'date': 'Date', 'event': 'Event', 'category': 'Category'})

        # 3. Convert Dates to string to ensure JSON compatibility
        df['Date'] = df['Date'].astype(str)
        events_df['Date'] = events_df['Date'].astype(str)

        # DEBUG: Print first row to terminal
        print("Data Sample:", df.iloc[0].to_dict())

        return jsonify({
            "prices": df.to_dict(orient='records'),
            "events": events_df.to_dict(orient='records'),
            "change_point": "2014-11-13" 
        })
    except Exception as e:
        print(f"ERROR: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)