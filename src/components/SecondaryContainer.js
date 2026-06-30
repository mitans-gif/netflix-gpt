import React from 'react'
import MovieList from './MovieList'
import { useSelector } from 'react-redux'

const SecondaryContainer = () => {
  const Movies=useSelector((store)=>store.movies);
  console.log(Movies);
  return (
  Movies.nowPlayingMovies && (
    <div className='bg-black'>
      <div  className="relative z-20 -mt-188 pl-6"> 
      <MovieList title="Now Playing" movieList={Movies.nowPlayingMovies} />
      <MovieList title="Top Rated Movies" movieList={Movies.TopRatedMovies} />
      <MovieList title="Popular" movieList={Movies.nowPopularMovies} />
      <MovieList title="Upcoming Movies" movieList={Movies.UpcomingMovies} />
      <MovieList title="Horror Movies" movieList={Movies.nowPlayingMovies} />
      </div>
    </div>
  )
)
}

export default SecondaryContainer