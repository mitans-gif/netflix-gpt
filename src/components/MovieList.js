import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({ title, movieList }) => {
   if (!movieList) {
    return null;
  }
  return (
    <div className="px-10 mb-8">
      <h1 className="text-white text-lg md:text-3xl font-bold mb-4">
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