import React, { useState, useEffect, useContext } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import calamus from "../api/calamus";
import { LoadingComponent } from "../components/loading-component";
import { SongCard } from "../components/song-card-component";
import { ColorContext } from "../context/color-context";

export const SingerSongListScreen = ({ route }) => {
  const { customColor } = useContext(ColorContext);
  const { singer } = route.params;
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errMessage, setErrMessage] = useState("");
  const [nothingFound, setNothingFound] = useState(false);
  const [pageToken, setPageToken] = useState(1);
  const [nextLoading, setNextLoading] = useState(false);
  const [moreLoading, setMoreLoading] = useState(true);
  const FooterLoading = nextLoading ? (
    <ActivityIndicator
      style={{ padding: 10 }}
      size="small"
      animating={true}
      color={customColor}
    />
  ) : null;

  console.log(singer);

  const getSongs = async () => {
    try {
      const response = await calamus.get("getartistsong.php", {
        params: {
          artist_id: singer.id,
          page: pageToken,
        },
      });
      setSongs(response.data.songs);
      setIsLoading(false);
      setPageToken(pageToken + 1);
      if (!response.data) {
        setNothingFound(true);
      }
    } catch (error) {
      setErrMessage(error.message.toString());
      setIsLoading(false);
    }
  };
  const getNextSongs = async () => {
    setNextLoading(true);
    if (moreLoading) {
      try {
        const response = await calamus.get("getartistsong.php", {
          params: {
            artist_id: singer.id,
            page: pageToken,
          },
        });
        setSongs([...songs, ...response.data.songs]);
        setNextLoading(false);
        setPageToken(pageToken + 1);
      } catch (error) {
        setNextLoading(false);
        setMoreLoading(false);
        console.log(error);
      }
    }
    setNextLoading(false);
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
          {errMessage}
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
        ListFooterComponent={FooterLoading}
        onEndReachedThreshold={0.1}
        onEndReached={getNextSongs}
        initialNumToRender={15}
        removeClippedSubviews={true}
      />
    </>
  );
};
