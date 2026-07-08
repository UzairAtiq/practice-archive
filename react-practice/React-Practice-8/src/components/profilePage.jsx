import React from 'react';
// In dynamic URLS we can access the dynamic parameter in this case the profileID by usign the useParams hook , we can make a variable named anything and pass the useparams into it , after that we can access all dynamic parameters
import { useParams } from 'react-router-dom';
const ProfilePage = () => {
  const params = useParams();
  return ( 
  <div>
    Profile Page of ID {params.profileID}
  </div> );
}
 
export default ProfilePage;