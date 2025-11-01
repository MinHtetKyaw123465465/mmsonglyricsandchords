import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { TimeContext } from "../context/time-context";

const SongCardMemo = ({ song }) => {
  const navigation = useNavigation();
  const { timetoShowad, addTime } = useContext(TimeContext);

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => {
        navigation.navigate("LyricDetail", { song });
        addTime();
      }}
    >
      <View style={styles.textContainer}>
        <Text style={styles.songName}>{song.song_name}</Text>
        <Text style={styles.artistName}>{song.artist_name}</Text>
      </View>
    </TouchableOpacity>
  );
};

export const SongCard = React.memo(SongCardMemo);

const styles = StyleSheet.create({
  cardContainer: {
    padding: 10,
    backgroundColor: "white",
    elevation: 4,
    marginBottom: 2,
    flexDirection: "row",
  },
  songName: {
    color: "gray",
    fontSize: 16,
    marginBottom: 10,
  },
  artistName: {
    color: "gray",
    fontSize: 12,
    fontWeight: "bold",
  },
});
