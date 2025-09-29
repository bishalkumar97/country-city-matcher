import React, { useState } from "react";
import { container, button, buttonActive, buttonMatched, buttonWrong, sectionTitle, mainTitle, refreshButton } from "./styles";

// Country-city mapping data
const data = [
  { country: "India", city: "New Delhi" },
  { country: "USA", city: "New York" },
  { country: "France", city: "Paris" },
  { country: "Japan", city: "Tokyo" },
];

// Utility to shuffle an array
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}


export default function App() {
  const [countries, setCountries] = useState(() => shuffle(data.map(item => item.country)));
  const [cities, setCities] = useState(() => shuffle(data.map(item => item.city)));
  const [selected, setSelected] = useState({ side: null, index: null });
  const [buttonColors, setButtonColors] = useState({
    countries: Array(countries.length).fill("white"),
    cities: Array(cities.length).fill("white"),
  });

  // Refresh and shuffle both sides
  const handleRefresh = () => {
    setCountries(shuffle(data.map(item => item.country)));
    setCities(shuffle(data.map(item => item.city)));
    setSelected({ side: null, index: null });
    setButtonColors({
      countries: Array(data.length).fill("white"),
      cities: Array(data.length).fill("white"),
    });
  };

  // Button click handler
  const handleSelect = (side, idx) => {
    if (!selected.side) {
      // First pick, turn blue
      const update = { ...buttonColors };
      if (side === "country") update.countries[idx] = "blue";
      else update.cities[idx] = "blue";
      setButtonColors(update);
      setSelected({ side, index: idx });
    } else if (selected.side !== side) {
      // Second pick, check matching
      const firstIdx = selected.index;
      const firstSide = selected.side;
      let country, city;
      if (firstSide === "country") {
        country = countries[firstIdx];
        city = cities[idx];
      } else {
        country = countries[idx];
        city = cities[firstIdx];
      }
      const isMatch = data.some(item => item.country === country && item.city === city);
      const update = { ...buttonColors };
      const color = isMatch ? "green" : "red";
      if (firstSide === "country") {
        update.countries[firstIdx] = color;
        update.cities[idx] = color;
      } else {
        update.countries[idx] = color;
        update.cities[firstIdx] = color;
      }
      setButtonColors(update);
      setSelected({ side: null, index: null });
    }
  };

  // Helper to get style object
  const getBtnStyle = (color) => {
    if (color === "blue") return { ...button, ...buttonActive };
    if (color === "green") return { ...button, ...buttonMatched };
    if (color === "red") return { ...button, ...buttonWrong };
    return button;
  };

  return (
    <div style={container}>
      <div style={mainTitle}>Country - City Matcher</div>
      <button style={refreshButton} onClick={handleRefresh}>Refresh / Shuffle</button>
      <div style={{ display: "flex", gap: 40 }}>
        <div>
          <div style={sectionTitle}>Countries</div>
          {countries.map((country, idx) => (
            <button
              key={country}
              onClick={() => handleSelect("country", idx)}
              style={getBtnStyle(buttonColors.countries[idx])}
              disabled={buttonColors.countries[idx] !== "white"}
            >
              {country}
            </button>
          ))}
        </div>
        <div>
          <div style={sectionTitle}>Cities</div>
          {cities.map((city, idx) => (
            <button
              key={city}
              onClick={() => handleSelect("city", idx)}
              style={getBtnStyle(buttonColors.cities[idx])}
              disabled={buttonColors.cities[idx] !== "white"}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
