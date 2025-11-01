import React from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { MainNavigator } from "./lyrics-navigatior";

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <MainNavigator />
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  icon: {
    fontSize: 30,
    color: "green",
    padding: 5,
  },
});
