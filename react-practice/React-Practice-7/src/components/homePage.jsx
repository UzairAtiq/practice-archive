import React from 'react';
import { Link } from 'react-router-dom';
const HomePage = () => {
  return ( <div><div>
    Welcome to Uzairs Dragon Ball Z Characters Home page
    </div>
    <div>
      <Link to={"/characters"}>Go to Characters</Link>
    </div>
    </div> );
}
 
export default HomePage;