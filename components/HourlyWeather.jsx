import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const getWeatherInfo = (code) => {
  if (code === 0) return { icon: "sunny", color: "#FFD166" };
  if ([1, 2].includes(code)) return { icon: "partly-sunny", color: "#FFD166" };
  if (code === 3) return { icon: "cloudy", color: "#94A3B8" };
  if ([45, 48].includes(code)) return { icon: "cloud", color: "#94A3B8" };
  if ([51, 53, 55, 56, 57].includes(code))
    return { icon: "rainy", color: "#60A5FA" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { icon: "rainy", color: "#60A5FA" };
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { icon: "snow", color: "#BAE6FD" };
  if ([95, 96, 99].includes(code))
    return { icon: "thunderstorm", color: "#A78BFA" };

  return { icon: "cloud-outline", color: "#94A3B8" };
};

export default function HourlyWeather({
  latitude,
  longitude,
  date = "Today",
  temperatureUnit = "C",
}) {
  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (latitude == null || longitude == null) {
      setHourlyData([]);
      return;
    }

    const controller = new AbortController();

    const fetchHourlyWeather = async () => {
      try {
        setLoading(true);
        setError("");

        const unit = temperatureUnit === "F" ? "fahrenheit" : "celsius";

        const url =
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
          `&longitude=${longitude}` +
          `&hourly=temperature_2m,weather_code,precipitation_probability` +
          `&temperature_unit=${unit}` +
          `&timezone=auto&past_days=1&forecast_days=2`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch hourly weather");
        }

        const data = await response.json();

        const today = new Date();
        const targetDate = new Date(today);

        if (date === "Yesterday") targetDate.setDate(today.getDate() - 1);
        if (date === "Tomorrow") targetDate.setDate(today.getDate() + 1);

        const dateString = [
          targetDate.getFullYear(),
          String(targetDate.getMonth() + 1).padStart(2, "0"),
          String(targetDate.getDate()).padStart(2, "0"),
        ].join("-");

        const filteredHours = data.hourly.time
          .map((time, index) => ({
            time,
            temperature: data.hourly.temperature_2m[index],
            code: data.hourly.weather_code[index],
            precipitation: data.hourly.precipitation_probability[index],
          }))
          .filter((item) => item.time.startsWith(dateString));

        setHourlyData(filteredHours);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load hourly weather.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchHourlyWeather();

    return () => controller.abort();
  }, [latitude, longitude, date, temperatureUnit]);

  const formatHour = (time) => {
    const hour = Number(time.split("T")[1].split(":")[0]);

    if (hour === 0) return "12 AM";
    if (hour === 12) return "12 PM";

    return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hourly forecast</Text>

      {loading ? (
        <ActivityIndicator size="small" color="#60A5FA" style={styles.loader} />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : !latitude || !longitude ? (
        <Text style={styles.message}>
          Select a location to see hourly weather.
        </Text>
      ) : hourlyData.length === 0 ? (
        <Text style={styles.message}>No hourly data available.</Text>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hourlyList}
        >
          {hourlyData.map((item) => {
            const weather = getWeatherInfo(item.code);

            return (
              <View key={item.time} style={styles.hourCard}>
                <Text style={styles.hour}>{formatHour(item.time)}</Text>

                <Ionicons
                  name={weather.icon}
                  size={27}
                  color={weather.color}
                  style={styles.icon}
                />

                <Text style={styles.temperature}>
                  {Math.round(item.temperature)}°
                </Text>

                <View style={styles.rainContainer}>
                  <Ionicons name="water" size={12} color="#60A5FA" />
                  <Text style={styles.rain}>{item.precipitation ?? 0}%</Text>
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  hourlyList: {
    gap: 12,
    paddingBottom: 8,
  },
  hourCard: {
    backgroundColor: "rgba(255,255,255,0.10)",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 13,
    alignItems: "center",
    minWidth: 76,
    gap: 12,
  },
  hour: {
    color: "#CBD5E1",
    fontSize: 12,
    fontWeight: "600",
  },
  icon: {
    marginVertical: 3,
  },
  temperature: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },
  rainContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  rain: {
    color: "#93C5FD",
    fontSize: 11,
  },
  loader: {
    margin: 25,
  },
  message: {
    color: "#94A3B8",
    paddingVertical: 15,
    fontSize: 13,
  },
});
