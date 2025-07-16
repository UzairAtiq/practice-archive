import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { AccordionDemo } from './components/check';
import ButtonShad from './components/ui/buttonShad';

const App = () => {
  return ( <div >
    <AccordionDemo/>
    <ButtonShad/>
  </div> );
}
 
export default App;