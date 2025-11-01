import React, { useEffect, useContext } from "react";
import { ActivityIndicator } from "react-native";
import WebView from "react-native-webview";
import { AdmobBanner } from "../components/admob-banner-component";
import { AdMobInterstitial } from "expo-ads-admob";
import { TimeContext } from "../context/time-context";

export const BlogDetailScreen = ({ route }) => {
  const { timetoShowad } = useContext(TimeContext);
  const { content } = route.params;
  const interstitialAdID =
    Platform.OS === "ios"
      ? "ca-app-pub-3940256099942544/4411468910"
      : "ca-app-pub-6762509980018216/1961243610";

  useEffect(() => {
    loadInter();
  }, []);

  const loadInter = async () => {
    if (timetoShowad.current === 4) {
      try {
        await AdMobInterstitial.setAdUnitID(interstitialAdID);
        await AdMobInterstitial.requestAdAsync();
        await AdMobInterstitial.showAdAsync();
      } catch (e) {
        console.log(e);
      }
    }
  };

  return (
    <>
      <WebView
        originWhitelist={["*"]}
        source={{
          html:
            '<meta name="viewport" content="initial-scale=1.0, maximum-scale=1.0">' +
            content,
        }}
        scalesPageToFit={false}
        startInLoadingState={true}
        renderLoading={() => {
          return (
            <ActivityIndicator
              animating={true}
              size={25}
              color="#00d1ff"
              style={{ position: "absolute", top: 10, left: "50%" }}
            />
          );
        }}
      />
      <AdmobBanner />
    </>
  );
};
