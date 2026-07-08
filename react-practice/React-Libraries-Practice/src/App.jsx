import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { AccordionDemo } from './components/check';
import ButtonShad from './components/ui/buttonShad';
import { CardDemo } from './components/ui/CardShad';
import { SwitchDemo } from './components/switch';
import { Alert } from 'bootstrap';
import { AlertDialogDemo } from './components/ui/newalert';
import { ModeToggle } from './components/mode-toggle';

const App = () => {
  return ( <div className='bg-gray-950'>
    <AccordionDemo/>
    <ButtonShad/>
    <CardDemo/>
    <SwitchDemo/>
    <AlertDialogDemo/>
    <ModeToggle/>
  </div> );
}
 
export default App;