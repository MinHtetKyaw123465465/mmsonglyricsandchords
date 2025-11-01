import React from "react";
import { StatusBar, SafeAreaView } from "react-native";

export const SafeArea = ({ children, style }) => {
  if (StatusBar.currentHeight) {
    return (
      <SafeAreaView
        style={{ flex: 1, marginTop: StatusBar.currentHeight, ...style }}
      >
        {children}
      </SafeAreaView>
    );
  }

  return <SafeAreaView style={{ flex: 1, ...style }}>{children}</SafeAreaView>;
};
