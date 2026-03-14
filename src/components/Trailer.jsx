import React from 'react'
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import Loader from './Loader';

const Trailer = () => {
  let {pathname} = useLocation()
  let navigate = useNavigate();
  let [ytvideo] = (pathname.split('/').slice(1,2))
  let video =   useSelector(state=>(state[ytvideo].value.videos))

  return (
    <div className='h-screen fixed top-0  z-20 flex justify-center items-center bg-[#000000e7]  w-full  '>
      <div className='h-[80%] w-2/3 rounded-2xl bg-zinc-700 text-center content-center uppercase text-5xl font-bold relative'>
        <i onClick={() => navigate(-1)} className="ri-close-line hover:scale-80 text-red-500 w-10 px-2 rounded-full  absolute -top-12 right-8 bg-[#000000ab] text-4xl font-normal  cursor-pointer"></i>
        {video !== null ? <iframe
          className="w-full h-full rounded-2xl"
          src={`https://www.youtube.com/embed/${video.key}`}
          title="Trailer Video"
          allowFullScreen
        ></iframe> : <h1>no trailers</h1>
        }
      </div>
    </div>
  )
}

export default Trailer;
