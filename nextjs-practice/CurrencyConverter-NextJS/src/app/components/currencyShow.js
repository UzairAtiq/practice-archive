"use client";
import React, { useState } from "react";
import { useCurrency } from "../context/currencyContext";
const CurrencyBox = ({ selItem, selItemTwo, dataCurr, convertValue }) => {
  const [inputVal, setInputVal] = useState("");
  const { convertedValue, setConvertedValue } = useCurrency();
  //Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    convertValue(inputVal);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col m-20">
          <input className="hover:bg-amber-200 hover:text-black"
            type="text"
            placeholder="Enter Currency to convert"
            onChange={(e) => setInputVal(parseInt(e.target.value))}
          />
          <button className="border-2 rounded-2xl border-amber-950 cursor-pointer" type="submit">Convert</button>
        </div>
      </form>
    </div>
  );
};

export default CurrencyBox;
