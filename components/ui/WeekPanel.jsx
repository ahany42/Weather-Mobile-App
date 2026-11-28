import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ICONS = {
  sun: { name: "sunny", color: "#ffd36b" },
  part: { name: "partly-sunny", color: "#ffffff" },
  cloud: { name: "cloud", color: "#ffffff" },
  rain: { name: "rainy", color: "#bfe0ff" },
};

export const DAYS = [
  { day: "Today", low: 19, high: 32, icon: "sun" },
  { day: "Fri", low: 20, high: 33, icon: "sun" },
  { day: "Sat", low: 19, high: 30, icon: "part" },
  { day: "Sun", low: 18, high: 27, icon: "cloud" },
  { day: "Mon", low: 17, high: 25, icon: "rain" },
  { day: "Tue", low: 17, high: 26, icon: "part" },
  { day: "Wed", low: 18, high: 28, icon: "sun" },
];

// icon: "sun" | "part" | "cloud" | "rain"
// Meant to sit on a colored / gradient background (translucent white card)
const WeekPanel = ({ title = "This week", days = DAYS }) => {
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
            <Ionicons
              name={(ICONS[item.icon] ?? ICONS.sun).name}
              color={(ICONS[item.icon] ?? ICONS.sun).color}
              size={24}
            />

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
  divider: { borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.22)" },
  day: { color: "#fff", fontSize: 14, width: 52 },
  bar: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8 },
  temp: { color: "#fff", fontSize: 14, width: 34 },
  low: { color: "rgba(255,255,255,0.72)", textAlign: "right" },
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
