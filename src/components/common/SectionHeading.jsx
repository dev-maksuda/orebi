import React from 'react'

const SectionHeading = ({text, className}) => {
  return (
    <h2 className={`text-[39px] text-black1 font-bold capitalize ${className}`}>{text}</h2>
  )
}

export default SectionHeading
