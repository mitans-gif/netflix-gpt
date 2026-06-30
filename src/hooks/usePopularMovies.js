import { useDispatch } from "react-redux";
import { options } from "../utils/constants";

import { addPopularMovies } from "../utils/moviesSlice";
import { useEffect } from "react";
const usePopularMovies=()=>{
      const dispatch=useDispatch();
  const getPopularMovies = async () => {
  try {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      options
    );

    const json = await data.json();

    console.log("Popular API:", json);

    const action = addPopularMovies(json.results);
console.log(action);

dispatch(action);
  } catch (err) {
    console.error(err);
  }
};
  useEffect(()=>{
    getPopularMovies();
  },[]);
}

export default usePopularMovies;