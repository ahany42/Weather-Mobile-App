import { useState } from "react";
import { View, ScrollView, SafeAreaView } from "react-native";

import Banner from "../components/Banner";
import ButtonStack from "../components/ButtonStack";
import styles from "../styles/global";
import Location from "../components/Location";
import StatsPanel from "../components/StatsPanel";
import WeekPanel from "../components/WeekPanel";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedUnit, setSelectedUnit] = useState("C");
  const [selectedLocation, setSelectedLocation] = useState("");

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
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
            />

            <View style={styles.container}>
              <ButtonStack
                options={["Yesterday", "Today", "Tomorrow"]}
                onSelect={setSelectedDate}
                selected={selectedDate}
              />
            </View>

            <StatsPanel location={selectedLocation} date={selectedDate} />

            <WeekPanel
            location={selectedLocation}
              title={("This week" + (selectedLocation ? ` in ${selectedLocation}` : ""))} 
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
