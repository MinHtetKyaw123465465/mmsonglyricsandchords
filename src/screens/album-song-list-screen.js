import React, { useState, useEffect } from "react";
import { View, Text, FlatList } from "react-native";
import calamus from "../api/calamus";
import { AdmobBanner } from "../components/admob-banner-component";
import { LoadingComponent } from "../components/loading-component";
import { SongCard } from "../components/song-card-component";

export const AlbumSongListScreen = ({ route }) => {
  const { album } = route.params;
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errMessage, setErrMessage] = useState("");
  const [nothingFound, setNothingFound] = useState(false);

  const getSongs = async () => {
    try {
      const response = await calamus.get("getalbumsong.php", {
        params: {
          album_id: album.album_id,
        },
      });
      setSongs(response.data);
      setIsLoading(false);
      if (!response.data) {
        setNothingFound(true);
      }
    } catch (error) {
      setErrMessage(error.message.toString());
      setIsLoading(false);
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
        <Text style={{ textAlign: "center", color: "red", padding: 5 }}>
          Something went wrong!
        </Text>
      </View>
    );
  }
  if (nothingFound) {
    return (
      <View>
        <Text style={{ textAlign: "center", color: "gray", padding: 5 }}>
          Nothing found!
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
        removeClippedSubviews={true}
      />
      <AdmobBanner />
    </>
  );
};
