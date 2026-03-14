export { removeperson } from "../reducers/peopleSlice";
import axios from "../../utils/axios";
import { loadperson } from "../reducers/peopleSlice";
export const asyncloadperson = (id) => async (dispatch) => {
  try {
    const detail = await axios.get(`/person/${id}`);
    const exid = await axios.get(`/person/${id}/external_ids`);
    const moviecredits = await axios.get(`/person/${id}/movie_credits`);
    let persondata = {
      detail: detail.data,
      externalid: exid.data,
      moviecredits: moviecredits.data,
    };
    dispatch(loadperson(persondata));
  } catch (error) {
    console.log(error);
  }
};
