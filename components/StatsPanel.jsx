import { View, Text, StyleSheet } from "react-native";

export const STATS = [
  { label: "Feels like", value: "30°" },
  { label: "Humidity", value: "32%" },
  { label: "Wind", value: "14 km/h" },
];

// Meant to sit on a colored / gradient background (translucent white card)
const StatsPanel = ({ data = STATS , date,location }) => (
  <View style={styles.panel}>
    {data.map((item, i) => (
      <View key={item.label} style={[styles.stat, i > 0 && styles.divider]}>
        <Text style={styles.value}>{item.value}</Text>
        <Text style={styles.label}>{item.label}</Text>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  panel: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  stat: { flex: 1, alignItems: "center" },
  divider: { borderLeftWidth: 1, borderLeftColor: "rgba(255,255,255,0.22)" },
  value: { color: "#fff", fontSize: 18, fontWeight: "500" },
  label: { color: "rgba(255,255,255,0.72)", fontSize: 12, marginTop: 2 },
});

export default StatsPanel;
