import React from "react";
import { View, Text, StyleSheet, Pressable, Linking } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as ExpoLocation from "expo-location";

import theme from "../styles/theme";
import globalStyles from "../styles/global";

export default function Location({ location, setLocation, date }) {
  const detectExpoLocation = async () => {
    try {
      const { status, canAskAgain } =
        await ExpoLocation.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        if (canAskAgain) {
          const retry = await ExpoLocation.requestForegroundPermissionsAsync();

          if (retry.status !== "granted") return;
        } else {
          await Linking.openSettings();
          return;
        }
      }

      const locationData = await ExpoLocation.getCurrentPositionAsync({});

      const addresses = await ExpoLocation.reverseGeocodeAsync({
        latitude: locationData.coords.latitude,
        longitude: locationData.coords.longitude,
      });

      setLocation(addresses[0]?.city || "Unknown");
    } catch (error) {
      console.log("Location error:", error);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Pressable
        onPress={detectExpoLocation}
        style={({ pressed }) => [
          styles.locationButton,
          pressed && styles.pressed,
        ]}
      >
        <BlurView intensity={60} tint="light" style={styles.glass}>
          <Ionicons name="location" size={20} color="black" />

          <View style={styles.textContainer}>
            <Text style={styles.locationText}>
              {location || "Detect My Location"}
            </Text>

            {location && <Text style={styles.dateText}>{date}</Text>}
          </View>

          <Ionicons
            name={location ? "refresh-outline" : "chevron-forward"}
            size={18}
            color="black"
          />
        </BlurView>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  locationButton: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.55)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },

  glass: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.small,
    paddingHorizontal: theme.spacing.medium,
    paddingVertical: theme.spacing.small,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  pressed: {
    opacity: 0.75,
  },

  textContainer: {
    flex: 1,
    gap: 3,
  },

  locationText: {
    color: "black",
    fontSize: theme.fontSizes.small,
    fontWeight: "600",
  },

  dateText: {
    color: "black",
    fontSize: 12,
  },
});
