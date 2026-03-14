import React from 'react'
import DropDown from './DropDown';
import { Link } from 'react-router-dom';

const HorizontalCards = ({ data, func, title, fonts, eps,type }) => {
    return (
        <div className='px-4'>
            <div className='flex justify-between items-center'>
                <h1 className={`capitalize text-2xl font-${fonts} my-4`}>{title}</h1>
                {func && <DropDown title={'filter'} options={['all', 'tv', 'movie']} func={func} />
                }
            </div>
            <div className='flex gap-3 scrollbarwidthnone overflow-x-auto'>
                {data.length > 0 && data.map((a, i) => {
                    let { id, poster_path, profile_path,episode_count, media_type, backdrop_path, title, overview, name } = a;
                    return <Link key={i} to={`/${media_type || type}/details/${id}`} className='w-60 h-70 bg-zinc-900 shrink-0 rounded overflow-hidden '>
                        <div className='h-[60%] '>
                            {
                                poster_path || backdrop_path || profile_path ?
                                <img className='object-cover object-center h-full w-full' src={`https://image.tmdb.org/t/p/original/${backdrop_path || poster_path || profile_path}`} alt="" />
                                : <img className='h-full object-contain' src="/NoLogo.svg" alt="" />
                            }
                        </div>
                        <div className=' px-3 py-2 flex justify-between'>
                            <h1 className='text-lg font-semibold  leading-none '>{title || name}</h1>
                            <h1 className='text-lg font-semibold  leading-none '>{eps}{episode_count}</h1>
                        </div>
                            <p className=' mt-1 leading-4 text-sm'>{overview.split(' ').slice(0, 20).join(' ')}</p>
                    </Link>

                })}
            </div>


        </div>
    )
}

export default HorizontalCards
