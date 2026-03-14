import { Link, NavLink } from 'react-router-dom';

const Sidenav = () => {

    const SIDENAVLINKS = [
        { l: <i className='ri-home-line'></i>, t: "Home" },
        { l: <i className="ri-fire-fill"></i>, t: 'trending' },
        { l: <i className="ri-bard-fill"></i>, t: 'popular' },
        { l: <i className="ri-film-fill"></i>, t: 'movie' },
        { l: <i className="ri-tv-fill"></i>, t: 'tv shows' },
        { l: <i className="ri-team-fill"></i>, t: 'people' },
    ]
    
    return (
        <div className='w-1/5 border-r-3 border-zinc-700 p-4 font-[Plain]'>
           
            {/* <h1 className='text-xl mt-6 mb-2 font-semibold '>New Feeds</h1> */}
            {SIDENAVLINKS.map((e, i) => {
                return <NavLink to={`/${(e.t === "Home") ? "" : e.t}`} key={i} className={(e) => e.isActive ? "px-4 py-3 text-gray-300 bg-[#6e58ff] w-full flex gap-3 rounded " : 'flex gap-3 capitalize font-semibold  cursor-pointer hover:bg-gray-800 w-full py-3 px-4 text-gray-300 hover:text-white rounded '} >
                    {e.l} {e.t}
                </NavLink>
            })}
            <hr className=' text-gray-600' />
            <h1 className='text-xl capitalize mt-6 mb-2 font-semibold font-[sans-serif]'>website information</h1>
            {[{ l: <i className="ri-information-fill"></i>, t: 'about' }, { l: <i className="ri-phone-fill"></i>, t: 'contact us' }].map((e, i) => {
                return <NavLink to={`/${e.t}`} key={i} className={(e) => e.isActive ? "flex gap-3 capitalize  cursor-pointer bg-[#6556CD] w-full py-3 px-4 text-gray-400 hover:text-white rounded" : 'flex gap-3 capitalize  cursor-pointer hover:bg-gray-800 w-full py-3 px-4 text-gray-400 hover:text-white rounded '} >
                    {e.l} {e.t}
                </NavLink>
            })}
        </div>
    )
}

export default Sidenav;
