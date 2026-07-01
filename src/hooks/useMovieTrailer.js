import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addTrailerMovies } from '../utils/moviesSlice';
import { options } from '../utils/constants';
const useMovieTrailer = (id) => {
  const dispatch=useDispatch();
  const TrailerVideo=useSelector(store=>store.movies.trailerMovies);
  //fetch trailer video && updating the store with trailer video data

    const movieVideo=async ()=>{
        const data = await fetch(
         `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
          options
            );

            const json = await data.json();

            const trailer =
            json.results.find(
                video => video.type === "Trailer" && video.site === "YouTube"
            ) || json.results[0];

            if (!trailer) {
            console.log("No trailer available for this movie");
            return;
            }
              dispatch(addTrailerMovies(trailer));
    };
    useEffect(() => {
    !TrailerVideo && movieVideo();
}, []);
}

export default useMovieTrailer