import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";

const getWeatherIcon = (code) => {
  if (code === 0) return { type: "sun", color: "#FFD166" };

  if ([1, 2].includes(code)) return { type: "part", color: "#F6C85F" };

  if (code === 3) return { type: "cloud", color: "#CBD5E1" };

  if ([45, 48].includes(code)) return { type: "cloud", color: "#CBD5E1" };

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { type: "rain", color: "#063977" };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { type: "cloud", color: "#CBD5E1" };

  if ([95, 96, 99].includes(code)) return { type: "rain", color: "#063977" };

  return { type: "sun", color: "#FFD166" };
};

const ICONS = {
  sun: "sunny",
  part: "partly-sunny",
  cloud: "cloud",
  rain: "rainy",
};

const WeekPanel = ({ title = "This week", latitude, longitude,temperatureUnit }) => {
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (latitude == null || longitude == null) return;

    const fetchWeeklyForecast = async () => {
      try {
        setLoading(true);
        setError(null);

        const url =
          `https://api.open-meteo.com/v1/forecast` +
          `?latitude=${latitude}` +
          `&longitude=${longitude}` +
          `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
          `&forecast_days=7` +
          `&timezone=auto`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch weekly forecast");
        }

        const data = await response.json();

        const formattedDays = data.daily.time.map((date, index) => {
          const currentDate = new Date(`${date}T12:00:00`);

          return {
            day:
              index === 0
                ? "Today"
                : currentDate.toLocaleDateString("en-US", {
                    weekday: "short",
                  }),
            low: Math.round(
              temperatureUnit === "F"
                ? (data.daily.temperature_2m_min[index] * 9) / 5 + 32
                : data.daily.temperature_2m_min[index],
            ),
            high: Math.round(
              temperatureUnit === "F"
                ? (data.daily.temperature_2m_max[index] * 9) / 5 + 32
                : data.daily.temperature_2m_max[index],
            ),
            icon: getWeatherIcon(data.daily.weather_code[index]),
          };
        });

        setDays(formattedDays);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeeklyForecast();
  }, [latitude, longitude, temperatureUnit]);

  if (latitude == null || longitude == null) {
    return (
      <View style={styles.panel}>
        <Text style={styles.title}>Location unavailable</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.panel}>
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  if (error || !days.length) {
    return (
      <View style={styles.panel}>
        <Text style={styles.title}>{error || "No forecast available"}</Text>
      </View>
    );
  }

  const min = Math.min(...days.map((d) => d.low));
  const max = Math.max(...days.map((d) => d.high));
  const span = max - min || 1;

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>{title}</Text>

      {days.map((item, index) => {
        const left = ((item.low - min) / span) * 100;
        const width = Math.max(((item.high - item.low) / span) * 100, 8);

        return (
          <View
            key={item.day}
            style={[styles.row, index > 0 && styles.divider]}
          >
            <Text style={styles.day}>{item.day}</Text>

            <Ionicons
              name={ICONS[item.icon.type]}
              color={item.icon.color}
              size={24}
            />

            <View style={styles.bar}>
              <Text style={[styles.temp, styles.low]}>{item.low}°</Text>

              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    {
                      left: `${left}%`,
                      width: `${width}%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.temp}>{item.high}°</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  title: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 6,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 9,
    paddingHorizontal: 6,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.22)",
  },
  day: {
    color: "#fff",
    fontSize: 14,
    width: 52,
  },
  bar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  temp: {
    color: "#fff",
    fontSize: 14,
    width: 34,
  },
  low: {
    color: "rgba(255,255,255,0.72)",
    textAlign: "right",
  },
  track: {
    flex: 1,
    height: 5,
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.22)",
    overflow: "hidden",
  },
  fill: {
    position: "absolute",
    top: 0,
    bottom: 0,
    borderRadius: 9,
    backgroundColor: "#fff",
  },
});

export default WeekPanel;
