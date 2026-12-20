# Dynamic Weather App

A responsive weather application that changes its background video based on the current weather and time of day (day/night). 

## Features
- Search for weather by city name (Geocoding API).
- Displays temperature, humidity, weather description, and local time.
- Dynamic background videos (`sunny`, `clearNight`, `rainy`, `snow`) that match the current weather and day/night cycle.
- Responsive layout for both mobile phones and large screens.

## Setup Instructions
1. Clone this repository.
2. Create a free API key at [OpenWeatherMap](https://openweathermap.org/).
3. Rename `config.example.js` to `config.js`.
4. Add your API key inside `config.js`:
   ```js
   export const apiKey = "YOUR_API_KEY_HERE";