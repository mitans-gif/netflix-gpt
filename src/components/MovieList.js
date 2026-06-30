import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({ title, movieList }) => {
   if (!movieList) {
    console.log(title, movieList);
    return null;
  }
  console.log("Movielist is eual to",movieList);
  return (
    <div className="px-10 mb-8">
      <h1 className="text-white text-2xl font-bold mb-4">
        {title}
      </h1>

      <div className="overflow-x-scroll scrollbar-hide">
        <div className="flex gap-3">
          {movieList.map((movie) => (
            <MovieCard
              key={movie.id}
              posterPath={movie.poster_path}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default MovieList