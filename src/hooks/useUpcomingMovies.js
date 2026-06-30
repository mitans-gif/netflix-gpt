import { useDispatch } from "react-redux";
import { options } from "../utils/constants";

import { addUpcomingMovies } from "../utils/moviesSlice";
import { useEffect } from "react";
const useUpcomingMovies=()=>{
      const dispatch=useDispatch();
  const getUpcoming = async () => {
  try {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
      options
    );

    const json = await data.json();

    console.log("Popular API:", json);

    const action = addUpcomingMovies(json.results);
console.log(action);

dispatch(action);
  } catch (err) {
    console.error(err);
  }
};
  useEffect(()=>{
    getUpcoming();
  },[]);
}

export default useUpcomingMovies;