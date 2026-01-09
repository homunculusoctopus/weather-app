import { useState } from "react";
import "./App.css";

const API_KEY = "Yeb84487a5ef50834eae67493bf37bef7";

function App() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [weather, setWeather] = useState("");

  async function fetchWeather() {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
    );
    const data = await res.json();

    setTemp(Math.round(data.main.temp - 273.15));
    setWeather(data.weather[0].main);
  }

  return (
    <div className={`app ${weather}`}>
      <div className="card">
        <h2>Weather App</h2>

        <input
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={fetchWeather}>Get Weather</button>

        {temp !== null && (
          <>
            <h3>{city}</h3>
            <h1>{temp}°C</h1>
            <p>{weather}</p>
          </>
        )}
      </div>

      {weather === "Clear" && <Sunny />}
      {["Rain", "Drizzle", "Thunderstorm"].includes(weather) && <Rainy />}
      {weather === "Clouds" && <Cloudy />}
      {weather === "Snow" && <Snowy />}
    </div>
  );
}

/* ------------ SCENES ------------ */

function Sunny() {
  return (
    <div className="sun">
      <div className="face">
        <span className="eye"></span>
        <span className="eye"></span>
        <div className="smile"></div>
      </div>
      {[...Array(12)].map((_, i) => (
        <div className="ray" key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
      ))}
    </div>
  );
}

function Rainy() {
  return (
    <>
      {[...Array(3)].map((_, i) => (
        <div className="cloud" key={i} style={{ left: `${100 + i * 250}px` }}>
          <div className="sad-face"></div>
        </div>
      ))}
      {[...Array(120)].map((_, i) => (
        <div className="raindrop" key={i} style={{ left: `${Math.random() * 100}%` }} />
      ))}
    </>
  );
}

function Cloudy() {
  return [...Array(10)].map((_, i) => (
    <div
      className="cloudy-cloud"
      key={i}
      style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
    />
  ));
}

function Snowy() {
  return [...Array(150)].map((_, i) => (
    <div className="snowflake" key={i} style={{ left: `${Math.random() * 100}%` }} />
  ));
}

export default App;
