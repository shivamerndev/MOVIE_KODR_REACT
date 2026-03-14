import { createSlice } from '@reduxjs/toolkit'

let initialState = {
  value : null,
}
 const peopleSlice = createSlice({
  name: 'person',
  initialState,
    reducers:{
            loadperson:(state,action) =>{
                state.value = action.payload;
            },
            removeperson:(state) =>{
                state.value = null;
            }
  },
})

export const {loadperson,removeperson} = peopleSlice.actions;
export default peopleSlice.reducer;