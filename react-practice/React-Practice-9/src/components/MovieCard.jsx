import React from "react";

const MovieCard = ({
  movie: { title, release_date, vote_average, poster_path, original_language },
}) => {
  return (
    <div className="movie-card">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : `/no-poster.png`
        }
        alt="Poster Image"
      />
      <div className="mt-4 text-amber-100">
        {title}
        <div className="content">
          <div className="rating">
            <img src="/star.svg" alt="Star=icon" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>
          <span>•</span>
          <p className="lang">{original_language}</p>
          <span>•</span>
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
