import { useState, useEffect } from "react";
import { useDebounce } from "react-use";
import "./index.css";
import "./App.css";
import Search from "./components/search.jsx";
import LoadingIcon from "./components/loading.jsx";
import MovieCard from "./components/MovieCard.jsx";
const App = () => {
  const [searchTerm, setSearchTerm] = useState(""); // State to hold the search term
  const [errorMessage, setErrorMessage] = useState(null); // State to hold error messages
  const [moviesList, setMoviesList] = useState([]); // State to hold the movies list
  const [loading, setLoading] = useState(false); // State to hold loading status
  const [debounceSearchTerm , setdebounceSearchTerm] = useState("");

  useDebounce(()=>{
    setdebounceSearchTerm(searchTerm)} , 500 , [searchTerm
    ]
  )

  const API_BASE_URL = "https://api.themoviedb.org/3"; // Base url for API
  const API_KEY = import.meta.env.VITE_TMBD_API_KEY; // API key from environment variables
  // API options for fetch requests
  const API_OPTIONS = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
  };
  // function to fetch movies from the API
  const fetchMovies = async (query = '') => {
    setLoading(true); // setting loading to true
    setErrorMessage(null); // resetting error message
    try {
      const endpoint = query ? 
      `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` // encodes into utf=8 so no matter what garbage our search term is it is still searched properly
      : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`; // endpoint for fetching popular movies
      const response = await fetch(endpoint, API_OPTIONS); // fetching data from the API

      if (!response.ok) {
        // checking if the response is ok
        throw new Error("Error Fetching Movies");
      }
      const data = await response.json(); // converting response to JSON
      if (data.Response === "False") {
        // checking if response is false
        setErrorMessage(data.Error || "Failed to fetch movies");
        setMoviesList([]); // setting movies list to empty array
        return;
      }

      setMoviesList(data.results || []); // setting moviess list to results from the API or empty array if no reuslts
    } catch (error) {
      console.log("Error fetching movies:", error);
    } finally {
      setLoading(false); // stopping the loading whatever happens
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);
  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <img src="./hero-img.png" alt="" />
        <header>
          <h1>
            Find <span className="text-gradient">Movies</span>You'll Enjoy
            Without The Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section className="all-movies">
          <h2 className="mt-[40px]">All movies</h2>
          {loading ? (
            <LoadingIcon/>
          ) : errorMessage ? (

            <li className="error-message">{errorMessage}</li>
          ) : (
            <ul className="flex-gap-4">
              {moviesList.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>

        {/* <h1>{searchTerm}</h1> */}
      </div>
    </main>
  );
};

export default App;
