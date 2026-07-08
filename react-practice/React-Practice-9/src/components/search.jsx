import React from "react";
// sfc imr
const Search = ({ searchTerm, setSearchTerm }) => {
  return <div className="search">
    <div>
      <img src="./search.svg" alt="Search" />
    <input type="text"
    placeholder="Search Through Thousands Of Movies"
    value={searchTerm}
    onChange={(event) => 
      setSearchTerm(event.target.value)
    }
    />
    </div>
    
    </div>;
};
export default Search;

