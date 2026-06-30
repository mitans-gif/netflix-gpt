import React from 'react'
import VideoTitle from './VideoTitle'
import VideoBackground from './VideoBackground'
import { useSelector } from 'react-redux';

const MainContainer = () => {
      console.log("MainContainer rendered");
      
      const movies = useSelector(
         (store) => store.movies?.nowPlayingMovies
        );
        console.log(movies);
        if(!movies) return;
        const mainmovie=movies[3];
        const {original_title,overview,id}=mainmovie;
        return (
          <div className="relative">
            <VideoTitle title={original_title} overview={overview} />
            <VideoBackground id={id} />
        </div>
        )
}

export default MainContainer;