import React from "react";
import { Link } from "react-router-dom";
const Button = ({setcount,setquery,count}) => {
  const handleClickNext = () => {
    setcount(count+1);
    setquery(count);
  }
  const handleClickPrev = () => {
    const newCount = count - 1 <=0? count = 1 : count-1;
    setcount(newCount);
    setquery(newCount);
  }
  return (
    <div>
      <button onClick={handleClickNext}>
    Next Page
      </button>
      <button onClick={handleClickPrev}>
    Back Page
      </button>
      <button >
        <Link to="/login">Go to Login</Link>
      </button>
    </div>
  );
};

export default Button;