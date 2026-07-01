import { useDispatch, useSelector } from "react-redux";
import { options } from "../utils/constants";

import { addTopRatedMovies } from "../utils/moviesSlice";
import { useEffect } from "react";
const useTopRated=()=>{
      const dispatch=useDispatch();
      const TopRated=useSelector(store=>store.movies.TopRatedMovies);
  const getTopRated = async () => {
  try {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",
      options
    );
    const json = await data.json();
    const action = addTopRatedMovies(json.results);
dispatch(action);
  } catch (err) {
    console.error(err);
  }
};
  useEffect(()=>{
    !TopRated && getTopRated();
  },[]);
}

export default useTopRated;