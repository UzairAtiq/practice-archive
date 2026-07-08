import React from 'react';
import { NavLink , Outlet} from 'react-router-dom';
const profilesArr = [1,2,3,4,5]
const Profiles = () => {
  return ( <div className='flex gap-20'>
    <div className='flex flex-col gap-2 text-9xl text-white '>
    {profilesArr.map((profiles) => (
      <NavLink className={({isActive}) => isActive? 'text-blue-500' : ''} key={profiles} to={`/profiles/${profiles}`}>Profile{profiles}</NavLink>
    ))}
    </div>
    <Outlet/>
  </div> );
}
 
export default Profiles;
