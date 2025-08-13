import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-violet-950 text-white text py-2'>
        <div className="logo">
            <span className='font-bold text-xl mx-8 '> Task manager</span>
        </div>
        <ul className="flex gap-9 mx-8 ">
            <li className='cursor-pointer  hover:font-bold transition-all duration-75 ' >Home</li>
            <li className='cursor-pointer  hover:font-bold transition-all duration-75 ' >Task</li>
            </ul>
    </nav>
  )
}

export default Navbar
