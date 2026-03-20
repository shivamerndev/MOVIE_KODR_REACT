import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncloadmovie, removemovie } from '../redux/actions/movieActions'
import { Link, Outlet, redirect, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Loader, HorizontalCards } from "../components"

const MovieDetail = () => {
  let navigate = useNavigate()
  let { pathname } = useLocation()
  let { id } = useParams()
  let dispatch = useDispatch()
  let info = useSelector(state => state.movie.value)
  let flatData = info && (Object.values(info.watchproviders.results).filter(l => l.flatrate)).map(e => e.flatrate)
  let rentData = info && (Object.values(info.watchproviders.results).filter(l => l.rent)).map(e => e.rent)
  let buyData = info && (Object.values(info.watchproviders.results).filter(l => l.buy)).map(e => e.buy)

  useEffect(() => {
    dispatch(asyncloadmovie(id))
    return () => {
      dispatch(removemovie());
    }

  }, [id])


  return (info ?
    <div className='relative w-full'>
      <img className='object-cover h-[105%] brightness-20 blur-xs grayscale object-center absolute  top-0' src={`https://image.tmdb.org/t/p/original/${info.detail.backdrop_path}`} alt="" />
      <div className='w-full bg-[#000000bd] absolute '></div>

      <nav className='absolute flex w-1/4 justify-around top-4 left-8 z-10 '>
        <i onClick={() => navigate(-1)} className="ri-arrow-left-line hover:text-red-500 w-10 px-2  text-xl font-semibold cursor-pointer"></i>
        <a target='_blank' href={info.detail.homepage}>  <i className="ri-external-link-fill  text-xl  cursor-pointer"></i> </a>
        <a target='_blank' href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}>  <i className="ri-earth-fill  text-xl  cursor-pointer"></i> </a>
        <a target='_blank' href={`https://www.imdb.com/title/${info.externalid.imdb_id}`}>imdb</a>
      </nav>
      <div className='h-full px-[10vw] backdrop-saturate-200 z-20  top-0 w-full'>

        <div className=' w-full flex '>
          <div className='flex mt-16 w-full'>
            <div>
              <div className='w-[25vw] h-[65vh] rounded-md overflow-hidden'>
                <img src={`https://image.tmdb.org/t/p/original/${info.detail.poster_path}`} alt="" />
              </div>
              <div className='  capitalize flex flex-col gap-1 mt-6'>

                <div className='flex w-full items-center mt-1 gap-4 '>
                  <h1 className='font-semibold text-lg w-[12vw] '>Available on rent</h1>
                  <div className='h-[3vw] mix-blend-color- w-[4vw] p-[3px]  flex gap-6' >
                    {rentData.length !== 0 ?
                      (rentData.reduce((max, arr) => (arr.length > max.length ? arr : max), rentData[0]) || []).slice(0, 5).map((e, i) => (<img
                        key={i}
                        className="h-8 cursor-pointer object-contain rounded-md "
                        src={`https://image.tmdb.org/t/p/original/${e.logo_path}`}
                        alt="" />
                      )) : <img className='h-8' src={`/NoLogo.svg`} alt="" />}
                  </div>
                </div>
                <div className='flex w-full items-center mt-1 gap-4 '>
                  <h1 className='font-semibold text-lg w-[12vw]  '>Available to buy</h1>
                  <div className='h-[3vw] mix-blend-color- w-[4vw] p-[3px] flex gap-6' >
                    {buyData.length !== 0 ?
                      (buyData.reduce((max, arr) => (arr.length > max.length ? arr : max), buyData[0]) || []).slice(0, 5).map((e, i) => (<img
                        key={i}
                        className="h-8 cursor-pointer object-contain rounded-md "
                        src={`https://image.tmdb.org/t/p/original/${e.logo_path}`}
                        alt="" />
                      )) : <img className='h-8' src={`/NoLogo.svg`} alt="" />}
                  </div>
                </div>

                <div className='flex gap-4 w-full items-center mt-1'>
                  <h1 className='font-semibold text-lg '>Available on platforms</h1>
                  <div className='h-[3vw] mix-blend-color- w-[4vw] p-[3px]  flex gap-6' >
                    {flatData.length !== 0 ?
                      (flatData.reduce((max, arr) => (arr.length > max.length ? arr : max), flatData[0]) || []).slice(0, 5).map((e, i) => (<img
                        key={i}
                        className="h-8 cursor-pointer object-contain rounded-md "
                        src={`https://image.tmdb.org/t/p/original/${e.logo_path}`}
                        alt="" />
                      )) : <img className='h-8' src={`/NoLogo.svg`} alt="" />}
                  </div>
                </div>

              </div>
            </div>
            <div className=' h-2/3 capitalize ml-24  b-amber-200 '>
              <div className="flex flex-col gap-4 w-full p-6 bg-[#18181b]/70  rounded-xl shadow-lg ml-8">
                <div className="flex flex-wrap items-end gap-4">
                  <h1 className="font-bold capitalize text-3xl text-amber-200 drop-shadow-lg">
                    {info.detail.title}
                    <span className="text-xl font-semibold text-gray-300 ml-2">{(info.detail.release_date) && `(${info.detail.release_date.split('-')[0]})`}</span>
                  </h1>
                  <span className="inline-block bg-amber-600 text-white text-base font-semibold px-2 rounded-md shadow-xl">
                    {info.detail.original_language?.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className='flex gap-2 w-full'>
                    <div className="relative flex flex-col items-center">
                      <span className="bg-gradient-to-tr from-amber-700 to-yellow-600 text-white text-lg font-semibold rounded-full h-12 w-12 flex items-center justify-center shadow-lg border-3 border-amber-300">
                        {Math.round(info.detail.vote_average * 10)}
                        <span className="text-sm">%</span>
                      </span>
                      <span className="text-xs text-gray-200 mt-2 font-semibold tracking-wide">User Score</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-300 font-semibold text-base">Release: <span className="text-white">{info.detail.release_date}</span></span>
                      <span className="text-gray-300 font-semibold text-base">Runtime: <span className="text-white">{info.detail.runtime} min</span></span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    {info.detail.genres.map((e, i) => (
                      <span key={i} className="bg-amber-700/80 text-white px-3 py-1 rounded-full text-sm font-semibold shadow">{e.name}</span>
                    ))}
                  </div>
                </div>

                {info.detail.tagline && <p className="italic text-amber-300 text-base font-serif font-light mt-1">"{info.detail.tagline}"</p>}

                <div>
                  <h2 className="text-2xl font-bold text-white">Overview</h2>
                  <p className="text-gray-200 text-sm leading-relaxed ">{info.detail.overview}</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white my-1">Movie Translated</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {info.translations.translations.map((t, i) => (
                      <span key={i} className="bg-purple-700/80 text-white px-2 py-1 rounded-full text-xs font-medium shadow">{t.english_name}</span>
                    ))}
                  </div>
                </div>
                <Link to={`${pathname}/trailers`}
                  className="bg-gradient-to-r from-rose-600 to-orange-500 hover:from-yellow-500 hover:to-rose-600 transition-colors duration-200 text-white font-bold inline-flex items-center gap-2 mt-2 px-6 py-2 rounded-lg shadow-lg cursor-pointer w-fit">
                  <i className="ri-play-fill text-2xl"></i>
                  Play Trailer
                </Link>
              </div>
            </div>
          </div>

        </div>
        <hr className='text-gray-500 mt-12' />
        <HorizontalCards title='Recommended & Similar stuff' data={info.recommendation || info.similar} />
      </div>
      <Outlet />
    </div>
    : <Loader img='/loading_ps.gif' />)
}

export default MovieDetail;
