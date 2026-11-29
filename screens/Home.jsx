
import { useEffect,useState } from "react";
import { View,ScrollView, Text,SafeAreaView } from "react-native";
import Banner from "../components/Banner";
import ButtonStack from "../components/ButtonStack";
import styles from "../styles/global";
import Location from "../components/Location";
import StatsPanel from "../components/StatsPanel";
import WeekPanel from "../components/WeekPanel";
export default function Home() {
  const [selectedDate,setSelectedDate] = useState("Today");
  const [selectedUnit,setSelectedUnit] = useState("C");
  const [selectedLocation, setSelectedLocation] = useState("");

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <View>
          <ButtonStack
            options={["C", "F"]}
            onSelect={setSelectedUnit}
            selected={selectedUnit}
          />
          <Location location={selectedLocation} setLocation={setSelectedLocation} date={selectedDate} />
        </View>
        <ScrollView style={styles.scrollContainer}>
          <View>
            <Banner date={selectedDate} selectedUnit={selectedUnit} />
          </View>

          <View style={styles.container}>
            <ButtonStack
              options={["Yesterday", "Today", "Tomorrow"]}
              defaultValue="Today"
              onSelect={setSelectedDate}
              selected={selectedDate}
            />
          </View>
          <StatsPanel feelsLike="30°" humidity="32%" wind="14 km/h" />
          <WeekPanel
            title="This week"
            days={[
              { day: "Today", low: 19, high: 32, icon: "sun" },
              { day: "Fri", low: 20, high: 33, icon: "sun" },
              { day: "Sat", low: 19, high: 30, icon: "part" },
              { day: "Sun", low: 25, high: 38, icon: "part" },
              { day: "Mon", low: 19, high: 30, icon: "cloud" },
              { day: "Tue", low: 19, high: 35, icon: "rain" },
              { day: "Wed", low: 19, high: 30, icon: "wind" },
            ]}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
