import React, { useState, useEffect, useContext } from "react";
import {
  StyleSheet,
  View,
  Text,
  ToastAndroid,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { AdmobBanner } from "../components/admob-banner-component";
import { FAB } from "../components/floating-action-button";
import { AdMobInterstitial } from "expo-ads-admob";
import { TimeContext } from "../context/time-context";
import { LoadingComponent } from "../components/loading-component";
import calamus from "../api/calamus";
import { SongsContext } from "../context/song-offline-context";

import { WebView } from "react-native-webview";

import { MaterialIcons } from "@expo/vector-icons";
import { ColorContext } from "../context/color-context";

const HEIGHT = Dimensions.get("window").height;

export const LyricDetailScreen = ({ route }) => {
  const { song } = route.params;
  const { timetoShowad } = useContext(TimeContext);
  const { songs, addData, removeData } = useContext(SongsContext);
  const { customColor } = useContext(ColorContext);
  const [songLyrics, setSongLyrics] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fontSize, setFontSize] = useState(12);
  const [changedLyrics, setChangedLyrics] = useState("");
  const [scrollRate, setScrollRate] = useState(30);

  const interstitialAdID =
    Platform.OS === "ios"
      ? "ca-app-pub-3940256099942544/4411468910"
      : "ca-app-pub-6762509980018216/1961243610";
  const isFavourites = songs.find((item) => item.song_id == song.song_id);

  const setOfflineLyrics = () => {
    if (isFavourites) {
      setSongLyrics(JSON.parse(isFavourites.song_lyrics));
    } else {
      setIsLoading(true);
      getLyrics();
    }
    loadInter();
  };

  const htmlCode = `<html>
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>
  </head>
  <style>
    *{
      font-size:${fontSize}px;
    }
      .chunk {
        float: left;
        white-space:pre;
      }
      .chord {
        color: ${customColor};
        font-weight:bold;
      }
      .line {
        clear: both;
        display:block;
        height:${fontSize * 1.7}px;
      }
      .others{
        clear:both;
        font-weight:bold;
      }
      .others .chord{
        font-weight:bold;
      }
      body{
        padding:5px;
      }
    #scrollDown{
      border-radius: 5%;
      font-size:25px;
      background-color:yellow;
      border-style:none;
      box-shadow: 0px 0px 5px gray;
      margin-bottom:10px;
      padding:10px;
    }
    #scrollDown:active{
      background-color:gray;
    }
  </style>
  <body ontouchstart="myFunction()">
  <button id="scrollDown">Play &#127926;</button>
    <article id="block">
      ${changedLyrics}
    </article>
    
    <script>
      $(document).ready(function () {   
        $('#scrollDown').on('click',function(){
          const blockHeight = $("#block").outerHeight();
          $("#block").css("margin-bottom", blockHeight*(${fontSize / 20}));
          $("html,body").animate({ scrollTop : blockHeight*(${
            fontSize / 20
          })}, ${scrollRate} * 10000, "linear")
        });
        
      });
      function myFunction() {
          $("#block").css("margin-bottom", "200px");
          $('html,body').stop(true);
        }
    </script>
  </body>
</html>
`;

  const transposeChords = (direction) => {
    if (direction === "up") {
      const hello = changedLyrics.replace(
        /\<span\>(.*?)\<\/span\>/gi,
        (match) => {
          if (match[6] === "C") {
            return match.replace(match[6], "Db");
          } else if (match[6] === "D" && match[7] === "b") {
            return match.replace(match[6] + match[7], "D");
          } else if (match[6] === "D" && match[7] !== "b") {
            return match.replace(match[6], "Eb");
          } else if (match[6] === "E" && match[7] === "b") {
            return match.replace(match[6] + match[7], "E");
          } else if (match[6] === "E" && match[7] !== "b") {
            return match.replace(match[6], "F");
          } else if (match[6] === "F") {
            return match.replace(match[6], "Gb");
          } else if (match[6] === "G" && match[7] === "b") {
            return match.replace(match[6] + match[7], "G");
          } else if (match[6] === "G" && match[7] !== "b") {
            return match.replace(match[6], "Ab");
          } else if (match[6] === "A" && match[7] === "b") {
            return match.replace(match[6] + match[7], "A");
          } else if (match[6] === "A" && match[7] !== "b") {
            return match.replace(match[6], "Bb");
          } else if (match[6] === "B" && match[7] === "b") {
            return match.replace(match[6] + match[7], "B");
          } else if (match[6] === "B" && match[7] !== "b") {
            return match.replace(match[6], "C");
          } else if (match[6] === "/") {
            return match.replace(match[6], "/");
          }
        }
      );
      setChangedLyrics(hello);
    }
    if (direction === "down") {
      const hello = changedLyrics.replace(
        /\<span\>(.*?)\<\/span\>/gi,
        (match) => {
          if (match[6] === "B" && match[7] !== "b") {
            return match.replace(match[6], "Bb");
          } else if (match[6] === "B" && match[7] === "b") {
            return match.replace(match[6] + match[7], "A");
          } else if (match[6] === "A" && match[7] !== "b") {
            return match.replace(match[6], "Ab");
          } else if (match[6] === "A" && match[7] === "b") {
            return match.replace(match[6] + match[7], "G");
          } else if (match[6] === "G" && match[7] !== "b") {
            return match.replace(match[6], "Gb");
          } else if (match[6] === "G" && match[7] === "b") {
            return match.replace(match[6] + match[7], "F");
          } else if (match[6] === "F") {
            return match.replace(match[6], "E");
          } else if (match[6] === "E" && match[7] !== "b") {
            return match.replace(match[6], "Eb");
          } else if (match[6] === "E" && match[7] === "b") {
            return match.replace(match[6] + match[7], "D");
          } else if (match[6] === "D" && match[7] !== "b") {
            return match.replace(match[6], "Db");
          } else if (match[6] === "D" && match[7] === "b") {
            return match.replace(match[6] + match[7], "C");
          } else if (match[6] === "C") {
            return match.replace(match[6], "B");
          } else if (match[6] === "/") {
            return match.replace(match[6], "/");
          }
        }
      );
      setChangedLyrics(hello);
    }
  };

  const changeSongLyrics = () => {
    if (songLyrics.length) {
      let lyricsString = "";

      for (let i = 0; i < songLyrics.length; i++) {
        if (songLyrics[i].type === "nextLine") {
          lyricsString += "<div class='line'></div>";
        }
        if (songLyrics[i].type === "chord") {
          if (
            i !== 0 &&
            songLyrics[i - 1].type !== "chord" &&
            songLyrics[i + 1].type === "nextLine"
          ) {
            lyricsString += '<div class="chunk">';
            lyricsString +=
              '<span class="chord"><span>' +
              songLyrics[i].value +
              ",</span></span><br/><span class='lyric'></span></div>";
          } else if (
            i + 1 === songLyrics.length &&
            songLyrics[i].type === "chord"
          ) {
            lyricsString += '<div class="chunk">';
            lyricsString +=
              '<span class="chord"><span>' +
              songLyrics[i].value +
              "</span></span><br/><span class='lyric'></span></div>";
          } else if (i !== 0 && songLyrics[i - 1].type === "chord") {
            lyricsString +=
              '<span class="chord"><span style="margin-left:2px;">' +
              songLyrics[i].value +
              "</span></span>";
          } else {
            lyricsString += '<div class="chunk">';
            lyricsString +=
              '<span class="chord"><span>' +
              songLyrics[i].value +
              "</span></span>";
          }
        }
        if (songLyrics[i].type === "text") {
          if (
            (i !== 0 && songLyrics[i - 1].type === "nextLine") ||
            (i === 0 && songLyrics[i].type === "text")
          ) {
            lyricsString += '<div class="chunk"><span class="chord"></span>';
            lyricsString +=
              '<br/><span class="lyric">' + songLyrics[i].value + "</span>";
            lyricsString += "</div>";
          } else {
            lyricsString +=
              '<br/><span class="lyric">' + songLyrics[i].value + "</span>";
            lyricsString += "</div>";
          }
        }

        if (songLyrics[i].type === "others") {
          let others = songLyrics[i].value;
          lyricsString += "<span class='others'>";
          for (let i = 0; i < others.length; i++) {
            if (others[i].type === "chord") {
              lyricsString +=
                '<span class="chord" style="margin-right:3px;"><span>' +
                others[i].value +
                "</span></span>";
            } else if (others[i].type === "text") {
              lyricsString +=
                "<span class='otherText'>" + others[i].value + "</span>";
            } else if (others[i].type === "nextLine") {
              lyricsString += "";
            }
          }
          lyricsString += "</span>";
        }
      }
      setChangedLyrics(lyricsString);
    }
  };

  const removeToast = () => {
    ToastAndroid.show("Removed from favourites", ToastAndroid.SHORT);
  };

  const addToast = () => {
    ToastAndroid.show("Added to favourites", ToastAndroid.SHORT);
  };

  const increaseFont = () => {
    if (fontSize <= 17) {
      setFontSize(fontSize + 1);
    }
  };
  const decreaseFont = () => {
    if (fontSize >= 11) {
      setFontSize(fontSize - 1);
    }
  };
  const loadInter = async () => {
    if (timetoShowad.current == 2) {
      try {
        await AdMobInterstitial.setAdUnitID(interstitialAdID);
        await AdMobInterstitial.requestAdAsync();
        await AdMobInterstitial.showAdAsync();
      } catch (e) {
        console.log(e);
      }
    }
  };

  const getLyrics = async () => {
    try {
      const fetchlyrics = await calamus.get("songdetail2.php", {
        params: {
          song_id: song.song_id,
        },
      });
      setSongLyrics(fetchlyrics.data.lyrics);
      changeSongLyrics();
      setIsLoading(false);
    } catch (error) {
      setErrorMsg(error.message);
      setIsLoading(false);
    }
  };
  console.log(timetoShowad);
  useEffect(() => {
    setOfflineLyrics();
  }, []);

  useEffect(() => {
    changeSongLyrics();
  }, [songLyrics]);

  if (errorMsg) {
    return (
      <View>
        <Text style={{ color: "red", padding: 10, textAlign: "center" }}>
          {errorMsg}
        </Text>
      </View>
    );
  }

  if (isLoading) {
    return <LoadingComponent />;
  }

  return (
    <>
      {isFavourites ? (
        <TouchableOpacity
          style={{ position: "absolute", right: "3%", top: "3%", zIndex: 100 }}
          onPress={() => {
            removeData(parseInt(song.song_id));
            removeToast();
          }}
        >
          <MaterialIcons name="favorite" size={40} color={customColor} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{ position: "absolute", right: "3%", top: "3%", zIndex: 100 }}
          onPress={() => {
            addData(
              song.song_name,
              song.artist_name,
              JSON.stringify(songLyrics),
              song.song_id
            );
            addToast();
          }}
        >
          <MaterialIcons name="favorite" size={40} color="lightgray" />
        </TouchableOpacity>
      )}
      <WebView
        originWhitelist={["*"]}
        source={{
          html: htmlCode,
        }}
        style={{ flex: 1 }}
        nestedScrollEnabled={true}
        scalesPageToFit={false}
        setBuiltInZoomControls={false}
        setDisplayZoomControls={false}
        javaScriptEnabled={true}
      />
      <FAB
        increaseFont={increaseFont}
        decreaseFont={decreaseFont}
        scrollRate={scrollRate}
        setScrollRate={setScrollRate}
        upChords={() => {
          transposeChords("up");
        }}
        downChords={() => {
          transposeChords("down");
        }}
      />
      <AdmobBanner />
    </>
  );
};

const styles = StyleSheet.create({});
