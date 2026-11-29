import { Text, View, StyleSheet } from "react-native";
import theme from "../styles/theme";
import globalStyles from "../styles/global";
import { Ionicons } from "@expo/vector-icons";
import {useState} from "react";
const Banner = ({ location,date, selectedUnit }) => {

  return (
    <>
      <View style={styles.weather}>
        <Ionicons name="sunny" size={60} color="orange" />
        <Text style={styles.weatherCondition}>Sunny</Text>
      </View>

      <View style={styles.temperature}>
        <Text style={styles.temperatureText}>29 {selectedUnit}</Text>
        <Text style={styles.degree}>°</Text>
      </View>
      <Text>High 32° Low 19°</Text>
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
});

export default Banner;