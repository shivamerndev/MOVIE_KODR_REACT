import axios from '../utils/axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const useSearch = () => {

    const [query, setquery] = useState('')
    const [searchRes, setSearchRes] = useState([])

    const Getsearch = async () => {
        try {
            let d = await axios.get(`/search/multi?query=${query}`)
            setSearchRes(d.data.results);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        const delaySearch = setTimeout(() => {
            if (query) {
                Getsearch();
            }
        }, 200);

        return () => clearTimeout(delaySearch);
    }, [query]);


    return {setquery,query,searchRes,setSearchRes}
}

export default useSearch