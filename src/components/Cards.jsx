import React from "react";
import { Link, useParams } from "react-router-dom";

const Cards = ({ trending,path}) => {

  let motv = ''
  if(trending[0].first_air_date) {
    motv = 'tv'
  }else{
    motv ='movie';
  }
 let {id} =  useParams()
  return (
    <div className=" h-full w-[97%] mx-auto flex pl-6 py-8   gap-6 flex-wrap">
      {trending &&
        trending.map((e, i) => {
          let { poster_path, profile_path, backdrop_path, title, vote_average, overview, name } = e;
          return (
            <Link to={`/${e.media_type || path || motv }/details/${e.id}`}
              key={i}
              className="bg-gray-800 w-64 overflow-hidden relative shrink-0 rounded-md h-80"
            >
              <img
                className="object-cover object-center h-[80%] w-full"
                src={`https://image.tmdb.org/t/p/original/${
                  backdrop_path || poster_path || profile_path
                }`}
                alt=""
              />
              <div className=" flex gap-4 items-center px-3 py-4">
                <h1 className="text-lg font-semibold leading-none capitalize ">
                  {title || name}
                </h1>
                {vote_average && (
                  <p className="text-rose-50 bg-amber-600 text-2xl font-semibold text-center content-center rounded-full h-16 w-16 absolute top-[50%] left-[80%]">
                    {/* <i className="ri-star-fill"></i> */}
                    {(vote_average * 10).toString().split("").slice(0, 2)}{" "}
                    <span className="absolute top-2 left-11 text-xl">%</span>
                  </p>
                )}
              </div>
            </Link>
          );
        })}
    </div>
  );
};

export default Cards;
