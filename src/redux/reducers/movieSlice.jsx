import { createSlice } from '@reduxjs/toolkit'

let initialState = {
  value : null,
}
 const movielice = createSlice({
  name: 'movie',
  initialState,
    reducers:{
            loadmovie:(state,action) =>{
                state.value = action.payload;
            },
            removemovie:(state) =>{
                state.value = null;
            }
  },
})

export const {loadmovie,removemovie} = movielice.actions;
export default movielice.reducer;