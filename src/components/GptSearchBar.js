import React, { useRef } from 'react'
import lang from '../utils/languageConstant'
import { useDispatch, useSelector } from 'react-redux'
import ai from '../utils/geminiai'
import { options } from '../utils/constants'
import { addGPTMoviesResults } from '../utils/gptSlice'

  const searchMovieTMDB=async (movie)=>{
    const data=await fetch( `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movie.trim())}&include_adult=false&language=en-US&page=1`,options);
    const json=await data.json();
    return json.results;
  }

const GptSearchBar = () => {
  const dispatch=useDispatch();
  const languagekey=useSelector(store=>store.config.lang)
  const searchText=useRef(null);
  const handleGPTSearchClick=async ()=>{
    console.log(searchText.current.value);
  const query = `
You are a Netflix movie search assistant.

User search: "${searchText.current.value}"

If the query is the name of a movie, include that movie first.
Then recommend 4 similar movies.

If the query is a genre, mood, actor, director, or theme, recommend 5 relevant movies.

Return only movie titles separated by commas.

Example:
Baahubali: The Beginning,Baahubali 2: The Conclusion,RRR,KGF: Chapter 1,Kantara
`;
      const getResults = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: query,
    });
    if(!getResults) return;
    const gemMovies = getResults.text.split(",");
    console.log(gemMovies);
    const promiseArray= gemMovies.map((movie)=>searchMovieTMDB(movie)); 
    const tmdbResults=await Promise.all(promiseArray);
    console.log("the results are:-",tmdbResults);
    dispatch(addGPTMoviesResults({movieNames:gemMovies,movieResults:tmdbResults}));
  }



  return (
    <div className='pt-[35%] md:pt-[10%] flex justify-center'>
        <form className='w-full md:w-1/2 bg-black grid grid-cols-12' onSubmit={(e)=>e.preventDefault()}>
            <input ref={searchText} type="text" className='p-4 m-4 col-span-9' placeholder={lang[languagekey].gptSearchPlaceholder}/>
            <button className='py-2 px-4 bg-red-700 text-white rounded-lg col-span-3 m-4' onClick={handleGPTSearchClick}>
              {lang[languagekey].search}
              </button>
        </form>
    </div>
  )
}

export default GptSearchBar