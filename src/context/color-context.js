import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ColorContext = createContext();

export const ColorContextProvider = ({ children }) => {
  const [customColor, setCustomColor] = useState();

  const storeColor = async (color) => {
    try {
      await AsyncStorage.setItem("@color", color);
      setCustomColor(color);
    } catch (e) {
      console.log(e);
    }
  };

  const getColor = async () => {
    try {
      const color = await AsyncStorage.getItem("@color");
      if (color !== null) {
        setCustomColor(color);
        console.log(color);
      } else {
        setCustomColor("rgb(13, 183, 237)");
      }
    } catch (e) {
      // error reading value
      console.log(e);
    }
  };

  useEffect(() => {
    getColor();
  }, []);

  return (
    <ColorContext.Provider value={{ customColor, storeColor }}>
      {children}
    </ColorContext.Provider>
  );
};
