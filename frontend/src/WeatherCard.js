import React from 'react';
import './WeatherCard.css';

function getWeatherDescription(code) {
  if (code === 0) return 'Clear sky';
  if (code <= 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code <= 49) return 'Foggy';
  if (code <= 59) return 'Drizzle';
  if (code <= 69) return 'Rainy';
  if (code <= 79) return 'Snowy';
  if (code <= 82) return 'Rain showers';
  if (code <= 99) return 'Thunderstorm';
  return 'Unknown';
}

function getWeatherEmoji(code) {
  if (code === 0) return '☀️';
  if (code <= 2) return '⛅';
  if (code === 3) return '☁️';
  if (code <= 49) return '🌫️';
  if (code <= 69) return '🌧️';
  if (code <= 79) return '❄️';
  if (code <= 82) return '🌦️';
  if (code <= 99) return '⛈️';
  return '🌡️';
}

function WeatherCard({ data }) {
  const description = getWeatherDescription(data.weatherCode);
  const emoji = getWeatherEmoji(data.weatherCode);

  return (
    <div className="weather-card">
      <div className="card-header">
        <div className="city-name">{data.city}, {data.country}</div>
        <div className="weather-emoji">{emoji}</div>
      </div>

      <div className="temperature">
        {Math.round(data.temperature)}°C
      </div>

      <div className="description">{description}</div>

      <div className="stats-grid">
        <div className="stat">
          <div className="stat-label">Humidity</div>
          <div className="stat-value">{data.humidity}%</div>
        </div>
        <div className="stat">
          <div className="stat-label">Wind Speed</div>
          <div className="stat-value">{data.windSpeed} km/h</div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;