import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "./screens/Home";

import globalStyles from "./styles/global";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={[globalStyles.appContainer, { flex: 1 }]}>
      <StatusBar style="auto" />
    <Home/>
    </SafeAreaView>
  );
}
