import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from "./Card";

const API_KEY = "1c50dc19";
const API_URL = "https://www.omdbapi.com/";

// Fallback static movies
const fallbackMovies = [
  {
    Title: "Cosmic Journey",
    Poster:"https://www.dreamscapecinema.com/wp-content/uploads/2018/04/cosmic-journey-tv-poster1.jpg",
    Plot: "An interstellar adventure to save humanity.",
    Genre: "Sci-Fi",
    Year: "2022",
    Runtime: "120 min",
  },
  {
    Title: "Mystic Realms",
    Poster:"https://m.media-amazon.com/images/M/MV5BMTg4MDk1ODExN15BMl5BanBnXkFtZTgwNzIyNjg3MDE@._V1_SX300.jpg",
    Plot: "A fantasy epic of magic and destiny.",
    Genre: "Fantasy",
    Year: "2021",
    Runtime: "130 min",
  },
  {
    Title: "Urban Shadows",
    Poster:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    Plot: "A thrilling tale of crime and redemption.",
    Genre: "Thriller",
    Year: "2020",
    Runtime: "110 min",
  },
];

const FeaturedMovieSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [exactMatch, setExactMatch] = useState(null);
  const [showPredefined, setShowPredefined] = useState(true);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm.trim() === "") {
        setResults([]);
        setExactMatch(null);
        setShowPredefined(true); // Show fallback movies when input is cleared
        return;
      }
      setShowPredefined(false); // Hide fallback movies when searching
      fetchSearchResults(searchTerm);
      fetchExactMatch(searchTerm);
    }, 500); // debounce: 0.5 sec delay after typing
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  const fetchSearchResults = async (query) => {
    try {
      const res = await axios.get(`${API_URL}?apikey=${API_KEY}&s=${query}`);
      if (res.data.Response === "True") {
        setResults(res.data.Search);
      } else {
        setResults([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchExactMatch = async (query) => {
    try {
      const res = await axios.get(`${API_URL}?apikey=${API_KEY}&t=${query}`);
      if (res.data.Response === "True") {
        setExactMatch(res.data);
      } else {
        setExactMatch(null);
      }
    } catch (err) {
      console.error(err);
    }
     
  };

  return (
    <section id="featured" className="py-16 px-4 md:px-8">
      <h2 className="text-4xl font-bold text-center mb-8">Featured Movies</h2>
      <div className="max-w-7xl mx-auto mb-8">  
        <input
          type="text"
          id="movieSearch"
          placeholder="Search movies..."
          className="w-full max-w-md mx-auto p-3 bg-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {showPredefined ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {fallbackMovies.map((movie, idx) => (
            <div
              key={idx}
              className="movie-card bg-gray-800 rounded-lg overflow-hidden shadow-lg"
            >
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-100 h-100 object-contain object-top"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{movie.Title}</h3>
                <p className="text-gray-400 mb-4">{movie.Plot}</p>
                <button
                  onClick={() =>
                    window.open(
                      "https://www.youtube.com/embed/dQw4w9WgXcQ",
                      "_blank"
                    )
                  }
                  className="text-red-500 hover:text-red-400"
                >
                  Watch Trailer
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {results.map((movie, index) => (
            <Card key={index} movie={movie} />
          ))}
          {exactMatch && !results.some((m) => m.imdbID === exactMatch.imdbID) && (
            <Card movie={exactMatch} />
          )}
        </div>
      )}
      <div
        id="errorMessage"
        className="text-center text-red-500 mt-4 hidden"
      >
        No movies found or an error occurred. Please try again.
      </div>
    </section>
  );
};

export default FeaturedMovieSection;
