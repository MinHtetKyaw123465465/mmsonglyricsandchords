import React, { useRef, createContext } from "react";

export const TimeContext = createContext();

export const TimeContextProvider = ({ children }) => {
  const times = useRef(0);

  const addTime = () => {
    if(times.current >= 4){
      times.current = 0;
    }else{
      times.current ++;
    }
  };

  return (
    <TimeContext.Provider value={{ timetoShowad: times, addTime }}>
      {children}
    </TimeContext.Provider>
  );
};
