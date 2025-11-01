import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";

import { CardView } from "../components/card-component";
import { Ionicons } from "@expo/vector-icons";
import { ColorContext } from "../context/color-context";

const width = Dimensions.get("window").width;

const responsiveParametes = () => {
  if (width >= 768) {
    return width / 3;
  } else {
    return width / 2;
  }
};

export const HomeScreen = ({ navigation }) => {
  const { customColor } = useContext(ColorContext);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <TouchableOpacity
        onPress={() => navigation.navigate("Search")}
        style={styles.searchContainer}
        activeOpacity={0.7}
      >
        <Text style={styles.searchText}>Search Songs</Text>
        <Ionicons
          name="search-circle"
          style={{ color: customColor, fontSize: 35 }}
        />
      </TouchableOpacity>
      <View style={styles.container}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate("Popular")}
        >
          <CardView>
            <Image
              source={{
                uri: "https://www.calamuseducation.com/lyrics/assets/img/popularSongs.jpeg",
              }}
              style={styles.popularImage}
            />
            <View style={styles.textContainer}>
              <Text style={styles.title}>Popular songs</Text>
              <Text style={styles.description}>
                Find out which songs are popular nowadays
              </Text>
            </View>
          </CardView>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate("AlbumList")}
        >
          <CardView>
            <Image
              source={{
                uri: "https://www.calamuseducation.com/lyrics/assets/img/album.jpeg",
              }}
              style={styles.image}
            />
            <View style={styles.textContainer}>
              <Text style={styles.title}>Albums</Text>
              <Text style={styles.description}>Find songs by albums</Text>
            </View>
          </CardView>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate("SingerList")}
        >
          <CardView>
            <Image
              source={{
                uri: "https://www.calamuseducation.com/lyrics/assets/img/singer.jpeg",
              }}
              style={styles.image}
            />
            <View style={styles.textContainer}>
              <Text style={styles.title}>Singers</Text>
              <Text style={styles.description}>Find songs by singers</Text>
            </View>
          </CardView>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate("ChordGroup")}
        >
          <CardView>
            <Image
              source={{
                uri: "https://www.calamuseducation.com/lyrics/assets/img/chords.jpeg",
              }}
              style={styles.image}
            />
            <View style={styles.textContainer}>
              <Text style={styles.title}>Chords</Text>
              <Text style={styles.description}>Learn all guitar chords</Text>
            </View>
          </CardView>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  image: {
    width: responsiveParametes(),
    height: (responsiveParametes() * 3) / 4,
  },
  textContainer: {
    padding: 5,
  },
  title: {
    color: "black",
    marginBottom: 5,
  },
  description: {
    color: "gray",
    fontSize: 12,
    marginBottom: 5,
  },
  popularImage: {
    width: width,
    height: responsiveParametes(),
  },
  searchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 5,
    backgroundColor: "white",
    alignItems: "center",
    margin: 5,
    borderRadius: 10,
  },
  searchText: {
    fontSize: 15,
    color: "lightgray",
  },
  searchIcon: {
    fontSize: 35,
  },
});
