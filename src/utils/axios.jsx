import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMDM1YzY2MzA5MTA1NTEzNDMxODI0M2Y2YzdjY2M3MyIsIm5iZiI6MTczOTYzMzQyNy4xMjk5OTk5LCJzdWIiOiI2N2IwYjMxM2FmOWIwY2FhZTEzNWI3YmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.LbDZGMm5Zvry-V8D8WRzk09qGumaqjcLtUzbwPskwi8'
    }
});

export default instance;
