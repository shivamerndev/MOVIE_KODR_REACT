import { Link } from "react-router-dom"
import useSearch from "../hooks/useSearch"
import { setShowSideNav } from "../redux/reducers/navSlice"
import { useDispatch, useSelector } from "react-redux"

const Topnav = ({ path }) => {

    const { query, setSearchRes, searchRes, setquery } = useSearch()
    const dispatch = useDispatch()
    const showSideNav = useSelector((state) => state.nav.showSideNav)

    return <div className='w-full select-none bg-gray-900/50 flex sticky top-0 z-50 items-center px-8 justify-between py-4'>
        <div className='flex items-center gap-8 flex-1 cursor-pointer'>
            <i onClick={() => dispatch(setShowSideNav(!showSideNav))} className='ri-menu-line text-2xl hover:text-pink-500 '></i>
            <h1 className='text-lg font-bold bg-gray500 uppercase text-orange-200'> <i className="text-[#9200e0] text-2xl ri-film-line"></i> KODR 3.0</h1>
        </div>
        <div className="w-full relative flex flex-1 justify-center font-[plain] mx-auto items-center gap-4">
            <div className="relative w-[70%]">
                <input
                    value={query}
                    onFocus={() => { setquery(query) }}
                    onChange={(e) => setquery(e.target.value)}
                    className="w-full text-xl text-white px-5 py-1 rounded-md bg-zinc-800/90 border border-zinc-700 focus:border-[#6556CD] focus:ring-2 focus:ring-[#6556CD]/40 outline-none shadow-md transition-all duration-200 placeholder-gray-400"
                    placeholder="Search..."
                    type="text"
                    autoFocus />
                <i onClick={() => setquery("")}
                    style={query.length > 0 ? { display: "block" } : { display: "none" }}
                    className="ri-close-line text-2xl cursor-pointer text-[#6556CD] absolute right-3 top-1/2 -translate-y-1/2 bg-zinc-900/70 rounded-full px-1 hover:bg-[#6556CD] hover:text-white transition-colors duration-200"></i>
                {searchRes.length !== 0 && query && (
                    <div className="scrollbarwidthnone bg-zinc-900/95 absolute z-30 top-12 left-0 w-full rounded-xl shadow-2xl overflow-y-auto max-h-80 flex flex-col px-2 py-2 border border-zinc-700 mt-1 animate-fade-in">
                        {searchRes.map((a, i) => (
                            <Link
                                onClick={() => setSearchRes([])}
                                key={i}
                                to={`/${path || a.media_type}/details/${a.id}`}
                                className="flex items-center gap-4 w-full py-3 px-2 mb-1 rounded-lg hover:bg-[#6556CD]/20 transition-colors duration-150 border-b border-zinc-700 last:border-b-0"
                            >
                                <img
                                    className="object-cover w-12 h-12 rounded-full border-2 border-[#6556CD]/40 shadow"
                                    src={
                                        a.backdrop_path || a.poster_path || a.profile_path
                                            ? `https://image.tmdb.org/t/p/original/${a.backdrop_path || a.poster_path || a.profile_path}`
                                            : 'https://images.unsplash.com/photo-1533175069760-268143ce2e51?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                                    }
                                    alt="" />
                                <h1 className="text-lg font-semibold text-white truncate">{a.title || a.name || a.original_name || a.original_title}</h1>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>

        <h1 className='flex-1 text-right right-8 text-xl cursor-pointer'></h1>
    </div>
}

export default Topnav