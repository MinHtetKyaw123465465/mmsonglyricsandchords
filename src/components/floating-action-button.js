import React, { useState, useRef, useContext } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { Entypo } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { ColorContext } from "../context/color-context";

export const FAB = ({
  increaseFont,
  decreaseFont,
  upChords,
  downChords,
  scrollRate,
  setScrollRate,
}) => {
  const { customColor } = useContext(ColorContext);
  const [isOpen, setIsOpen] = useState(false);
  const toggleAnimation = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    const toValue = isOpen ? 0 : 1;
    Animated.timing(toggleAnimation, {
      toValue: toValue,
      duration: 400,
      useNativeDriver: true,
    }).start();
    setIsOpen(!isOpen);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          startAnimation();
        }}
      >
        <Animated.View
          style={[
            styles.mainIcon,
            {
              backgroundColor: customColor,
              transform: [
                {
                  rotate: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0deg", "180deg"],
                  }),
                },
              ],
            },
          ]}
        >
          <MaterialIcons name="keyboard-arrow-left" size={30} color="white" />
        </Animated.View>
      </TouchableOpacity>
      <View>
        <Animated.View
          style={[
            styles.secondaryContainer,
            {
              transform: [
                {
                  translateX: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [250, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Slider
            style={{
              height: 40,
              width: 200,
              borderRadius: 5,
            }}
            minimumValue={10}
            maximumValue={30}
            minimumTrackTintColor="green"
            maximumTrackTintColor="red"
            step={1}
            onSlidingComplete={(value) => {
              setScrollRate(35 - value);
            }}
          />
        </Animated.View>
      </View>
      <View>
        <Animated.View
          style={[
            styles.secondaryContainer,
            {
              transform: [
                {
                  translateX: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [150, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={[styles.secondaryText]}>Scroll speed</Text>

          <View
            style={[
              styles.secondaryIcon,
              {
                width: 36,
                height: 36,
                alignItems: "center",
                justifyContent: "center",
              },
            ]}
          >
            <Text style={{ color: "black" }}>{30 - scrollRate}</Text>
          </View>
        </Animated.View>
      </View>
      <View>
        <Animated.View
          style={[
            styles.secondaryContainer,
            {
              transform: [
                {
                  translateX: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [150, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.secondaryText}>Up chords</Text>

          <TouchableOpacity onPress={upChords} activeOpacity={0.7}>
            <AntDesign
              name="caretup"
              style={[styles.secondaryIcon, { color: "green" }]}
            />
          </TouchableOpacity>
        </Animated.View>
      </View>
      <View>
        <Animated.View
          style={[
            styles.secondaryContainer,
            {
              transform: [
                {
                  translateX: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [150, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.secondaryText}>Down chords</Text>

          <TouchableOpacity onPress={downChords} activeOpacity={0.7}>
            <AntDesign
              name="caretdown"
              style={[styles.secondaryIcon, { color: "red" }]}
            />
          </TouchableOpacity>
        </Animated.View>
      </View>

      <View>
        <Animated.View
          style={[
            styles.secondaryContainer,
            {
              transform: [
                {
                  translateX: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [150, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.secondaryText}>Bigger font</Text>

          <TouchableOpacity onPress={increaseFont} activeOpacity={0.7}>
            <Entypo
              name="plus"
              style={[styles.secondaryIcon, { color: "#a7ff83" }]}
            />
          </TouchableOpacity>
        </Animated.View>
      </View>
      <View>
        <Animated.View
          style={[
            styles.secondaryContainer,
            {
              transform: [
                {
                  translateX: toggleAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [150, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.secondaryText}>Smaller font</Text>
          <TouchableOpacity onPress={decreaseFont} activeOpacity={0.7}>
            <Entypo
              name="minus"
              style={[styles.secondaryIcon, { color: "#f26d5b" }]}
            />
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    alignItems: "flex-end",
    justifyContent: "center",
    bottom: "40%",
    right: "3%",
  },
  mainIcon: {
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    width: 40,
    borderRadius: 20,
    marginTop: 20,
    elevation: 2,
  },
  secondaryContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryIcon: {
    fontSize: 26,
    marginLeft: 3,
    backgroundColor: "#fdfdfd",
    borderRadius: 18,
    color: "gray",
    elevation: 1,
    padding: 5,
  },
  secondaryText: {
    color: "black",
    padding: 4,
    borderRadius: 3,
    borderColor: "lightgray",
    borderWidth: 0.2,
    fontSize: 13,
    backgroundColor: "lightblue",
  },
});
