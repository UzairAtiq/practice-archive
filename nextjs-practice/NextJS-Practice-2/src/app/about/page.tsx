"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
const About = () => {
  const router = useRouter();
  
  const [count,setCount] = useState<number>(0);
  let c = count;
  const routerEvent = () => {
    // router.push("/")
    // const newCount = count+1;
    setCount(count+1);

    console.log(c);
    if(c===5){
      router.push("/products/1")
    }
  }
  return ( <div>
    <button onClick={routerEvent}>Click</button>
  </div> );
}
 
export default About;