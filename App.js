import React, { useState } from "react";
import { AppNavigator } from "./src/navigation";
import { enableScreens } from "react-native-screens";
import * as firebase from "firebase";
import { TimeContextProvider } from "./src/context/time-context";
import AppLoading from "expo-app-loading";
import { Asset } from "expo-asset";
import { Image } from "react-native";
import { SongsContextProvider } from "./src/context/song-offline-context";
import { ColorContextProvider } from "./src/context/color-context";

const cacheImages = (images) => {
  return images.map((image) => {
    if (typeof image === "string") {
      return Image.prefetch(image);
    } else {
      return Asset.fromModule(image).downloadAsync();
    }
  });
};

const firebaseConfig = {
  apiKey: "AIzaSyBKHchTritfCmE3wdFm6mypzsBMKEg6cjs",
  authDomain: "guitar-chords-and-lyrics-7fd24.firebaseapp.com",
  projectId: "guitar-chords-and-lyrics-7fd24",
  storageBucket: "guitar-chords-and-lyrics-7fd24.appspot.com",
  messagingSenderId: "625442384884",
  appId: "1:625442384884:web:94df28514d58f36f11e7a1",
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

enableScreens();
export default function App() {
  const [isReady, setIsReady] = useState(false);

  const _loadAssetsAsync = async () => {
    const imageAssets = cacheImages([
      require("./assets/loading.gif"),
      "https://www.calamuseducation.com/lyrics/assets/img/album.jpeg",
      "https://www.calamuseducation.com/lyrics/assets/img/popularSongs.jpeg",
      "https://www.calamuseducation.com/lyrics/assets/img/singer.jpeg",
      "https://www.calamuseducation.com/lyrics/assets/img/chords.jpeg",
    ]);
    await Promise.all([...imageAssets]);
  };

  if (!isReady) {
    return (
      <AppLoading
        startAsync={_loadAssetsAsync}
        onFinish={() => setIsReady(true)}
        onError={console.warn}
      />
    );
  }

  return (
    <ColorContextProvider>
      <SongsContextProvider>
        <TimeContextProvider>
          <AppNavigator />
        </TimeContextProvider>
      </SongsContextProvider>
    </ColorContextProvider>
  );
}
