import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import { DropDown, Cards, Topnav, Loader } from "../components"
import useMovie from "../hooks/useMovie";

const movie = () => {
  let navigate = useNavigate();
  let [category, setCategory] = useState("now_playing");
  const [page, setpage] = useState(1);

  const { movie, isLoading, hasMore } = useMovie(category, page)

  const getMore = () => {
    setpage(page + 1);
  }

  document.title = "movie  -" + category.toUpperCase();

  return isLoading ? <Loader /> : <div className=" w-full px-8 py-1 h-fit">
    
    {/* <div className="flex items-center justify-around ">
      <h1 className=" whitespace-nowrap capitalize text-2xl font-semibold text-gray-400 ">
        <i onClick={() => navigate(-1)}
          className="ri-arrow-left-line cursor-pointer mr-4 hover:text-rose-500"></i>
        movie <span className="text-xs text-gray-300">{category}</span>
      </h1>
      <DropDown title='movie' options={["popular", "top_rated", "upcoming", "now_playing"]}
        func={(e) => setCategory(e.target.value)}/>
    </div> */}

    <InfiniteScroll
      dataLength={movie.length}
      next={getMore}
      hasMore={hasMore}
      loader={<h1 className="bg-green-400 text-center font-semibold">Loading...</h1>}>
      <Cards trending={movie} path='movie' />
    </InfiniteScroll>
  </div>

};

export default movie;
