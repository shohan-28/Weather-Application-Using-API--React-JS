import React, { useEffect, useState } from "react";

function Weather() {
  const [city, setCity] = useState("Dhaka");     // ডিফল্ট শহর
  const [weather, setWeather] = useState(null);  // weather data রাখার জায়গা
  const [error, setError] = useState(null);      // error থাকলে দেখানোর জন্য

  const API_KEY = "14339234768b3fe8069ba37993637eb8";

  useEffect(() => {
    if (!city) return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
      .then((res) => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setError(null);
      })
      .catch((err) => {
        setWeather(null);
        setError(err.message);
      });
  }, [city]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", color: "#333" }}>
      <h2>🌤️ Simple Weather App</h2>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        style={{
          padding: "10px 14px",
          borderRadius: "8px",
          border: "1px solid gray",
          marginTop: "10px",
          fontSize: "16px",
        }}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather ? (
        <div style={{ marginTop: "20px" }}>
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p>🌡️ Temperature: {weather.main.temp}°C</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
          <p>☁️ Condition: {weather.weather[0].description}</p>
        </div>
      ) : (
        !error && <p>Loading...</p>
      )}
    </div>
  );
}

export default Weather;
