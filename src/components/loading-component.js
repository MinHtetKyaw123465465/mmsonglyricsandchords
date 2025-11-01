import React from "react";
import { View, Image, StyleSheet, Text } from "react-native";

export const LoadingComponent = ({ style }) => {
  return (
    <View style={{ ...styles.container, ...style }}>
      <Text style={{ color: "gray" }}>Please wait!</Text>
      <Image
        source={require("../../assets/loading.gif")}
        style={styles.image}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 20,
  },
  image: {
    width: 50,
    height: 50,
  },
});
