import React from 'react'

const Footer = () => {
  return (
    <div className=' bg-black backdrop-blur-2xl pt-0.5 flex flex-col gap-1 pb-2'>
      <div className="logo">
        <h1 className="text-center font-bold text-2xl text-white" >
          <span className="text-purple-500">[</span>Pass
          <span className="text-purple-500">Man</span>]
        </h1>
      </div>
      <div className="message text-center text-white font-semibold flex justify-center items-center">
        Created with  <img className='size-5 mx-1' src="/icons/heart.svg" alt="heart" />  by Shivraj Bishnoi
      </div>
    </div>
  )
}

export default Footer
