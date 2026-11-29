import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Loader from "./Loader";

const StatsPanel = ({ latitude, longitude, date }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (latitude == null || longitude == null) {
      setData(null);
      return;
    }

    const controller = new AbortController();

    const fetchStats = async () => {
      try {
        setLoading(true);
        setData(null);

        const selectedDate = new Date();

        if (date === "Yesterday") {
          selectedDate.setDate(selectedDate.getDate() - 10);
        } else if (date === "Tomorrow") {
          selectedDate.setDate(selectedDate.getDate() + 1);
        }

        const formattedDate = [
          selectedDate.getFullYear(),
          String(selectedDate.getMonth() + 1).padStart(2, "0"),
          String(selectedDate.getDate()).padStart(2, "0"),
        ].join("-");

        const url =
          date === "Yesterday"
            ? `https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&start_date=${formattedDate}&end_date=${formattedDate}&hourly=apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=auto`
            : `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&start_date=${formattedDate}&end_date=${formattedDate}&hourly=apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=auto`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch weather statistics");
        }

        const result = await response.json();

        console.log("Selected date:", formattedDate);
        console.log("API timezone:", result.timezone);
        console.log("API response:", result);

        const hourly = result.hourly;

        if (!hourly || !hourly.time?.length) {
          throw new Error("Hourly weather data unavailable");
        }

        // Match the current hour in the selected location's timezone.
        const currentHour = new Intl.DateTimeFormat("en-GB", {
          timeZone: result.timezone,
          hour: "2-digit",
          hourCycle: "h23",
        }).format(new Date());

        const targetTime = `${formattedDate}T${currentHour}:00`;

        let index = hourly.time.indexOf(targetTime);

        // If the hour is missing, select the nearest available hour.
        if (index === -1) {
          index = hourly.time.findIndex((time) =>
            time.startsWith(formattedDate),
          );
        }

        if (index === -1) {
          throw new Error("Selected hour unavailable");
        }

        const weather = {
          apparent_temperature: hourly.apparent_temperature[index],
          relative_humidity_2m: hourly.relative_humidity_2m[index],
          wind_speed_10m: hourly.wind_speed_10m[index],
        };

        console.log("Selected hour:", targetTime);
        console.log("Selected weather:", weather);

        if (
          weather.apparent_temperature == null ||
          weather.relative_humidity_2m == null ||
          weather.wind_speed_10m == null
        ) {
          throw new Error("Weather values unavailable");
        }

        setData([
          {
            label: "Feels like",
            value: `${Math.round(weather.apparent_temperature)}°`,
          },
          {
            label: "Humidity",
            value: `${weather.relative_humidity_2m}%`,
          },
          {
            label: "Wind",
            value: `${Math.round(weather.wind_speed_10m)} km/h`,
          },
        ]);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Stats API error:", error);
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => controller.abort();
  }, [latitude, longitude, date]);

  if (latitude == null || longitude == null) {
    return null;
  }

  if (loading && !data) {
    return <Loader />;
  }

  if (!data) {
    return <Text style={styles.message}>Statistics unavailable</Text>;
  }

  return (
    <View style={styles.panel}>
      {data.map((item, i) => (
        <View key={item.label} style={[styles.stat, i > 0 && styles.divider]}>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  divider: {
    borderLeftWidth: 1,
    borderLeftColor: "rgba(255,255,255,0.22)",
  },
  value: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
  },
  label: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 12,
    marginTop: 2,
  },
  message: {
    color: "#fff",
    paddingVertical: 15,
  },
});

export default StatsPanel;
