import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "./screens/Home";
import Settings from "./screens/Settings";
import NavBar from "./components/NavBar";

import globalStyles from "./styles/global";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={[globalStyles.appContainer, { flex: 1 }]}>
      <StatusBar style="auto" />

      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Home"
          tabBar={(props) => <NavBar {...props} />}
          screenOptions={{
            headerShown: false,
            sceneStyle: {
              backgroundColor: "#F8FAFC",
            },
          }}
        >
          <Tab.Screen name="Home" component={Home} />
          <Tab.Screen name="Settings" component={Settings} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}
