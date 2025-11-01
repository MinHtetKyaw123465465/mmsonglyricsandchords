import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Searchbar } from "react-native-paper";
import calamus from "../api/calamus";
import { LoadingComponent } from "../components/loading-component";

import { AdmobBanner } from "../components/admob-banner-component";
import { ColorContext } from "../context/color-context";

export const SearchScreen = ({ navigation }) => {
  const { customColor } = useContext(ColorContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [songs, setSongs] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [errMessage, setErrMessage] = useState("");
  const [isNothingFound, setIsNothingFound] = useState(false);

  const searchSongs = async (keyword) => {
    try {
      const response = await calamus.get("searchsong.php", {
        params: {
          search: keyword,
        },
      });
      setSongs(response.data);
      setIsSearching(false);
      if (!response.data) {
        setIsNothingFound(true);
      } else {
        setIsNothingFound(false);
      }
    } catch (error) {
      setIsSearching(false);
      setErrMessage(error.message.toString());
    }
  };

  return (
    <>
      <View style={{ padding: 3, backgroundColor: customColor }}>
        <Searchbar
          onChangeText={(value) => {
            setSearchTerm(value);
          }}
          value={searchTerm}
          placeholder="Search"
          style={styles.input}
          onSubmitEditing={({ nativeEvent: { text } }) => {
            if (text.length > 2) {
              setIsSearching(true);
              searchSongs(searchTerm);
              setErrMessage("");
            } else {
              setIsNothingFound(true);
            }
          }}
        />
      </View>
      <AdmobBanner />
      {errMessage ? (
        <View style={{ alignItems: "center", paddingTop: 10 }}>
          <Text style={{ color: "red" }}>{errMessage}</Text>
        </View>
      ) : (
        <View>
          {isSearching ? (
            <LoadingComponent />
          ) : (
            <View>
              {isNothingFound ? (
                <View>
                  <Text
                    style={{ color: "gray", textAlign: "center", padding: 5 }}
                  >
                    Nothing found!
                  </Text>
                </View>
              ) : (
                <FlatList
                  data={songs}
                  keyExtractor={(item, index) => item.id + index}
                  initialNumToRender={15}
                  removeClippedSubviews={true}
                  renderItem={({ item }) => {
                    return (
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate("LyricDetail", { song: item })
                        }
                        activeOpacity={0.5}
                        style={styles.listBox}
                      >
                        <Text>{item.song_name}</Text>
                        <Text>{item.artist_name}</Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              )}
            </View>
          )}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  input: {
    marginVertical: 4,
    marginHorizontal: 4,
    fontSize: 20,
    backgroundColor: "white",
  },
  listBox: {
    backgroundColor: "white",
    marginHorizontal: 4,
    marginBottom: 1,
    padding: 10,
  },
});
