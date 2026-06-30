import { createSlice } from "@reduxjs/toolkit";

const gptSlice=createSlice({
    name:"gpt",
    initialState:{
        toggleGptButton:false,
    },
    reducers:{
        togglingthebutton:(state)=>{
            state.toggleGptButton=!state.toggleGptButton;
        },
    },
});
export default gptSlice.reducer;
export const {togglingthebutton}=gptSlice.actions;