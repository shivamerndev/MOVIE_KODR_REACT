import { Link } from "react-router-dom"
import useSearch from "../hooks/useSearch"

const Topnav = ({ path }) => {

    const { query,setSearchRes, searchRes, setquery } = useSearch()

    return <div className='w-full bg-gray-900/50 flex sticky top-0 z-50 items-center px-8 justify-between py-4'>
        <div className='flex items-center gap-8 flex-1 cursor-pointer'>
            <i className='ri-menu-line text-2xl hover:text-pink-500 '></i>
            <h1 className='text-lg font-bold bg-gray500 uppercase text-orange-200'> <i className="text-[#ff1e71] text-2xl ri-tv-line"></i> KODR 3.0</h1>
        </div>
        <div className='w-full relative flex flex-1  justify-center  font-[plain ] mx-auto items-center gap-4'>
            <input value={query} onFocus={()=>{setquery(query)}} onChange={(e) => setquery(e.target.value)} className='outline-[1px] outline-[#616161] rounded text-xl w-[70%] text-white px-4 py-1 ' placeholder='Search...' type="text" autoFocus />
            <i onClick={() => setquery("")} style={query.length > 0 ? { display: "block" } : { display: "none" }} className="ri-close-line text-3xl cursor-pointer text-[#6556CD]"></i>
            <div className='bg-zinc-900 absolute z-20 top-10 overflow-y-auto w-10/12 scrollbarwidthnone max-h-80 mx-auto flex flex-col px-4'>
                {searchRes.length !== 0 && searchRes.map((a, i) => {

                    return <Link onClick={()=>setSearchRes([])} key={i} to={`/${path || a.media_type}/details/${a.id}`} className=' shrink-0 border-b-2 overflow-hidden  border-gray-400 mb-2 py-4 truncate flex items-center gap-4 w-full'>
                        <img className='object-cover w-16 h-16 rounded-full'
                            src={
                                a.backdrop_path || a.poster_path || a.profile_path ?
                                    `https://image.tmdb.org/t/p/original/${a.backdrop_path || a.poster_path || a.profile_path
                                    }` : 'https://images.unsplash.com/photo-1533175069760-268143ce2e51?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                            } alt="" />
                        <h1 className='text-xl font-semibold'>{a.title || a.name || a.original_name || a.original_title}</h1>
                    </Link>
                })}


            </div>
        </div>

        <h1 className='flex-1 text-right right-8 text-xl cursor-pointer'> <i className='ri-heart-fill  text-pink-500'></i> Wishlist</h1>
    </div>
}

export default Topnav