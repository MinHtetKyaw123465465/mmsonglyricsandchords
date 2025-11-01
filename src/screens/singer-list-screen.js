import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import calamus from "../api/calamus";
import { AdmobBanner } from "../components/admob-banner-component";
import { LoadingComponent } from "../components/loading-component";
import { SingerCard } from "../components/singer-card";
import { ColorContext } from "../context/color-context";

const width = Dimensions.get("window").width;

export const SingerListScreen = () => {
  const { customColor } = useContext(ColorContext);
  const [singers, setSingers] = useState([]);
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
  const getSingers = async () => {
    try {
      const response = await calamus.get("getartist.php", {
        params: {
          page: pageToken,
        },
      });
      setSingers(response.data.artists);
      setIsLoading(false);
      setPageToken(pageToken + 1);
    } catch (error) {
      setIsLoading(false);
      setErrMessage(error.message.toString());
      console.log(error);
    }
  };
  const getNextSingers = async () => {
    setNextLoading(true);
    if (moreLoading) {
      try {
        const response = await calamus.get("getartist.php", {
          params: {
            page: pageToken,
          },
        });
        setSingers([...singers, ...response.data.artists]);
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
    getSingers();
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
        data={singers}
        keyExtractor={(item, index) => item.artist_id + index.toString()}
        renderItem={({ item }) => {
          return <SingerCard singer={item} />;
        }}
        numColumns={numberColumn}
        ListFooterComponent={FooterLoading}
        onEndReachedThreshold={0.1}
        onEndReached={getNextSingers}
        removeClippedSubviews={true}
        initialNumToRender={10}
      />
      <AdmobBanner />
    </>
  );
};
