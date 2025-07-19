"use client"
import { useEffect } from "react";

const Error = ({error} : { error : Error }) => {
  useEffect(()=>{
    console.log(error);
     },[error]);
  return ( 
<div>Error fetching users data</div>
  )

 }
 
export default Error;