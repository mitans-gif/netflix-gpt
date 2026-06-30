import { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { addTrailerMovies } from '../utils/moviesSlice';
import { options } from '../utils/constants';
const useMovieTrailer = (id) => {
    console.log("movie id is: ",id)
  const dispatch=useDispatch();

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
            console.log(trailer.key);

    };
    useEffect(() => {
    movieVideo();
}, []);
}

export default useMovieTrailer