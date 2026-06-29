import { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { addTrailerMovies } from '../utils/moviesSlice';
import { options } from '../utils/constants';
const useMovieTrailer = (id) => {
    console.log("movie id is: ",id)
  const dispatch=useDispatch();

  //fetch trailer video && updating the store with trailer video data

    const movieVideo=async ()=>{
        const data=await fetch('https://api.themoviedb.org/3/movie/976573/videos?language=en-US', options);
        const json=await data.json();
        console.log(json)
        const movielist=json.results.filter((video)=>video.type==="Trailer");
        const trailer=movielist.length ? movielist[0] : json.results[0];
        dispatch(addTrailerMovies(trailer));
        console.log(trailer);

    };
    useEffect(() => {
    movieVideo();
}, []);
}

export default useMovieTrailer