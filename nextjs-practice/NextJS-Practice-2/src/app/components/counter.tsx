'use client';
import { useState } from "react";

const Counter = () => {
  const [count,setCount] = useState(0);
  const clickHandler = (count:number) => {
    setCount(count+1);
    console.log(count)
  }
  console.log("COunter");
  return ( <button onClick={()=>clickHandler(count)}>
    Click me!
  </button> );
}
 
export default Counter;