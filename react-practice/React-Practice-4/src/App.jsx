import { useMemo, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useContext } from "react";
import { contextCOunter } from "../context/context";
import Demo from "./components/demo";
import Navbar from "./components/navbar";
const nums = new Array(20000000).fill(0).map((_,i)=> {
return {
  index : i,
  isMagical : i===19000000
}
}) 
const App = () => {
  const [count,setcounter] = useState(0);
  const [numbers,setNumbers] = useState(nums);
const Magical = numbers.find(item=>item.isMagical===true)
  // const Magical = useMemo(()=> numbers.find(item=>item.isMagical===true),[numbers])
  return (
    <contextCOunter.Provider value={{count,setcounter}}>
      <div>
<div>Magfiacl Number is {Magical.index}</div>
        Main
        <Navbar/>
        <div>

          {count}
        </div>
      </div>
    </contextCOunter.Provider>
  );
};

export default App;
