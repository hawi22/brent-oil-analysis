import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, 
  CartesianGrid, ReferenceLine, ResponsiveContainer, Legend 
} from 'recharts';

function App() {
  const [data, setData] = useState([]);
  const [events, setEvents] = useState([]);
  const [changePoint, setChangePoint] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/data')
      .then(res => {
        // Check if the data exists before setting it
        if (res.data.error) {
          setError(res.data.error);
        } else {
          setData(res.data.prices || []);
          setEvents(res.data.events || []);
          setChangePoint(res.data.change_point || "");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setError("Could not connect to the Backend server. Make sure Flask is running on port 5000.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{padding: '50px'}}>Loading Birhan Energies Dashboard...</div>;
  
  if (error) return (
    <div style={{padding: '50px', color: 'red'}}>
      <h2>Backend Error</h2>
      <p>{error}</p>
      <p>Check if <b>data/processed_brent_data.csv</b> and <b>data/events.csv</b> exist.</p>
    </div>
  );

  return (
    <div style={{ padding: '40px', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50' }}>Birhan Energies: Brent Oil Market Analysis</h1>
        <p style={{ color: '#7f8c8d' }}>Interactive visualization of price structural breaks and geopolitical events.</p>
      </header>

      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3>Historical Price Trend & Detected Change Point</h3>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="Date" tick={{fontSize: 12}} minTickGap={50} />
              <YAxis label={{ value: 'USD', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Line name="Brent Price" type="monotone" dataKey="Price" stroke="#27ae60" dot={false} strokeWidth={2} />
              {changePoint && (
                <ReferenceLine x={changePoint} stroke="red" strokeDasharray="5 5" label={{ value: 'Structural Break', fill: 'red' }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Key Geopolitical Events Overlay</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '10px' }}>Date</th>
              <th style={{ padding: '10px' }}>Event</th>
              <th style={{ padding: '10px' }}>Category</th>
            </tr>
          </thead>
          <tbody>
            {/* Added a safety check here using optional chaining or logical AND */}
            {events && events.length > 0 ? (
              events.map((ev, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px' }}>{ev.Date}</td>
                  <td style={{ padding: '10px' }}>{ev.Event}</td>
                  <td style={{ padding: '10px' }}>{ev.Category}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="3" style={{padding: '10px'}}>No events found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;