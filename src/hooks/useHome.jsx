import axios from '../utils/axios';
import { useEffect, useState } from 'react'

const useHome = () => {

    let [poster, setPoster] = useState(null)
    let [trending, setTrending] = useState([])
    let [category, setCategory] = useState('all')

    const getPoster = async () => {
        try {
            let d = await axios.get(`/trending/all/day`)
            let resultArr = d.data.results
            let randomArrNumber = Math.floor(Math.random() * resultArr.length) // .tofixed()se bhi kar sakte hai.
            setPoster(resultArr[randomArrNumber])
        } catch (error) {
            console.log(error);
        }
    }


    const getTrending = async () => {
        try {
            let d = await axios.get(`/trending/${category}/day`)
            let resultArr = d.data.results;
            setTrending(resultArr)
        } catch (error) {
            console.log(error);
        }
    }


    useEffect(() => {
        getTrending();
        !poster && getPoster();
    }, [category])


    return { poster, trending, setCategory }
}

export default useHome