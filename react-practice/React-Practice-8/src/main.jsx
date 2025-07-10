import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Profiles from './components/profiles.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import ProfilePage from './components/profilePage.jsx'

const router = createBrowserRouter([{
  path: '/',
  element : <App/>,
  errorElement :<  NotFoundPage/>
},
{
  path:'/profiles',
  element : <Profiles/>,
  children : [{
     path:'/profiles/:profileID',
  element : <ProfilePage/>
}]
},

])
//Bascially we are telling the code editor to get the div  by id root and then render whatever we will write inside this - basically this is the entry point for react to inject into html 
// By using router provider we can have multiple page react applicationa and we are making the router equal to the router we defined above and using that we can naviagate to mulitiple pages in react 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider  router = {router}/> 
  </StrictMode>,
)
