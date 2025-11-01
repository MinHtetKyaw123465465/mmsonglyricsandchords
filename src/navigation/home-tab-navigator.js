import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { HomeScreen } from "../screens/home-screen";
import { BlogListScreen } from "../screens/blog-list-screen";
import { SettingsScreen } from "../screens/settings-screen";

import { Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ColorContext } from "../context/color-context";

const Tab = createBottomTabNavigator();

export const HomeTabNavigator = () => {
  const { customColor } = useContext(ColorContext);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Lessons"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            const iconName = focused ? "guitar-pick" : "guitar-pick-outline";
            const size = focused ? 30 : 24;
            return (
              <MaterialCommunityIcons
                name={iconName}
                size={size}
                color={customColor}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Blog"
        component={BlogListScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            const iconName = focused ? "post" : "post-outline";
            const size = focused ? 30 : 24;
            return (
              <MaterialCommunityIcons
                name={iconName}
                size={size}
                color={customColor}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            const iconName = focused ? "ios-settings" : "ios-settings-outline";
            const size = focused ? 30 : 24;
            return <Ionicons name={iconName} size={size} color={customColor} />;
          },
        }}
      />
    </Tab.Navigator>
  );
};
