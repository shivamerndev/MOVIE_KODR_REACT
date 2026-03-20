import axios from "../utils/axios";

const getPoster = async () => {
    let d = await axios.get(`/trending/all/day`)
    let resultArr = d.data.results
    let randomArrNumber = Math.floor(Math.random() * resultArr.length) // .tofixed()se bhi kar sakte hai.
    return resultArr[randomArrNumber]
}

const getTrending = async (category) => {
    console.log("baar chal raha hu.");
    let d = await axios.get(`/trending/${category}/day`)
    return d.data.results;
}

export { getTrending, getPoster }