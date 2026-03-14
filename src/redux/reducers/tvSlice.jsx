import { createSlice } from '@reduxjs/toolkit'

export const tvSlice = createSlice({
  name: 'tv',
  initialState: {
    value: null,
  },
  reducers: {
    loadtv: (state, action) => {
      state.value = action.payload;
    },
    removetv: (state) => {
      state.value = null;
    }
  },
})
export const { loadtv, removetv } = tvSlice.actions;
export default tvSlice.reducer;