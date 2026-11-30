import React from 'react'
import { MdKeyboardArrowRight } from 'react-icons/md'

const BreadCrumb = ({label, url}) => {
  return (
    <div>
        <h3 className='text-[49px] font-bold text-black1 capitalize'>{label}</h3>
        <h6 className='flex gap-2 items-center'>Home <MdKeyboardArrowRight /> {label}</h6>
        
    </div>
  )
}

export default BreadCrumb
