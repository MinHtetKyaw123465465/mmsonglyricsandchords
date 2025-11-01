import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  Modal,
} from "react-native";

import { SettingCard } from "../components/settings-card-component";

import { Entypo } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import AppDetail from "../../app.json";
import { ColorContext } from "../context/color-context";

export const SettingsScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { customColor } = useContext(ColorContext);
  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          "https://play.google.com/store/apps/details?id=com.moekaung.guitarlyrics&hl=en_US&gl=US",
        url: "https://play.google.com/store/apps/details?id=com.moekaung.guitarlyrics",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <View>
      <SettingCard>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate("Favourites")}
        >
          <MaterialIcons
            name="favorite"
            style={styles.icon}
            color={customColor}
          />
          <Text style={styles.text}>Favourites</Text>
        </TouchableOpacity>
      </SettingCard>
      <SettingCard>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate("Color")}
        >
          <Ionicons
            name="color-palette"
            style={styles.icon}
            color={customColor}
          />
          <Text style={styles.text}>Change color</Text>
        </TouchableOpacity>
      </SettingCard>
      <SettingCard>
        <TouchableOpacity style={styles.iconContainer} onPress={onShare}>
          <Entypo name="share" style={styles.icon} color={customColor} />
          <Text style={styles.text}>Share</Text>
        </TouchableOpacity>
      </SettingCard>

      <SettingCard>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => setModalVisible(true)}
        >
          <AntDesign
            name="exclamationcircle"
            style={styles.icon}
            color={customColor}
          />
          <Text style={styles.text}>About app</Text>
        </TouchableOpacity>
      </SettingCard>

      <Modal
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View>
            <Text style={styles.title}>Guitar chords and Lyrics app</Text>
            <Text>App version - {AppDetail.expo.version}</Text>
            <Text>App developer - Calamus</Text>
          </View>
          <TouchableOpacity
            onPress={() => setModalVisible(!modalVisible)}
            style={styles.closeButton}
          >
            <Text style={styles.closeButtonText}> Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
  },
  icon: {
    fontSize: 30,
    marginHorizontal: 5,
  },
  text: {
    marginLeft: 5,
  },
  modalContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  closeButton: {
    alignItems: "flex-start",
    paddingTop: 10,
  },
  closeButtonText: {
    color: "blue",
    fontSize: 20,
  },
  title: {
    fontSize: 16,
  },
});
