
import React, { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate, useParams } from 'react-router-dom';
import {Topnav,DropDown,Cards,Loader} from "../components"
import axios from '../utils/axios';


const TvShows = () => {
   let id =  useParams()
    let navigate = useNavigate();
    let [category, setCategory] = useState('airing_today');
    let [tvshows, setTv] = useState([])
    const [page, setpage] = useState(1)
    const [hasMore, setHasMore] = useState(true);

    const getTv = async () => {
        try {
            let d = await axios.get(`/tv/${category}?page=${page}`);
            let resultArr = d.data.results;
            if (resultArr.length > 0) {
                setTv((prev) => [...prev, ...resultArr])
                setpage(page + 1);
            } else {
                setHasMore(false);
            }
        } catch (error) {
            console.log('error', error);
        }
    }

    let refreshHandler = () => {
        if (tvshows.length === 0) {
            getTv();
        } else {
            setpage(1);
            setTv([]);
            getTv();
        }
    }
    useEffect(() => {
        refreshHandler()
    }, [category])

    document.title = 'TV SHOWS  -' + category.toUpperCase();

    return (tvshows.length > 0 ?
        <div className=' w-full px-8 py-1 h-fit' >
            
            {/* <div className='flex items-center justify-around '>
                <h1 className='  whitespace-nowrap capitalize text-2xl font-semibold text-gray-400 '>
                    <i onClick={() => navigate(-1)} className="ri-arrow-left-line cursor-pointer mr-4 hover:text-rose-500"></i>
                    Tv shows <span className='text-xs text-gray-300'>{category}</span></h1>
                <DropDown title='tv shows' options={['popular', 'top_rated', 'on_the_air', 'airing_today']} func={(e) => setCategory(e.target.value)} />
            </div> */}

            <InfiniteScroll
                dataLength={tvshows.length}
                next={getTv}
                hasMore={hasMore}
                loader={<h1 className='bg-green-500 text-center font-bold'>Loading...</h1>} >
                <Cards trending={tvshows} path='tv' />
            </InfiniteScroll>
        </div> : <Loader />
    )
}

export default TvShows
