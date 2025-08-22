import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "cec461b5b426c61fe484bf780b96c081"; // ✅ use your key

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(response.data);
      setError("");
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("City not found! Try again.");
      } else {
        setError("Something went wrong. Please try again.");
      }
      setWeather(null);
    }
  };

  return (
    <div className="app">
      <h1>🌤 Weather Dashboard</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-container">
          {/* City + Temperature */}
          <div className="weather-main">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <h3>{Math.round(weather.main.temp)}°C</h3>
            <p>{weather.weather[0].description}</p>
          </div>

          {/* Details in blocks */}
          <div className="weather-details">
            <div className="block">
              <h4>💧 Humidity</h4>
              <p>{weather.main.humidity}%</p>
            </div>
            <div className="block">
              <h4>🌬️ Wind</h4>
              <p>{weather.wind.speed} m/s</p>
            </div>
            <div className="block">
              <h4>🌍 Coordinates</h4>
              <p>Lat: {weather.coord.lat}</p>
              <p>Lon: {weather.coord.lon}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
