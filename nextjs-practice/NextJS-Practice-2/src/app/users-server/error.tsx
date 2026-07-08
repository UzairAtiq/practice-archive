"use client"
import { useEffect } from "react";

const Error = ({error} : { error : Error }) => {
  useEffect(()=>{
    console.log(error);
     },[error]);
  return ( 
<div className="text-amber-300">Error fetching users data</div>
  )

 }
 
export default Error;