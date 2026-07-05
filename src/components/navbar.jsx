import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center bg-indigo-950/70 backdrop-blur-md sticky top-0 z-50 text-white py-4 px-8 shadow-xl border-b border-white/10'>
        <div className="logo flex items-center gap-2">
            <span className='font-extrabold text-2xl tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer'>iTask</span>
        </div>
      <ul className="flex gap-8 font-medium">
        <li className='cursor-pointer text-gray-300 hover:text-pink-400 transition-colors duration-200'>Home</li>
        <li className='cursor-pointer text-gray-300 hover:text-pink-400 transition-colors duration-200'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar