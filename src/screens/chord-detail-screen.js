import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

import Swiper from "react-native-swiper";

import ChordTypes from "../../assets/ChordTypeEntity.json";
import Chords from "../../assets/ChordEntity.json";

import { Chord } from "../components/chord-component";
import { AdmobBanner } from "../components/admob-banner-component";
import { AdMobInterstitial } from "expo-ads-admob";
import { TimeContext } from "../context/time-context";

const width = Dimensions.get("window").width;

export const ChordDetailScreen = ({ route }) => {
  const { timetoShowad } = useContext(TimeContext);
  const interstitialAdID =
    Platform.OS === "ios"
      ? "ca-app-pub-3940256099942544/4411468910"
      : "ca-app-pub-6762509980018216/1961243610";
  const [chordType, setChordType] = useState("maj");
  const [chordName, setChordName] = useState("Major");

  const { majorCode } = route.params;
  const features = ChordTypes.features;

  useEffect(() => {
    loadInter();
  }, []);

  const array = Chords.features.filter((x) => {
    return x.properties.root === majorCode && x.properties.type === chordType;
  });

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
    <View style={styles.mainContainer}>
      <View style={styles.secondContainer}>
        <View style={styles.pagerContainer}>
          <Swiper style={styles.pagerStyle}>
            {array.map((x, y) => {
              return <Chord key={y.toString()} code={x.properties.code} />;
            })}
          </Swiper>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.nameText}>
            Name -{majorCode} {chordName}
          </Text>
          <Text style={styles.codeText}>
            Code - {majorCode}
            {chordType}
          </Text>
          <Text style={styles.noteText}>
            (Scroll picture left to see alternative styles)
          </Text>
        </View>
      </View>
      <FlatList
        data={features}
        keyExtractor={(item, index) => item.toString() + index}
        numColumns={3}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              style={styles.chordEntityButton}
              onPress={() => {
                setChordType(item.properties.code);
                setChordName(item.properties.name);
              }}
            >
              <Text style={{ color: "green" }}>
                {majorCode}
                {item.properties.code}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
      <AdmobBanner />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  pagerContainer: {
    height: width * (7 / 10.5),
    width: width,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  pagerStyle: {
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
  },
  textContainer: {
    justifyContent: "center",
    paddingLeft: 10,
    backgroundColor: "white",
    paddingBottom: 10,
  },
  nameText: {
    color: "gray",
  },
  codeText: {
    color: "gray",
  },
  noteText: {
    fontSize: 11,
    fontStyle: "italic",
    marginTop: 5,
  },
  chordEntityButton: {
    backgroundColor: "white",
    flex: 1,
    padding: 10,
    margin: 1,
  },
});
