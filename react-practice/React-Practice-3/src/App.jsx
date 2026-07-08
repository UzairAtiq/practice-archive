import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useDebounce } from 'use-debounce'
import './App.css'

const App = () => {
  const [name,setName] = useState("");
  const [debounceTerm] = useDebounce(name,500)
  
  useEffect(()=>{
    const storedName = localStorage.getItem("Name");
    if(storedName) setName(storedName);
  },[])
  useEffect(()=>{
    sessionStorage.setItem("Name",name)
    localStorage.setItem("Name",name)
  },[name])
  return ( <div className=''>
    Main 
    <p>Please enter your details</p>
    <input type="text" name="" id="" placeholder='Enter Your Name' onChange={(e) => setName(e.target.value)}/>
    
  </div> );
}
 
export default App;