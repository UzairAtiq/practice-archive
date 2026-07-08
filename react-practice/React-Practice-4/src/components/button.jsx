import React from 'react';
import { useContext } from 'react';
import { contextCOunter } from '../../context/context';
const Button  = () => {
  const value = useContext(contextCOunter);
  // console.log(value)
  return ( <button onClick={() => value.setcounter((count) => count+1)}>
    Click Me!
  </button> );
}
 
export default Button ;