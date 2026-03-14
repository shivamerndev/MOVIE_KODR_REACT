import React from 'react'

const Loader = ({img='/loading_ps.gif'}) => {
    return (
        <div className='h-full w-full relative  bg-[#212025be] content-center'>
            <img className='w-full h-full mix-blend-hard-light object-contain bg-[#070b1c]' src={img} alt="" />
            <h1 className='absolute top-[50%] left-[50%] text-2xl font-semibold -translate-x-[50%] -translate-y-[50%]'>Loading...</h1>
        </div>
    )
}

export default Loader;
