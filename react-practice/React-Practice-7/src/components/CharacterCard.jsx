import React from "react";
const CharacterCard = ({ character: { name, ki, maxKi, race, image } }) => {
  return (
    <div>
      <div className="characterContent ">
        <h2 className="mt-3  font-extrabold">
          <span className="textHead">Name:</span><span className="textSub">{name}</span> 
        </h2>
        <div>
          <p className="mt-3 font-extrabold">
            <span className="textHead">KI:</span> <span className="textSub">{ki}</span>
          </p>
        </div>
        <div className="mt-3 font-extrabold">
          <span className="textHead">MaxKI:</span> <span className="textSub">{maxKi}</span>
        </div>
        <div className="mt-3 font-extrabold">
          <span className="textHead">Race: </span>
          <span className="textSub">{race}</span>
        </div>
      </div>
      <div className="imageChar">
        {" "}
        <img src={image} alt="" />{" "}
      </div>
    </div>
  );
};

export default CharacterCard;
