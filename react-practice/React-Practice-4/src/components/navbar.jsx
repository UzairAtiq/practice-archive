import React from 'react';
import Demo from './demo';
import { useContext } from 'react';
import { contextCOunter } from '../../context/context';
const Navbar = () => {
  const value = useContext(contextCOunter);
  return ( <div>

    This is the navbar
    {value.count}
    <Demo/>
  </div> );
}
 
export default Navbar;