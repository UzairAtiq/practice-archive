import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AuthCheck from './utils/withAuth'
import Demo from './components/demo'
const App = () => {
  
const ProtectedDemo = AuthCheck(Demo);

  return ( <div className='mt-1'>
    <ProtectedDemo name="uzairr" age="34"/>
  </div> );
}
 
export default App;
