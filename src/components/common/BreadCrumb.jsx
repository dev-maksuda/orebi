import React from 'react'
import { MdKeyboardArrowRight } from 'react-icons/md'

const BreadCrumb = ({label, url}) => {
  return (
    <div>
        <h3>{label}</h3>
        <h6>Home <MdKeyboardArrowRight /> {label}</h6>
    </div>
  )
}

export default BreadCrumb
