import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";

export const ChordDiagramModal = (props) => {
  return (
    <Modal
      transparent={true}
      visible={props.modalVisible}
      {...props}
      animationType="none"
    >
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Text style={styles.header}>Chords included in this song</Text>
          <FlatList
            data={props.chords}
            keyExtractor={(item, index) => {
              return item + index.toString();
            }}
            numColumns={3}
            renderItem={({ item }) => {
              return (
                <View style={styles.chordImage}>
                  <Text>{item}</Text>
                </View>
              );
            }}
          />
          <TouchableOpacity onPress={props.closeModal}>
            <Text style={styles.closeButton}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 100,
    backgroundColor: "rgba(23,23,23,0.7)",
  },
  subContainer: {
    backgroundColor: "white",
    borderRadius: 5,
  },
  header: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    marginTop: 15,
  },
  chordImage: {
    width: 80,
    height: 100,
    margin: 10,
  },
  closeButton: {
    textAlign: "right",
    margin: 20,
    fontSize: 18,
    color: "blue",
  },
});
