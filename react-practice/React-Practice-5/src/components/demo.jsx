import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
const Demo = () => {
 const [userName,setUserName] = useState('');
 const [cookies,serCookies,removeCookie] = useCookies(['username']);
  return ( 
    
   );
}
 
export default Demo;