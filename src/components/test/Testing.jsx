import React from 'react'

const Testing = ({value, changeState}) => {

    let finalValue = JSON.stringify(value)

    const handleClick = ()=>{
        changeState(!value)
    }
  return (
    <div>
        <h1 className='text-2xl2xl'>State value is : {finalValue}</h1>
        <button onClick={handleClick} className='bg-red-500 text-white px-5 py-2 cursor-pointer'>Toggle Change</button>
    </div>
  )
}

export default Testing