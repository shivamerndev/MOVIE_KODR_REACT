import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncloadmovie, removemovie } from '../redux/actions/movieActions'
import { Link, Outlet, redirect, useLocation, useNavigate, useParams } from 'react-router-dom'
import {Loader,HorizontalCards} from "../components"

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
    <div className='min-h-fit  relative w-full'>
      <img className='object-cover h-[105%] object-center absolute  top-0' src={`https://image.tmdb.org/t/p/original/${info.detail.backdrop_path}`} alt="" />
      <div className='w-full h-[105%]  bg-[#000000bd] absolute '></div>

        <nav className='absolute flex w-1/4 justify-around top-4 left-[7%] z-10 '>
          <i onClick={() => navigate(-1)} className="ri-arrow-left-line hover:text-red-500 w-10 px-2  text-xl font-semibold cursor-pointer"></i>
          <a target='_blank' href={info.detail.homepage}>  <i className="ri-external-link-fill  text-xl  cursor-pointer"></i> </a>
          <a target='_blank' href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}>  <i className="ri-earth-fill  text-xl  cursor-pointer"></i> </a>
          <a target='_blank' href={`https://www.imdb.com/title/${info.externalid.imdb_id}`}>imdb</a>
        </nav>
      <div className='h-full px-[10vw] backdrop-saturate-200 z-20  top-0 w-full'>


        <div className='h-fit w-full mt-16 flex flex-wrap  '>
          <div className='w-[17vw] h-[25vw] rounded overflow-hidden'>
            <img src={`https://image.tmdb.org/t/p/original/${info.detail.poster_path}`} alt="" />
          </div>
          <div className='w-[70%] h-2/3 capitalize ml-24  b-amber-200 '>
            <h1 className='font-extrabold capitalize text-4xl'>{info.detail.title}<span className='text-xl font-semibold'>({(info.detail.release_date) && info.detail.release_date.split('-').slice(0, 1)})</span></h1>
            <div className='flex items-center gap-4 my-2'>
              {<p className="text-rose-50 bg-amber-600 text-2xl font-semibold text-center content-center rounded-full h-16 w-16 relative">
                {(info.detail.vote_average * 10).toString().split("").slice(0, 2)}{" "}
                <span className="absolute top-2 left-11 text-xl">%</span>
              </p>
              }

              <h1 className='text-xl font-bold w-10 leading-none'>user score</h1>
              <p className='font-semibold'>{info.detail.release_date}</p>
              <div className='flex gap-1  '>
                {(info.detail.genres).map((e, i) => {
                  return <p key={i} className='font-semibold'>{e.name},</p>
                })}
              </div>
              <p className='font-semibold'>{info.detail.runtime} min</p>
            </div>
            <p className=' font-semibold font-[silk_serif_light] text-2xl my-2'>{info.detail.tagline}</p>
            <h1 className='text-2xl my-2 font-semibold'>overview</h1>
            <p className='my-2'>{info.detail.overview}</p>
            <h1 className='my-2 text-2xl font-semibold '>movie traslated</h1>
            <div className='flex flex-wrap '>
              {(info.translations.translations).map((t, i) => {
                return <p key={i} className=' leading-6 font-normal'>{t.english_name},</p>
              })}
            </div>
            <Link
              to={`${pathname}/trailers`}
              className="bg-[#8f7dff] inline-block mt-2 px-4 py-2 rounded-md cursor-pointer"
            >
              <i className="ri-play-fill mx-1"></i>
              Play Trailer
            </Link>
          </div>
          <div className='w-full h-fit capitalize flex flex-col gap-2 mt-2'>
            <div className='flex gap-4 w-full items-center mt-1'>
              <h1 className='font-semibold text-lg text-center '>Available on platforms</h1>
              <div className='h-[3vw] mix-blend-color- w-[4vw] p-[3px]  flex gap-6' >
                {flatData.length !== 0 ?
                  (flatData.reduce((max, arr) => (arr.length > max.length ? arr : max), flatData[0]) || []).slice(0,5).map((e, i) => (<img
                    key={i}
                    className="h-full cursor-pointer object-contain rounded-md "
                    src={`https://image.tmdb.org/t/p/original/${e.logo_path}`}
                    alt="" />
                  )) : <img src={`/NoLogo.svg`} alt="" />}
              </div>
            </div>
            <div className='flex w-full items-center mt-1 gap-4 '>
              <h1 className='font-semibold text-lg w-[12vw] text-center '>Available on rent</h1>
              <div className='h-[3vw] mix-blend-color- w-[4vw] p-[3px]  flex gap-6' >
                {rentData.length !== 0 ?
                  (rentData.reduce((max, arr) => (arr.length > max.length ? arr : max), rentData[0]) || []).slice(0,5).map((e, i) => (<img
                    key={i}
                    className="h-full cursor-pointer object-contain rounded-md "
                    src={`https://image.tmdb.org/t/p/original/${e.logo_path}`}
                    alt="" />
                  )) : <img src={`/NoLogo.svg`} alt="" />}
              </div>
            </div>
            <div className='flex w-full items-center mt-1 gap-4 '>
              <h1 className='font-semibold text-lg w-[12vw] text-center '>Available to buy</h1>
              <div className='h-[3vw] mix-blend-color- w-[4vw] p-[3px] flex gap-6' >
              {buyData.length !== 0 ?
                  (buyData.reduce((max, arr) => (arr.length > max.length ? arr : max), buyData[0]) || []).slice(0,5).map((e, i) => (<img
                    key={i}
                    className="h-full cursor-pointer object-contain rounded-md "
                    src={`https://image.tmdb.org/t/p/original/${e.logo_path}`}
                    alt="" />
                  )) : <img src={`/NoLogo.svg`} alt="" />}
              </div>
            </div>
          </div>
        </div>
        <hr className='text-gray-500 mt-12' />
        <HorizontalCards fonts='bold' title='Recommended & Similar stuff' data={info.recommendation || info.similar} />
      </div>
      <Outlet />
    </div>
    : <Loader img='/loading_ps.gif' />
  )
}

export default MovieDetail;
