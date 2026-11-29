# Weather App

A mobile weather application developed using **React Native and Expo** that displays weather information based on the user's selected location.

This project was developed as a hands-on learning experience to practice React Native development, API integration, state management, and reusable component development.

## Screenshots

## Screenshots

<table>
  <tr>
    <td><img src="./assets/images/image_1.jpeg" width="120"></td>
    <td><img src="./assets/images/image_2.jpeg" width="120"></td>
  </tr>
  <tr>
    <td><img src="./assets/images/image_3.jpeg" width="120"></td>
    <td><img src="./assets/images/image_4.jpeg" width="120"></td>
  </tr>
</table>

## Features

- **Location-Based Weather:** Fetch weather information based on the selected city.
- **Current Weather:** Display current weather conditions and temperature.
- **Hourly Forecast:** View hourly weather forecasts.
- **Weekly Forecast:** Explore upcoming weather conditions throughout the week.
- **Date Selection:** View weather information for yesterday, today, and tomorrow.
- **Temperature Units:** Switch between Celsius (°C) and Fahrenheit (°F).
- **Weather Statistics:** Display humidity, wind speed, feels-like temperature, and other weather details.
- **Dynamic Weather Icons:** Display icons based on weather conditions.
- **Reusable Components:** Organized and maintainable component structure.

## APIs

The application uses the free [Open-Meteo API](https://open-meteo.com/) to retrieve weather information.

- **Geocoding API:** Converts selected city names into latitude and longitude coordinates.
- **Weather Forecast API:** Retrieves current, hourly, and daily weather data based on geographic coordinates.

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd WeatherApp
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npx expo start
   ```

5. Scan the QR code using Expo Go to run the application.
