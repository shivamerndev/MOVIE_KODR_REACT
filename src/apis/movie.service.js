import axios from "../utils/axios";

const getmovie = async (category, page) => {
    const d = await axios.get(`/movie/${category}?page=${page}`)
    return d.data.results
}

export { getmovie }