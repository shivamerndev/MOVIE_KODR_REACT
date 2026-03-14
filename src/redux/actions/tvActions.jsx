export { removetv } from '../reducers/tvSlice';
import axios from "../../utils/axios";
import { loadtv } from '../reducers/tvSlice';
export const asyncloadtv =  (id) => async (dispatch) => {
    try {  
        const detail = await axios.get(`tv/${id}`)
        const externalid = await axios.get(`tv/${id}/external_ids`)
        const recommendation = await axios.get(`tv/${id}/recommendations`)
        const similar = await axios.get(`tv/${id}/similar`)
        const videos = await axios.get(`tv/${id}/videos`)
        const translate = await axios.get(`tv/${id}/translations`)  // Translate tv title and overview
        const watchproviders = await axios.get(`tv/${id}/watch/providers`)
        let ultimatedetails = {
            detail: detail.data,
            externalid: externalid.data,
            recommendation: recommendation.data.results || [],
            similar: similar.data.results || [],
            videos: videos.data.results.find(e => e.type === "Trailer") || null, // Fallback to null
            translations:translate.data,
            watchproviders: watchproviders.data
        }; 
        dispatch(loadtv(ultimatedetails));

    } catch (error) {
        console.log(error)
    }
}
