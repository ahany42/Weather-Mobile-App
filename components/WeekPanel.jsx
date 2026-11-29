import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";

const ICONS = {
  sun: { name: "sunny", color: "#ffd36b" },
  part: { name: "partly-sunny", color: "#ffffff" },
  cloud: { name: "cloud", color: "#ffffff" },
  rain: { name: "rainy", color: "#bfe0ff" },
  wind: { name: "wind", color: "#dcdc56" },
};

// Temporary data – replace with API response later
const getWeekDays = () => {
  const today = new Date();

  const lowTemps = [19, 20, 19, 25, 19, 19, 19];
  const highTemps = [32, 33, 30, 38, 30, 35, 30];
  const icons = ["sun", "sun", "part", "part", "cloud", "rain", "wind"];

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);

    return {
      day:
        index === 0
          ? "Today"
          : date.toLocaleDateString("en-US", {
              weekday: "short",
            }),
      low: lowTemps[index],
      high: highTemps[index],
      icon: icons[index],
    };
  });
};

const WeekPanel = ({ title = "This week" }) => {
  const days = getWeekDays();

  const min = Math.min(...days.map((d) => d.low));
  const max = Math.max(...days.map((d) => d.high));
  const span = max - min || 1;

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>{title}</Text>

      {days.map((item, i) => {
        const left = ((item.low - min) / span) * 100;
        const width = Math.max(((item.high - item.low) / span) * 100, 8);

        return (
          <View key={item.day} style={[styles.row, i > 0 && styles.divider]}>
            <Text style={styles.day}>{item.day}</Text>

            {item.icon !== "wind" ? (
              <Ionicons
                name={ICONS[item.icon].name}
                color={ICONS[item.icon].color}
                size={24}
              />
            ) : (
              <Feather name="wind" size={24} color={ICONS.wind.color} />
            )}

            <View style={styles.bar}>
              <Text style={[styles.temp, styles.low]}>{item.low}°</Text>

              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { left: `${left}%`, width: `${width}%` },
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
