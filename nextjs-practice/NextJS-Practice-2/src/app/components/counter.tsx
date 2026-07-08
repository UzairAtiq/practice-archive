'use client';
import { useState } from "react";
import { useAuth,useUser } from "@clerk/nextjs";
const Counter = () => {
  // const {isLoaded,userId, sessionId ,getToken} = useAuth();
  const {isLoaded , isSignedIn , user} = useUser();
  const [count,setCount] = useState(0); 
  const clickHandler = (count:number) => {
    setCount(count+1);
    console.log(count)
  }

  if(!isLoaded || ! isSignedIn ) {
    return null;
  }
  return ( <button onClick={()=>clickHandler(count)}>
    Click me!
   
  </button> );
}
 
export default Counter;