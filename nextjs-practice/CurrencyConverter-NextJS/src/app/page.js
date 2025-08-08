"use client";
import { Button } from "bootstrap";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
const HomePage = () => {
  //Handle routing to Converter
  const router = useRouter();
  const handleClick = () => {
    router.push('/currencyConverter');
  }
  return <div className=" flex justify-center items-center m-32 flex-col">
    <div className="text-4xl font-bold">Welcome to Currency Converter</div>
    <div className="text-2xl"><button className=" text-3xl hover:bg-blue-950 hover:text-amber-100 rounded-2xl" onClick={handleClick}>Go to Converter</button></div>
    </div>;
};

export default HomePage;
