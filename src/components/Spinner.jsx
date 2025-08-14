import React from 'react'
import "./Spinner.css"
 const Spinner = () => {
  return (
    <div className='w-full h-screen flex flex-col justify-center items-center'>
        <div className='spinner'></div>
        <div className='font-bold text-blue-600'>Loading...</div>
    </div>
  )
}

export default Spinner