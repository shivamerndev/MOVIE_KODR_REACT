import { configureStore } from '@reduxjs/toolkit'
import  movieReducer from './reducers/movieSlice'
import  tvReducer  from './reducers/tvSlice'
import personReducer  from './reducers/peopleSlice'
import categoryReducer from "./reducers/categorySlice"
import navReducer from "./reducers/navSlice"

export default configureStore({
  reducer: {
    movie:movieReducer,
    tv:tvReducer,
    person:personReducer, 
    category:categoryReducer,
    nav:navReducer,
  },
})