import React from "react";
const Buttons = ({setCount,count}) => {
  return (
    <div>
      <button onClick={()=> setCount(count+1)}>Next</button>
      <button onClick={()=> setCount(count-1)}>Previous</button>
      <button onClick={()=> setCount(1)}>First</button>
      <button onClick={()=> setCount(6)}>Last</button>
  
    </div>
  );
};

export default Buttons;
