import React, { useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { useCookies } from 'react-cookie';
const Login = () => {
  const [name,setName] = useState("");
  const [debounceTerm] = useDebounce(name,500)
  const [cookie,setCookie,removeCookie] = useCookies(['user'])
  const handleSetCookie = (e) => {
    const value = e.target.value;
    setName(value);
  }
  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      setName(saved);
    }
  }, []);
  useEffect(()=>{
       setCookie("user",debounceTerm);
    localStorage.setItem("user",debounceTerm);;
    sessionStorage.setItem("user",debounceTerm);
  },[debounceTerm])

  return ( <div>
    Enter Your Name : 
    <div><input type="text" placeholder='Enter Name' onChange={handleSetCookie}/></div>

  </div> );
}
 
export default Login;