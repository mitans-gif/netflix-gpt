import React from 'react'
import { useSelector } from 'react-redux'
import MovieList from './MovieList';

const GptSuggestion = () => {
  
  const { movieResults, movieNames } = useSelector((store) => store.gpt);
  if (!movieNames || !movieResults) return null;

  return (
    <div className='p-4 m-4 bg-black text-white bg-opacity-75 rounded-lg'>
      <div>
        {movieNames.map((movieName, index) => (
          <MovieList
            key={movieName}
            title={movieName}
            movieList={movieResults[index]}
          />
        ))}
      </div>
    </div>
  );
}

export default GptSuggestion;