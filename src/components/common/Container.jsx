import React from 'react'

const Container = ({className, children}) => {
  return (
    <div className={`max-w-[1604px] mx-auto px-5 ${className}`}>
        {children}
    </div>
  )
}

export default Container
