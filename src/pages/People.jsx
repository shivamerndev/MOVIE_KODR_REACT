import React, { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate } from 'react-router-dom';
import { Topnav,Cards, Loader } from "../components"
import axios from '../utils/axios';

const People = () => {
    let navigate = useNavigate();
    let [category, setCategory] = useState('airing_today');
    let [person, setPerson] = useState([])
    const [page, setpage] = useState(1)
    const [hasMore, setHasMore] = useState(true);

    const getPerson = async () => {
        try {
            let d = await axios.get(`/person/popular?page=${page}`);
            let resultArr = d.data.results;
            if (resultArr.length > 0) {
                setPerson((prev) => [...prev, ...resultArr])
                setpage(page + 1);
            } else {
                setHasMore(false);
            }
        } catch (error) {
            console.log('error', error);
        }
    }

    let refreshHandler = () => {
        if (person.length === 0) {
            getPerson();
        } else {
            setpage(1);
            setPerson([]);
            getPerson();
        }
    }
    useEffect(() => {
        refreshHandler()
    }, [category])

    document.title = 'TV SHOWS  -' + category.toUpperCase();

    return (person.length > 0 ?
        <div className=' w-full px-8 py-1 h-fit' >
            {/* <div className='flex items-center justify-around '>
                <h1 className=' whitespace-nowrap capitalize text-2xl font-semibold text-gray-400 '>
                    <i onClick={() => navigate(-1)} className="ri-arrow-left-line cursor-pointer mr-4 hover:text-rose-500"></i>
                    People <span className='text-xs text-gray-300'>{category}</span></h1>
            </div> */}
            <InfiniteScroll
                dataLength={person.length}
                next={getPerson}
                hasMore={hasMore}
                loader={<h1 className='bg-green-500 text-center font-bold'>Loading...</h1>} >
                <Cards trending={person} path='people' />
            </InfiniteScroll>
        </div> : <Loader />
    )
}

export default People;
