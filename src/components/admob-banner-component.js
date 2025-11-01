import React from "react";
import { View } from "react-native";
import { AdMobBanner } from "expo-ads-admob";
import { Platform } from "react-native";

const adunitId =
  Platform.OS == "ios"
    ? "ca-app-pub-3940256099942544/2934735716" // generate IOS Admob banner Id
    : "ca-app-pub-6762509980018216/7253932898"; // generate android Admob banner id

export const AdmobBanner = () => {
  return (
    <View style={{ width: "100%", backgroundColor: "white" }}>
      <AdMobBanner
        bannerSize="smartBannerPortrait"
        adUnitID={adunitId} // replace with ^^ adunitID
        servePersonalizedAds={false}
        onDidFailToReceiveAdWithError={() => console.log("errror")}
        style={{ alignSelf: "center" }}
      />
    </View>
  );
};
