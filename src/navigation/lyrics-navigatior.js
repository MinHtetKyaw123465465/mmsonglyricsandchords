import React, { useContext } from "react";
import { Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeTabNavigator } from "./home-tab-navigator";
import { LyricDetailScreen } from "../screens/lyrics-detail-screen";
import { BlogDetailScreen } from "../screens/blog-detail-screen";
import { PopularScreen } from "../screens/popular-song-list-screen";
import { AlbumListScreen } from "../screens/album-lists-screen";
import { AlbumSongListScreen } from "../screens/album-song-list-screen";
import { SingerListScreen } from "../screens/singer-list-screen";
import { SingerSongListScreen } from "../screens/singer-song-list-screen";
import { ChordGroupScreen } from "../screens/chords-group-screen";
import { ChordDetailScreen } from "../screens/chord-detail-screen";
import { SearchScreen } from "../screens/search-screen";
import { OfflineScreen } from "../screens/offline-songs-screen";
import { ColorScreen } from "../screens/change-color-screen";
import { ColorContext } from "../context/color-context";

const Stack = createNativeStackNavigator();

export const MainNavigator = () => {
  const { customColor } = useContext(ColorContext);

  return (
    <Stack.Navigator initialRouteName="HomeTab">
      <Stack.Screen
        name="HomeTab"
        component={HomeTabNavigator}
        options={{
          headerTitleStyle: {
            color: customColor,
          },
          headerTitle: "Song Lyrics",
          animation: "none",
        }}
      />
      <Stack.Screen
        name="LyricDetail"
        component={LyricDetailScreen}
        options={({ route }) => ({
          headerTitle: (props) => (
            <View {...props}>
              <Text style={{ color: customColor }}>
                {route.params.song.song_name}
              </Text>
              <Text
                style={{
                  color: customColor,
                  fontSize: 13,
                  fontWeight: "bold",
                }}
              >
                {route.params.song.artist_name}
              </Text>
            </View>
          ),
          headerTitleStyle: {
            color: customColor,
            fontSize: 20,
          },
          animation: "slide_from_right",
        })}
      />
      <Stack.Screen
        name="BlogDetail"
        component={BlogDetailScreen}
        options={{
          headerTitle: "Blog post",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "slide_from_right",
        }}
      />
      <Stack.Screen
        name="Popular"
        component={PopularScreen}
        options={{
          headerTitle: "Popular songs",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "none",
        }}
      />
      <Stack.Screen
        name="AlbumList"
        component={AlbumListScreen}
        options={{
          headerTitle: "Album list",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "none",
        }}
      />
      <Stack.Screen
        name="AlbumSongList"
        component={AlbumSongListScreen}
        options={({ route }) => ({
          headerTitle: (props) => (
            <View {...props}>
              <Text
                style={{
                  color: customColor,
                  fontSize: 13,
                  fontWeight: "bold",
                }}
              >
                {route.params.album.album_name}
              </Text>
            </View>
          ),
          headerTitleStyle: {
            color: customColor,
            fontSize: 20,
          },
          animation: "slide_from_right",
        })}
      />
      <Stack.Screen
        name="SingerList"
        component={SingerListScreen}
        options={{
          headerTitle: "Singers",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "none",
        }}
      />
      <Stack.Screen
        name="SingerSongList"
        component={SingerSongListScreen}
        options={({ route }) => ({
          headerTitle: (props) => (
            <View {...props}>
              <Text style={{ color: customColor, fontWeight: "bold" }}>
                {route.params.singer.artist_name}
              </Text>
            </View>
          ),
          headerTitleStyle: {
            color: customColor,
            fontSize: 20,
          },
          animation: "slide_from_right",
        })}
      />
      <Stack.Screen
        name="ChordGroup"
        component={ChordGroupScreen}
        options={{
          headerTitle: "Chord groups",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "none",
        }}
      />
      <Stack.Screen
        name="ChordDetail"
        component={ChordDetailScreen}
        options={{
          headerTitle: "Chords",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "none",
        }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          headerTitle: "Search songs",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "slide_from_right",
        }}
      />
      <Stack.Screen
        name="Favourites"
        component={OfflineScreen}
        options={{
          headerTitle: "Favourites",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "slide_from_right",
        }}
      />
      <Stack.Screen
        name="Color"
        component={ColorScreen}
        options={{
          headerTitle: "Color Picker",
          headerTitleStyle: {
            color: customColor,
          },
          animation: "slide_from_right",
        }}
      />
    </Stack.Navigator>
  );
};
