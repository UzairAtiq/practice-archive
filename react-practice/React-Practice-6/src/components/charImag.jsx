import React from "react";
const CharImg = ({ image }) => {
  return (
    <div>
      <img src={`https://corsproxy.io/?${image}`} alt="" />
    </div>
  );
};

export default CharImg;
