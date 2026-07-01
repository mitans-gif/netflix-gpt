import { createSlice } from "@reduxjs/toolkit";

const moviesSlice=createSlice({
    name:"movies",
    initialState:{
         nowPlayingMovies:null,
         nowPopularMovies:null,
         TopRatedMovies:null,
         UpcomingMovies:null,
         trailerMovies:null,
    },
   
    reducers:{
        addNowPlayingMovies:(state,action)=>{
            state.nowPlayingMovies=action.payload;
        },
        addTrailerMovies:(state,action)=>{
            state.trailerMovies=action.payload;
        },
        addPopularMovies:(state,action)=>{
            state.nowPopularMovies=action.payload;
        },
         addTopRatedMovies:(state,action)=>{
            state.TopRatedMovies=action.payload;
        },
          addUpcomingMovies:(state,action)=>{
            state.UpcomingMovies=action.payload;
        },
    },
});

export default moviesSlice.reducer;
export const {addNowPlayingMovies,addTrailerMovies,addPopularMovies,addTopRatedMovies,addUpcomingMovies}=moviesSlice.actions;