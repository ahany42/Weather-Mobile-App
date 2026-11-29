import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";

const icons = {
  Home: {
    active: "home",
    inactive: "home-outline",
  },
  Settings: {
    active: "settings",
    inactive: "settings-outline",
  },
};

export default function NavBar({ state, descriptors, navigation }) {
  const translateX = useRef(new Animated.Value(state.index)).current;

  const routesCount = state.routes.length;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: state.index,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [state.index, translateX]);

  return (
    <View style={styles.wrapper}>
      <BlurView intensity={65} tint="dark" style={styles.container}>
        <View style={styles.tabsContainer}>
          {/* Moving blue highlight */}
          <Animated.View
            style={[
              styles.indicator,
              {
                width: `${100 / routesCount}%`,
                transform: [
                  {
                    translateX: translateX.interpolate({
                      inputRange: [0, Math.max(routesCount - 1, 1)],
                      outputRange: [
                        0,
                        ((300 - 8) * (routesCount - 1)) / routesCount,
                      ],
                    }),
                  },
                ],
              },
            ]}
          />

          {state.routes.map((route, index) => {
            const focused = state.index === index;
            const { options } = descriptors[route.key];

            const label = options.tabBarLabel ?? options.title ?? route.name;

            const icon = icons[route.name] ?? {
              active: "ellipse",
              inactive: "ellipse-outline",
            };

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!focused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                style={styles.tab}
              >
                <Ionicons
                  name={focused ? icon.active : icon.inactive}
                  size={22}
                  color={focused ? "#FFFFFF" : "#CBD5E1"}
                />

                {focused && <Text style={styles.activeLabel}>{label}</Text>}
              </Pressable>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },

  container: {
    width: "100%",
    maxWidth: 300,
    borderRadius: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    backgroundColor: "rgba(15,23,42,0.35)",
    padding: 4,
  },

  tabsContainer: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },

  indicator: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 25,
    backgroundColor: "rgba(37,99,235,0.85)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 4,
    gap: 6,
    zIndex: 1,
  },

  activeLabel: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
