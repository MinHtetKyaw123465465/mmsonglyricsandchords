import React from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const width = Dimensions.get("window").width;
const dimensionParams = () => {
  if (width >= 768) {
    return width / 3;
  } else {
    return width / 2;
  }
};

const SingerCardMemo = ({ singer }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.container}
      onPress={() => navigation.navigate("SingerSongList", { singer })}
    >
      <Image
        source={{
          uri: "http://lyrics.calamuseducation.com/" + singer.image,
        }}
        style={styles.image}
      />
      <Text style={styles.title}>{singer.artist_name}</Text>
    </TouchableOpacity>
  );
};

export const SingerCard = React.memo(SingerCardMemo);

const styles = StyleSheet.create({
  container: {
    width: dimensionParams() - 4,
    elevation: 1,
    backgroundColor: "white",
    alignItems: "center",
    margin: 2,
    paddingTop: 10,
  },
  image: {
    width: dimensionParams() - 60,
    height: dimensionParams() - 60,
    borderRadius: dimensionParams() - 60 / 2,
  },
  title: {
    fontSize: 13,
    color: "black",
    textAlign: "center",
    paddingVertical: 10,
    marginTop: 10,
    marginHorizontal: 5,
    borderTopColor: "lightgray",
    borderTopWidth: 0.19,
    width: "100%",
  },
});
