import { createBrowserRouter } from 'react-router-dom'
import { App } from "../App"
import { Home, About, Contct, MovieDetail, People, PersonDetail, Trending, Popular, Movies, TvShows, TvDetail } from '../pages'
import { Trailer } from '../components'

const AllRoutes = () => {

    //  "We can Send Props Esaily."

    const ROUTES = createBrowserRouter([{
        element: <App />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/trending", element: <Trending /> },
            { path: "/popular", element: <Popular /> },
            { path: "/movie", element: <Movies /> },
            { path: "/about", element: <About /> },
            { path: "/contact us", element: <Contct /> },
            { path: "/movie/details/:id", element: <MovieDetail />, children: [{ path: "trailers", element: <Trailer /> }] },
            { path: "/:tv shows", element: <TvShows /> },
            { path: "/tv/details/:id", element: <TvDetail />, children: [{ path: "trailers", element: <Trailer /> }] },
            { path: "/people", element: <People /> },
            { path: "/people/details/:id", element: <PersonDetail /> },
            { path: "*", element: <h1 className='h-screen text-center content-center w-full text-3xl font-semibold '>Page Not Found</h1> }
        ]
    }])
    
    return ROUTES
};

export default AllRoutes