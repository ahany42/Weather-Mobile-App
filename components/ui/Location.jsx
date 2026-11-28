import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import globalStyles from "../../styles/global";
export default function Location({location,date}) {
  return (
    <View >
        <View style={styles.pin}>
      <Ionicons name="pin" size={25} color="red" />
      <Text>{location} - {date}</Text>
    </View>
    </View>
  );
}
const styles = StyleSheet.create({
  pin: {
    flexDirection: "row",
    alignItems: "center",
    gap:1,
  },
});