import React from 'react'
import logo from '../assets/head_logo_tp.png'

const Navbar = () => {
  return (
    <nav className='bg-purple-400  h-fit '>
      <div className='mycontainer flex justify-between items-center max-md:px-2 max-md:py-1'>

        <div className="logo">
            <img src={logo} className='w-44 h-12 object-fill' alt="Logo" />
        </div>
        <div>
          <a href="https://github.com/Sb2304/PassMan" target="_blank" rel="noopener noreferrer">
          <button className='flex gap-2 justify-center items-center bg-violet-500 hover:bg-violet-400 border-2 border-violet-900 cursor-pointer rounded-full text-white pr-2 overflow-clip font-semibold'>
            <img className='size-10 invert' src="icons/github.svg" alt="github" />
            <span>GitHub</span>
          </button>
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
