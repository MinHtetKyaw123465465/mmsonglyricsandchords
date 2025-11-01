import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import calamus from "../api/calamus";
import { AdmobBanner } from "../components/admob-banner-component";
import { AlbumCard } from "../components/album-card";
import { LoadingComponent } from "../components/loading-component";
import { ColorContext } from "../context/color-context";

const width = Dimensions.get("window").width;

export const AlbumListScreen = () => {
  const { customColor } = useContext(ColorContext);
  const [albums, setAlbums] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errMessage, setErrMessage] = useState("");
  const [pageToken, setPageToken] = useState(1);
  const [nextLoading, setNextLoading] = useState(false);
  const [moreLoading, setMoreLoading] = useState(true);
  const numberColumn = width >= 768 ? 3 : 2;
  const FooterLoading = nextLoading ? (
    <ActivityIndicator
      style={{ padding: 10 }}
      size="small"
      animating={true}
      color={customColor}
    />
  ) : null;
  const getAlbums = async () => {
    try {
      const response = await calamus.get("getalbum.php", {
        params: {
          page: pageToken,
        },
      });
      setAlbums(response.data.albums);
      setIsLoading(false);
      setPageToken(pageToken + 1);
    } catch (error) {
      setIsLoading(false);
      setErrMessage(error.message.toString());
      console.log(error);
    }
  };
  const getNextAlbums = async () => {
    setNextLoading(true);
    if (moreLoading) {
      try {
        const response = await calamus.get("getalbum.php", {
          params: {
            page: pageToken,
          },
        });
        setAlbums([...albums, ...response.data.albums]);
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
    getAlbums();
    setIsLoading(true);
  }, []);

  if (isLoading) {
    return <LoadingComponent />;
  }
  if (errMessage) {
    return (
      <View>
        <Text style={{ color: "red", textAlign: "center" }}>{errMessage}</Text>
      </View>
    );
  }
  return (
    <>
      <FlatList
        data={albums}
        keyExtractor={(item, index) => item.album_id + index.toString()}
        renderItem={({ item }) => {
          return <AlbumCard album={item} />;
        }}
        numColumns={numberColumn}
        ListFooterComponent={FooterLoading}
        onEndReachedThreshold={0.1}
        onEndReached={getNextAlbums}
        removeClippedSubviews={true}
        initialNumToRender={8}
      />
      <AdmobBanner />
    </>
  );
};
