import React from "react";
import { Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";

const width = Dimensions.get("window").width;
const dimensionParams = () => {
  if (width >= 768) {
    return width / 3;
  } else {
    return width / 2;
  }
};

const AlbumCardMemo = ({ album }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate("AlbumSongList", { album })}
    >
      {/* <Image
        source={{
          uri: "http://lyrics.calamuseducation.com/" + album.photo_url,
        }}
        style={styles.image}
      /> */}
      <Text style={styles.title}>{album.album_name}</Text>
    </TouchableOpacity>
  );
};

export const AlbumCard = React.memo(AlbumCardMemo);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation: 1,
    backgroundColor: "white",
    marginVertical: 2,
    marginHorizontal: 2,
  },
  image: {
    width: dimensionParams(),
    height: dimensionParams(),
  },
  title: {
    color: "gray",
    textAlign: "center",
    padding: 10,
  },
});
