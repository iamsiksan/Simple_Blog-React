import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='flex justify-between px-5 py-3 sm:px-10 sm:py-10'>
        <a href='/' className='text-orange-600 font-bold text-sm sm:text-2xl'>The Mojo Blog</a>
        <div className=' space-x-2 sm:space-x-5 flex '>
            <Link to="/" className='font-medium text-sm sm:text-base border border-gray-500 rounded-xl px-1 py-1 sm:px-3 sm:py-2 '>Home</Link>
            <Link to="/newBlog" className='font-medium text-sm sm:text-base bg-orange-500 px-1 py-1 sm:px-3 sm:py-2 rounded-xl text-white'>New Blog</Link>
        </div>
    </div>
  )
}

export default Navbar