export { removemovie } from '../reducers/movieSlice';
import axios from "../../utils/axios";
import { loadmovie } from '../reducers/movieSlice';
export const asyncloadmovie =  (id) => async (dispatch) => {
    try {  
        const detail = await axios.get(`movie/${id}`)
        const externalid = await axios.get(`movie/${id}/external_ids`)
        const recommendation = await axios.get(`movie/${id}/recommendations`)
        const similar = await axios.get(`movie/${id}/similar`)
        const videos = await axios.get(`movie/${id}/videos`)
        const translate = await axios.get(`movie/${id}/translations`)  // Translate movie title and overview
        const watchproviders = await axios.get(`movie/${id}/watch/providers`)
        let ultimatedetails = {
            detail: detail.data,
            externalid: externalid.data,
            recommendation: recommendation.data.results || [],
            similar: similar.data.results || [],
            videos: videos.data.results.find(e => e.type === "Trailer") || null, // Fallback to null
            translations:translate.data,
            watchproviders: watchproviders.data
        }; 
        dispatch(loadmovie(ultimatedetails));

    } catch (error) {
        console.log(error)
    }
}
