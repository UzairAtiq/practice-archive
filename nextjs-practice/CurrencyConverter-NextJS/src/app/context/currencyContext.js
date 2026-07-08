"use client"
import { createContext,useState,useContext } from "react";
const CurrencyContext = createContext();
const CurrencyProvider = ({children}) => {
  const [convertedValue,setConvertedValue] = useState();
  return ( 
    <CurrencyContext.Provider value={{convertedValue,setConvertedValue}}>
      {children}
    </CurrencyContext.Provider>
   );
}
export const useCurrency = () =>
  useContext(CurrencyContext);

export {CurrencyProvider};