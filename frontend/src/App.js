import React, { useState } from 'react';
import axios from 'axios';
import WeatherCard from './WeatherCard';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await axios.get(`http://192.168.1.41:5000/weather?city=${city}`);
      setWeather(response.data);
    } catch (err) {
      setError('City not found. Please check the spelling and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') fetchWeather();
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1>Weather Dashboard</h1>
        <p>Enter any city to get live weather data</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="e.g. Mumbai, Tokyo, London..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={fetchWeather} disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;