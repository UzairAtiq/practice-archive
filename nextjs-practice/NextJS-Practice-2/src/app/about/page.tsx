"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
const About = () => {
  const router = useRouter();
  // usig use router we can also change the url if we want it to happen progrmatically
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
    <button onClick={routerEvent}>Click me!</button>
  </div> );
}
 
export default About;