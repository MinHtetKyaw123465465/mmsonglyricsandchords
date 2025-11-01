import React, { useContext } from "react";
import { FlatList } from "react-native";
import { SongCard } from "../components/song-card-component";
import { SongsContext } from "../context/song-offline-context";

export const OfflineScreen = () => {
  const { songs, addData, removeData } = useContext(SongsContext);

  if (songs === null || songs.length === 0) {
    return null;
  }
  return (
    <FlatList
      data={songs}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => {
        return <SongCard song={item} />;
      }}
    />
  );
};
