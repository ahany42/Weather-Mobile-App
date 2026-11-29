import { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import theme from "../styles/theme";
import globalStyles from "../styles/global";
import Loader from "./Loader";

const getWeatherInfo = (code) => {
  if (code === 0)
    return { label: "Sunny", icon: "sunny", color: "#FFD166" };

  if ([1, 2].includes(code))
    return { label: "Partly Cloudy", icon: "partly-sunny", color: "#F6C85F" };

  if (code === 3)
    return { label: "Cloudy", icon: "cloudy", color: "#CBD5E1" };

  if ([45, 48].includes(code))
    return { label: "Foggy", icon: "cloud", color: "#B0BEC5" };

  if ([51, 53, 55, 56, 57].includes(code))
    return { label: "Drizzle", icon: "rainy", color: "#063977" };

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { label: "Rainy", icon: "rainy", color: "#063977" };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { label: "Snowy", icon: "snow", color: "#A5F3FC" };

  if ([95, 96, 99].includes(code))
    return { label: "Thunderstorm", icon: "thunderstorm", color: "#C4B5FD" };

  return { label: "Unknown", icon: "cloud-outline", color: "#CBD5E1" };
};

const Banner = ({ latitude, longitude, date, selectedUnit = "C" }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (latitude == null || longitude == null) {
      setWeather(null);
      return;
    }

    let active = true;

    const fetchWeather = async () => {
      try {
        setLoading(true);
        setWeather(null);

        const selectedDate = new Date();

        if (date === "Yesterday") {
          selectedDate.setDate(selectedDate.getDate() - 1);
        } else if (date === "Tomorrow") {
          selectedDate.setDate(selectedDate.getDate() + 1);
        }

        const formattedDate = [
          selectedDate.getFullYear(),
          String(selectedDate.getMonth() + 1).padStart(2, "0"),
          String(selectedDate.getDate()).padStart(2, "0"),
        ].join("-");

        const baseUrl =
          date === "Yesterday"
            ? "https://historical-forecast-api.open-meteo.com/v1/forecast"
            : "https://api.open-meteo.com/v1/forecast";

        const url =
          `${baseUrl}?latitude=${latitude}` +
          `&longitude=${longitude}` +
          `&start_date=${formattedDate}` +
          `&end_date=${formattedDate}` +
          `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
          `&hourly=temperature_2m,weather_code` +
          `&timezone=auto`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Weather request failed");
        }

        const result = await response.json();

        if (!active) return;

        const toUnit = (value) =>
          selectedUnit === "F" ? (value * 9) / 5 + 32 : value;

        let temperature;
        let weatherCode;

        if (date === "Today") {
          // Use current hourly time for today's banner.
          const currentHour = new Intl.DateTimeFormat("en-GB", {
            timeZone: result.timezone,
            hour: "2-digit",
            hourCycle: "h23",
          }).format(new Date());

          const targetTime = `${formattedDate}T${currentHour}:00`;

          let index = result.hourly.time.indexOf(targetTime);

          if (index === -1) {
            index = result.hourly.time.findIndex((time) =>
              time.startsWith(formattedDate),
            );
          }

          if (index === -1) {
            throw new Error("Today's weather unavailable");
          }

          temperature = result.hourly.temperature_2m[index];
          weatherCode = result.hourly.weather_code[index];
        } else {
          // Yesterday or tomorrow: use the same local hour.
          const currentHour = new Intl.DateTimeFormat("en-GB", {
            timeZone: result.timezone,
            hour: "2-digit",
            hourCycle: "h23",
          }).format(new Date());

          const targetTime = `${formattedDate}T${currentHour}:00`;

          let index = result.hourly.time.indexOf(targetTime);

          if (index === -1) {
            index = result.hourly.time.findIndex((time) =>
              time.startsWith(formattedDate),
            );
          }

          if (index === -1) {
            throw new Error("Selected weather hour unavailable");
          }

          temperature = result.hourly.temperature_2m[index];
          weatherCode = result.hourly.weather_code[index];
        }

        const high = result.daily.temperature_2m_max[0];
        const low = result.daily.temperature_2m_min[0];

        if (
          temperature == null ||
          weatherCode == null ||
          high == null ||
          low == null
        ) {
          throw new Error("Weather values unavailable");
        }

        setWeather({
          temperature: toUnit(temperature),
          condition: getWeatherInfo(weatherCode),
          high: toUnit(high),
          low: toUnit(low),
        });
      } catch (error) {
        if (active) {
          console.error("Banner weather error:", error);
          setWeather(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchWeather();

    return () => {
      active = false;
    };
  }, [latitude, longitude, date, selectedUnit]);

  if (latitude == null || longitude == null) {
    return (
      <Text style={styles.message}>Search for a city to see its weather</Text>
    );
  }

  if (loading && !weather) {
    return <Loader message="Loading weather..." />;
  }

  if (!weather) {
    return <Text style={styles.message}>Weather unavailable</Text>;
  }

  return (
    <>
      <View style={styles.weather}>
        <Ionicons
          name={weather.condition.icon}
          size={60}
          color={weather.condition.color}
        />
        <Text style={styles.weatherCondition}>{weather.condition.label}</Text>
      </View>

      <View style={styles.temperature}>
        <Text style={styles.temperatureText}>
          {Math.round(weather.temperature)}
        </Text>
        <Text style={styles.degree}>°{selectedUnit}</Text>
      </View>

      <Text style={styles.temps}>
        Low {Math.round(weather.low)}°  High {Math.round(weather.high)}°
      </Text>
    </>
  );
};

const styles = StyleSheet.create({
  weather: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  weatherCondition: {
    ...globalStyles.title,
  },
  temperature: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  temperatureText: {
    color: theme.colors.text,
    fontSize: theme.fontSizes.temperature,
  },
  degree: {
    color: theme.colors.text,
    fontSize: 50,
    marginTop: 5,
  },
  temps: {
    color: theme.colors.text,
    fontSize: 15,
  },
  message: {
    color: theme.colors.text,
    paddingVertical: 15,
  },
});

export default Banner;
