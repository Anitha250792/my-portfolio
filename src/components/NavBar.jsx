import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'relative font-semibold text-indigo-600 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-indigo-600'
      : 'hover:text-indigo-500 transition-colors'

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
          Ani Portfolio
        </h1>
        <nav className="flex gap-6 text-sm md:text-base">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default NavBar
