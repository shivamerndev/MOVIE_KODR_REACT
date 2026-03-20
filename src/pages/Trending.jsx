import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Topnav, Loader } from "../components"
import axios from '../utils/axios';
import { Cards,DropDown } from '../components';
import InfiniteScroll from 'react-infinite-scroll-component';

const Trending = () => {
    let navigate = useNavigate();
    let [category, setCategory] = useState('all')
    let [duration, setduration] = useState('day')
    let [trending, setTrending] = useState([])
    const [page, setpage] = useState(1)
    const [hasMore, setHasMore] = useState(true);

    const getTrending = async () => {
        try {
            let d = await axios.get(`/trending/${category}/${duration}?page=${page}`);
            let resultArr = d.data.results;
            if (resultArr.length > 0) {
                setTrending((prev) => [...prev, ...resultArr])
                setpage(page + 1);
            } else {
                setHasMore(false);
            }
        } catch (error) {
            console.log('error', error);
        }
    }

    let refreshHandler = () => {
        if (trending.length === 0) {
            getTrending();
        } else {
            setpage(1);
            setTrending([]);
            getTrending();
        }
    }
    useEffect(() => {
        refreshHandler()
    }, [category, duration])

    document.title = 'TRENDING  -' + category.toUpperCase() + ' - ' + duration.toUpperCase();

    return (trending.length > 0 ?
        <div className=' w-full px-8 py-1 h-fit' >
            {/* <div className='flex items-center justify-around '>
                <h1 className='  whitespace-nowrap capitalize text-2xl font-semibold text-gray-400 '>
                    <i onClick={() => navigate(-1)} className="ri-arrow-left-line cursor-pointer mr-4 hover:text-rose-500"></i>
                    trending <span className='text-xs text-gray-300'>{category}</span></h1>
                <DropDown title={'category'} options={['all', 'tv', 'movie', 'person']} func={(e) => setCategory(e.target.value)} />
                <DropDown title={'duration'} options={['day', 'week']} func={(e) => setduration(e.target.value)} />
            </div> */}
            <InfiniteScroll
                dataLength={trending.length}
                next={getTrending}
                hasMore={hasMore}
                loader={<h1 className='bg-green-500 text-center font-bold'>Loading...</h1>}

            >
                <Cards trending={trending} path='movie' />
            </InfiniteScroll>
        </div> : <Loader />
    )
}

export default Trending
