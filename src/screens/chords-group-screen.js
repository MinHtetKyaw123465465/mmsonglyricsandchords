import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";

export const ChordGroupScreen = ({ navigation }) => {
  const chordGroups = [
    { name: "C", code: "C" },
    { name: "C#/Db", code: "C#" },
    { name: "D", code: "D" },
    { name: "D#/Eb", code: "D#" },
    { name: "E", code: "E" },
    { name: "E#/F", code: "E#" },
    { name: "F#/Gb", code: "F#" },
    { name: "G", code: "G" },
    { name: "G#/Ab", code: "G#" },
    { name: "A", code: "A" },
    { name: "A#/Bb", code: "A#" },
    { name: "B", code: "B" },
  ];
  return (
    <View>
      <FlatList
        data={chordGroups}
        numColumns={3}
        keyExtractor={(item, index) => item.name + index.toString()}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.chordContainer}
              onPress={() =>
                navigation.navigate("ChordDetail", { majorCode: item.code })
              }
            >
              <Text style={styles.chordText}>{item.name}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chordContainer: {
    padding: 10,
    flex: 1,
    height: 100,
    margin: 5,
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
    backgroundColor: "white",
    borderRadius: 5,
  },
  chordText: {
    alignItems: "center",
    fontSize: 20,
  },
  title: {
    margin: 5,
    fontSize: 15,
    color: "black",
  },
});
