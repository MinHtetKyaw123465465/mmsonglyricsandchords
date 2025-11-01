import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export const SettingCard = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    padding: 10,
    elevation: 2,
    backgroundColor: "white",
    margin: 2,
    borderRadius: 5,
  },
});
