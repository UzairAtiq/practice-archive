import { useEffect, useState } from "react";
import "../src/App.css";
import MovieCard from "../components/movieCard";
import Button from "./button";
import { Mycontext } from "../context/context";

const API_KEY = import.meta.env.VITE_TMBD_API_KEY;
console.log(API_KEY);
const BASE_URL = "https://api.themoviedb.org/3";
let endpoint = `${BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`;

const pageParam = (query) => {
  query
    ? (endpoint = `${BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=${query}&sort_by=popularity.desc`)
    : (endpoint = `${BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`);
};

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
const MoviePage = () => {
  const [movie, setMovie] = useState([]);
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(1);
  const fetchMovie = async () => {
    const response = await fetch(endpoint, API_OPTIONS);
    if (!response.ok) {
      console.log("Error fetfching Data!");
    }
    const data = await response.json();
    setMovie(data.results);
  };
  console.log(movie);
  useEffect(() => {
    pageParam(query);
    fetchMovie();

    console.log(endpoint);
  }, [query]);
  return (
   <Mycontext.Provider value = {{count,setCount}}>
        <div>
      <div className="movie-grid">
        {movie.map((item, index) => (
          <MovieCard
            key={index}
            name={item.original_title}
            image={item.poster_path}
          />
        ))}
        <Button setquery={setQuery} setcount={setCount} count={count} />
        {console.log(count)}
        {console.log}
      </div>
    </div>
   </Mycontext.Provider>

  );
};

export default MoviePage;
