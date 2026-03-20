import React from 'react'
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import Loader from './Loader';

const Trailer = () => {
  let { pathname } = useLocation()
  let navigate = useNavigate();
  let [ytvideo] = (pathname.split('/').slice(1, 2))
  let video = useSelector(state => (state[ytvideo].value.videos))

  return (
    <div className="fixed inset-0 z-30 flex justify-center items-center bg-black/90 w-full h-screen">
      <div className="relative w-2/3 h-[70vh] bg-gradient-to-br from-zinc-800 to-zinc-700 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-4">
        <button onClick={() => navigate(-1)} aria-label="Close"
          className="absolute -top-8 right-0 bg-blue-900/70 hover:bg-red-600 cursor-pointer transition-colors duration-200 text-white text-3xl rounded-full py-1 px-1.5 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-400">
          <i className="ri-close-line"></i>
        </button>
        {video !== null ? (
          <iframe className="w-full h-full rounded-2xl border-4 bg-black/60 border-zinc-900 shadow-xl"
            src={`https://www.youtube.com/embed/${video.key}`}
            title="Trailer Video"
            allowFullScreen></iframe>) : (
          <h1 className="text-3xl text-white font-bold uppercase tracking-wider">No Trailers</h1>
        )}
      </div>
    </div>
  )
}

export default Trailer;
