import React, { useContext } from "react";
import { View, Dimensions } from "react-native";

import Svg, { Line, Circle, Text as SVGText } from "react-native-svg";
import { ColorContext } from "../context/color-context";

const width = Dimensions.get("window").width;

export const Chord = (props) => {
  const { customColor } = useContext(ColorContext);
  const code = props.code.split("-");
  const reverseArray = code.reverse();

  const filteredArray = code.filter((v) => {
    return v !== "x" && v !== "0";
  });

  const largestFret = filteredArray.reduce((x, y) => {
    return parseInt(y) > parseInt(x) ? parseInt(y) : parseInt(x);
  });

  const smallestFret = filteredArray.reduce((x, y) => {
    return parseInt(y) < parseInt(x) ? parseInt(y) : parseInt(x);
  });

  const finalArray = reverseArray.map((u) => {
    if (u === "x" || u === "0") {
      return u;
    }
    if (largestFret < 6) {
      return parseInt(u);
    }
    return parseInt(u) - smallestFret + 1;
  });

  return (
    <View
      {...props}
      style={{
        transform: [{ rotate: "90deg" }],
        width: width,
        height: width * (7 / 9),
        paddingTop: 10,
        marginTop: 30,
        ...props.style,
      }}
    >
      <Svg
        viewBox="-37.5 -50 250 350"
        width="100%"
        height="100%"
        preserveAspectRatio="xMinYMin meet"
        style={{ backgroundColor: "white" }}
      >
        <SVGText
          fill="black"
          fontSize="17"
          fontWeight="bold"
          x={195}
          y={10}
          textAnchor="middle"
        >
          {largestFret > 5 && smallestFret + "th"}
        </SVGText>
        {/* 6  Strings */}
        <Line x1="0" y1="0" x2="0" y2="250" stroke="gray" strokeWidth="2" />
        <Line x1="35" y1="0" x2="35" y2="250" stroke="gray" strokeWidth="2" />
        <Line x1="70" y1="0" x2="70" y2="250" stroke="gray" strokeWidth="2" />
        <Line x1="105" y1="0" x2="105" y2="250" stroke="gray" strokeWidth="2" />
        <Line x1="140" y1="0" x2="140" y2="250" stroke="gray" strokeWidth="2" />
        <Line x1="175" y1="0" x2="175" y2="250" stroke="gray" strokeWidth="2" />
        {/* 5 frets  */}
        {largestFret <= 5 ? (
          <Line x1="0" y1="0" x2="175" y2="0" stroke="black" strokeWidth="7" />
        ) : (
          <Line x1="0" y1="0" x2="175" y2="0" stroke="black" strokeWidth="2" />
        )}

        <Line x1="0" y1="50" x2="175" y2="50" stroke="gray" strokeWidth="2" />
        <Line x1="0" y1="100" x2="175" y2="100" stroke="gray" strokeWidth="2" />
        <Line x1="0" y1="150" x2="175" y2="150" stroke="gray" strokeWidth="2" />
        <Line x1="0" y1="200" x2="175" y2="200" stroke="gray" strokeWidth="2" />
        <Line x1="0" y1="250" x2="175" y2="250" stroke="gray" strokeWidth="2" />
        {/* chords positions */}
        {finalArray.map((u, v) => {
          const yPosition = u == "x" ? 0 : u;
          const xPosition = (5 - v) * 35;

          if (u == "x") {
            return (
              <SVGText
                fill="black"
                fontSize="20"
                fontWeight="bold"
                x={xPosition}
                y={-5}
                textAnchor="middle"
                key={v.toString()}
              >
                x
              </SVGText>
            );
          } else if (u == "0") {
            return (
              <SVGText
                fill="black"
                fontSize="20"
                x={xPosition}
                y={-5}
                textAnchor="middle"
                key={v.toString()}
              >
                0
              </SVGText>
            );
          } else {
            return (
              <Circle
                cx={xPosition}
                cy={yPosition * 50 - 25}
                r="15"
                fill={customColor}
                key={v.toString()}
              />
            );
          }
        })}
      </Svg>
    </View>
  );
};
