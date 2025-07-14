import React from "react";
const MovieCard = ({ name, image }) => {
  return (
    <div>
      <div className="movie-container mt-5">
        <img
          className="poster"
          src={`https://image.tmdb.org/t/p/w500${image}`}
          alt="Image"
        ></img>
        <div className="movie-title ml-6">Name: {name}</div>
      </div>
    </div>
  );
};

export default MovieCard;
