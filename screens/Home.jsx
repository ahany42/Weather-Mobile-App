import { useState, useEffect } from "react";
import { View, ScrollView, SafeAreaView } from "react-native";

import Banner from "../components/Banner";
import ButtonStack from "../components/ButtonStack";
import styles from "../styles/global";
import Location from "../components/Location";
import StatsPanel from "../components/StatsPanel";
import WeekPanel from "../components/WeekPanel";
import HourlyWeather from "../components/HourlyWeather";
export default function Home() {
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedUnit, setSelectedUnit] = useState("C");
  const [selectedLocation, setSelectedLocation] = useState("");

  const [coordinates, setCoordinates] = useState(null);

  // Convert city name into latitude and longitude
  useEffect(() => {
    if (!selectedLocation.trim()) {
      setCoordinates(null);
      return;
    }

    const controller = new AbortController();

    const getCoordinates = async () => {
      try {
        setCoordinates(null);

        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            selectedLocation,
          )}&count=1&language=en&format=json`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch location");
        }

        const data = await response.json();

        if (data.results?.length > 0) {
          const { latitude, longitude, name, country } = data.results[0];

          setCoordinates({
            latitude,
            longitude,
            name,
            country,
          });
        } else {
          setCoordinates(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
        }
      }
    };

    getCoordinates();

    return () => controller.abort();
  }, [selectedLocation]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.container}>
          <ButtonStack
            options={["C", "F"]}
            onSelect={setSelectedUnit}
            selected={selectedUnit}
          />

          <Location
            location={selectedLocation}
            setLocation={setSelectedLocation}
            date={selectedDate}
          />
        </View>

        {/* Scrollable Content */}
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.appContainer}>
            <Banner
              date={selectedDate}
              location={selectedLocation}
              selectedUnit={selectedUnit}
              latitude={coordinates?.latitude}
              longitude={coordinates?.longitude}
            />

            <View style={styles.container}>
              <ButtonStack
                options={["Yesterday", "Today", "Tomorrow"]}
                onSelect={setSelectedDate}
                selected={selectedDate}
              />
            </View>

            <StatsPanel
              latitude={coordinates?.latitude}
              longitude={coordinates?.longitude}
              date={selectedDate}
            />
            <HourlyWeather
              latitude={coordinates?.latitude}
              longitude={coordinates?.longitude}
              date={selectedDate}
              temperatureUnit={selectedUnit}
            />
            <WeekPanel
              latitude={coordinates?.latitude}
              longitude={coordinates?.longitude}
              temperatureUnit={selectedUnit}
              title={
                "This week" +
                (selectedLocation ? ` in ${selectedLocation}` : "")
              }
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
