import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CharacterCard from './components/CharacterCard.jsx'
import HomePage from './components/HomePage.jsx'
import CharacterPage from './components/characterPage.jsx'

const router = createBrowserRouter([{
  path: "/",
  element : <HomePage/>
},
{
  path:"/characters",
  element:<CharacterPage/>
}
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
 <RouterProvider router = {router}/>
  </StrictMode>
)

