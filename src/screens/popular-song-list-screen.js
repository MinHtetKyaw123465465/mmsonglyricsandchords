import React, { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SongCard } from "../components/song-card-component";
import { LoadingComponent } from "../components/loading-component";
import calamus from "../api/calamus";
import { AdmobBanner } from "../components/admob-banner-component";

export const PopularScreen = () => {
  const [songs, setSongs] = useState([]);
  const [errMessage, setErrMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const getSongs = async () => {
    try {
      const response = await calamus.get("getpopularsong.php");
      setIsLoading(false);
      setSongs(response.data);
    } catch (error) {
      setIsLoading(false);
      setErrMessage(error.message.toString());
    }
  };

  useEffect(() => {
    getSongs();
    setIsLoading(true);
  }, []);

  if (isLoading) {
    return <LoadingComponent />;
  }
  if (errMessage) {
    return (
      <View>
        <Text style={{ color: "red", textAlign: "center", margin: 10 }}>
          {errMessage}
        </Text>
      </View>
    );
  }
  return (
    <>
      <FlatList
        data={songs}
        keyExtractor={(item, index) => item.id + index.toString()}
        renderItem={({ item }) => {
          return <SongCard song={item} />;
        }}
        initialNumToRender={20}
        removeClippedSubviews={true}
      />
      <AdmobBanner />
    </>
  );
};

const styles = StyleSheet.create({});
