import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import {DropDown,Cards,Topnav,Loader} from "../components"

import axios from "../utils/axios";

const movie = () => {
  let navigate = useNavigate();
  let [category, setCategory] = useState("now_playing");
  let [movie, setmovie] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const getmovie = async () => {
    try {
      let d = await axios.get(`/movie/${category}?page=${page}`);
      let resultArr = d.data.results;
      if (resultArr.length > 0) {
        setmovie((prev) => [...prev, ...resultArr]);
        setpage(page + 1);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  let refreshHandler = () => {
    if (movie.length === 0) {
      getmovie();
    } else {
      setpage(1);
      setmovie([]);
      getmovie();
    }
  };
  
  useEffect(() => {
    refreshHandler();
  }, [category]);

  document.title = "movie  -" + category.toUpperCase();

  return movie.length > 0 ? (
    <div className=" w-full px-8 py-1 h-fit">
      <div className="flex items-center justify-around ">
        <h1 className=" whitespace-nowrap capitalize text-2xl font-semibold text-gray-400 ">
          <i
            onClick={() => navigate(-1)}
            className="ri-arrow-left-line cursor-pointer mr-4 hover:text-rose-500"
          ></i>
          movie <span className="text-xs text-gray-300">{category}</span>
        </h1>
        <DropDown
          title='movie'
          options={["popular", "top_rated", "upcoming", "now_playing"]}
          func={(e) => setCategory(e.target.value)}
        />
      </div>
      <InfiniteScroll
        dataLength={movie.length}
        next={getmovie}
        hasMore={hasMore}
        loader={
          <h1 className="bg-green-500 text-center font-bold">Loading...</h1>
        }
      >
        <Cards trending={movie} path='movie' />
      </InfiniteScroll>
    </div>
  ) : (
    <Loader />
  );
};

export default movie;
