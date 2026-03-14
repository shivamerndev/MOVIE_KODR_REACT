import React from 'react'

const DropDown = ({title,options,func}) => {
    return (
        <div className='select relative w-60 flex px-4 justify-center shrink-0'>
            <select  defaultValue={0} onChange={func} className='bg-transparent cursor-pointer hover:bg-black font-semibold appearance-none border-[1px] text-xl px-4 w-full py-[2px] uppercase rounded-md'>
                <option className='bg-[#1F1E24] font-semibold' value="0" disabled>{title}</option>
                {options.map((op, i) => <option key={i} className='bg-[#1F1E24] font-semibold' value={op}>{op}</option>)}
            </select>
        </div>
    )
}

export default DropDown;
