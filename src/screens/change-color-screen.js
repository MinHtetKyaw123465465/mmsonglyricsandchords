import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ToastAndroid,
  StyleSheet,
  FlatList,
  Dimensions,
} from "react-native";
import { ColorContext } from "../context/color-context";

const WIDTH = Dimensions.get("window").width;

export const ColorScreen = () => {
  const { customColor, storeColor } = useContext(ColorContext);
  const colorArray = [
    "rgb(252, 133, 174)",
    "rgb(23, 185, 120)",
    "rgb(72, 47, 247)",
    "rgb(59, 60, 56)",
    "rgb(203, 70, 74)",
    "rgb(254, 242, 0)",
    "rgb(159, 15, 239)",
    "rgb(255, 160, 16)",
    "rgb(23, 70, 46)",
    "rgb(36, 139, 204)",
    "rgb(232, 166, 78)",
    "rgb(0, 173, 69)",
    "rgb(201, 78, 78)",
    "rgb(13, 183, 237)",
    "rgb(17, 134, 47)",
    "rgb(255, 205, 171)",
    "rgb(81, 19, 120)",
    "rgb(252, 177, 177)",
  ];

  return (
    <>
      <View
        style={{
          height: 200,
          width: 200,
          borderRadius: 100,
          backgroundColor: customColor,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginVertical: 10,
        }}
      ></View>
      <Text
        style={{
          textAlign: "center",
          padding: 10,
          fontSize: 17,
          backgroundColor: "white",
          color: customColor,
          marginVertical: 10,
        }}
      >
        Pick a theme color you want !
      </Text>
      <FlatList
        data={colorArray}
        keyExtractor={(item, index) => index.toString()}
        numColumns={5}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              activeOpacity={0.4}
              onPress={() => {
                storeColor(item);
                ToastAndroid.show(
                  "Changed theme color successfully",
                  ToastAndroid.SHORT
                );
              }}
              style={{ ...styles.colorSqure, backgroundColor: item }}
            ></TouchableOpacity>
          );
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  colorSqure: {
    borderRadius: 5,
    borderColor: "white",
    borderWidth: 5,
    width: WIDTH / 5,
    height: WIDTH / 5,
  },
});
