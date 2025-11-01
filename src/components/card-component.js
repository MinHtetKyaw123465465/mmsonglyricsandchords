import React from "react";
import { View, StyleSheet } from "react-native";

export const CardView = ({ children, style }) => {
  return <View style={{ ...styles.card, ...style }}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    elevation: 1,
    backgroundColor: "white",
  },
});
