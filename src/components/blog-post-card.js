import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const width = Dimensions.get("window").width;

const deviceParams = () => {
  if (width >= 768) {
    return width / 2 - 20;
  } else {
    return width;
  }
};

const PostCardMemo = ({ post }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate("BlogDetail", { content: post.content })
        }
      >
        {post.images ? (
          <Image source={{ uri: post.images[0].url }} style={styles.image} />
        ) : (
          <Image
            source={require("../../assets/icon.png")}
            style={styles.image}
          />
        )}

        <Text style={styles.header}>By author</Text>
        <Text style={styles.title}>{post.title}</Text>
      </TouchableOpacity>
    </View>
  );
};

export const PostCard = React.memo(PostCardMemo);

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    marginBottom: 10,
  },
  image: {
    width: deviceParams(),
    height: (deviceParams() * 2) / 3,
    resizeMode: "cover",
  },
  header: {
    padding: 5,
    fontSize: 15,
    color: "gray",
  },
  title: {
    paddingLeft: 5,
    marginBottom: 10,
    color: "black",
  },
  loadMoreContainer: {
    alignItems: "center",
    backgroundColor: "rgb(222,222,222)",
    padding: 10,
  },
});
