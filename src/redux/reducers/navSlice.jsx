import { createSlice } from "@reduxjs/toolkit";

const navSlice = createSlice({
    name: "nav",
    initialState: {
        showSideNav: false,
        showTopNav: false,
    },
    reducers: {
        setShowSideNav: (state, action) => {
            state.showSideNav = action.payload
        },
        setShowTopNav: (state, action) => {
            state.showTopNav = action.payload
        }
    }
})

export const { setShowSideNav, setShowTopNav } = navSlice.actions
export default navSlice.reducer