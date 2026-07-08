"use client";
import { useEffect, useState } from "react";
import DropDownThis from "../components/dropdown";
import DropdownTwo from "../components/dropdownTwo";
import CurrencyBox from "../components/currencyShow";
import { useCurrency } from "../context/currencyContext";
import { Prev } from "react-bootstrap/esm/PageItem";
const API_BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@";
const endpoint = "latest/v1/currencies/usd.json";

const Converter = (inputVal) => {
  const [data, setData] = useState(null);
  const { convertedValue, setConvertedValue } = useCurrency();
  const [selItem, setSelItem] = useState();
  const [selItemTwo, setSelItemTwo] = useState();
  //Handle Fetching

  const fetchCurrData = async () => {
    try {
      let res = await fetch(`${API_BASE_URL}${endpoint}`);
      const json = await res.json();
      setData(json);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  // Handle Conversion
  const convertValue = (inputVal) => {
    if (!data || !data.usd || !selItemTwo) return;
    let targetKey = selItemTwo.toLowerCase();
    let rate = data.usd[targetKey];
    const result = inputVal * rate;
    setConvertedValue(result);
    console.log(result);
  };
  useEffect(() => {
    fetchCurrData();
  }, []);
  return (
    <div className="text-4xl flex flex-col items-center justify-center m-32">
      <DropDownThis selItem={selItem} setSelItem={setSelItem} />
      <DropdownTwo selItemTwo={selItemTwo} setSelItemTwo={setSelItemTwo} />
      <CurrencyBox
        selItem={selItem}
        selItemTwo={selItemTwo}
        dataCurr={data}
        convertValue={convertValue}
      />
      <div>{convertedValue}</div>
    </div>
  );
};

export default Converter;
