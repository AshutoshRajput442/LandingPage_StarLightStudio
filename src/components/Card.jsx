import React from "react";
// import Button  from '@mui/material/Button';

const Card = ({ movie }) => {
  return (
    <div
      className="bg-gray-800 shadow-lg rounded-lg p-5
 "
    >
      {/* Poster */}
      {movie.Poster !== "N/A" && (
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="rounded w-full h-[300px] object-cover mb-3"
        />
      )}

      {/* Info BELOW image */}
      <div className="text-left">
        <h2 className="text-white text-xl font-bold mb-2 truncate">
          {movie.Title}
        </h2>
        <p className="text-gray-400 mb-1">
          <strong>Year:</strong> {movie.Year}
        </p>
        <p className="text-gray-400 mb-1 truncate">
          <strong>Genre:</strong> {movie.Type}
        </p>
        {/* <p className="text-sm text-gray-600 mt-1 line-clamp-3">{movie.Plot}</p> */}
        <p className="text-gray-400 mb-1">
          <strong>IMDb ID:</strong> {movie.imdbID}
        </p>
      </div>
      {/* <Button variant="contained" color="primary">
          Watch Now
        </Button> */}
    </div>
  );
};

export default Card;
