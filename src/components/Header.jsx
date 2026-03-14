import React from "react";
import { Link } from "react-router-dom";

const Header = ({ data }) => {
  let {
    id,
    poster_path,
    profile_path,
    backdrop_path,
    title,
    overview,
    name,
    release_date,
    media_type,
  } = data;

  return (
    <div className="relative  w-full h-[60vh] overflow-hidde ">
      <div className="h-full absolute bg-blu-500 z-10 px-8 py-6 flex items-start flex-col justify-end">
        <h1 className="text-2xl font-bold mb-2 font-[Plain] ">
          {title || name}
        </h1>
        <p className="w-1/2 leading-5 text-md">
          {overview.split(" ").slice(0, 100).join(" ")}
        </p>
        <div className="flex gap-4 mt-2">
          <p className="capitalize">
            <i className="ri-calendar-todo-fill text-amber-300 "></i>{" "}
            {release_date || "no info"}
          </p>
          <p className="capitalize">
            <i className="ri-radio-button-fill text-amber-300 "></i>{" "}
            {media_type}
          </p>
        </div>
        <Link
          to={`${media_type}/details/${id}/trailers`}
          className="bg-rose-500 px-4 py-1 rounded-md capitalize mt-4"
        >
          watch trailer
        </Link>
      </div>
      <div className="absolute bg-black w-full h-full opacity-60 "></div>
      {data == null && (
        <h1 className="  text-white text-[5vw] text-center font-semibold w-full h-full content-center absolute">
          Loading...
        </h1>
      )}
      {
        <img
          className="object-cover object-center h-full w-full"
          src={`https://image.tmdb.org/t/p/original/${
            backdrop_path || poster_path || profile_path
          }`}
          alt=""
        />
      }
    </div>
  );
};

export default Header;
