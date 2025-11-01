import React, { createContext, useEffect, useState } from "react";
import * as SQLite from "expo-sqlite";

const openDatabase = () => {
  const db = SQLite.openDatabase("songsbase.db");
  return db;
};

const db = openDatabase();

export const SongsContext = createContext();

export const SongsContextProvider = ({ children }) => {
  const [songs, setSongs] = useState(null);

  const createTable = () => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS songs (id INTEGER PRIMARY KEY AUTOINCREMENT, song_name TEXT, artist_name TEXT, song_lyrics TEXT, song_id INT)`
        );
      },
      (error) => console.log(error)
    );
  };

  const readData = () => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM songs`,
        null,
        (txoBj, { rows: { _array } }) => {
          setSongs(_array.reverse());
        },
        (txoBj, error) => {
          console.log(error);
        }
      );
    });
  };

  const addData = (song_name, artist_name, song_lyrics, song_id) => {
    db.transaction((tx) => {
      tx.executeSql(
        `INSERT INTO songs (song_name,artist_name,song_lyrics,song_id) values (?,?,?,?)`,
        [song_name, artist_name, song_lyrics, song_id],
        (txobj, resultSet) => {
          setSongs([
            {
              id: resultSet.insertId,
              artist_name,
              song_name,
              song_lyrics,
              song_id,
            },
            ...songs,
          ]);
        },
        (txoBj, error) => console.log("Fucking Error", error)
      );
    });
  };

  const removeData = (song_id) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `DELETE FROM songs where song_id = ?`,
          [song_id],
          (txoBj, { rows: _array }) => {
            setSongs(
              songs.filter((u, v) => {
                return song_id != u.song_id;
              })
            );
          }
        );
      },
      (error) => console.log(error)
    );
  };

  useEffect(() => {
    createTable();
    readData();
  }, []);

  return (
    <SongsContext.Provider value={{ songs, addData, removeData }}>
      {children}
    </SongsContext.Provider>
  );
};
