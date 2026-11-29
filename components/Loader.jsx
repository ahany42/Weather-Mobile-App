
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";

export default function Loader({ message = "Loading weather..." }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#FFFFFF" />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    gap: 10,
  },
  message: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
  },
});
