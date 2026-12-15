import React from 'react'
import { NavLink, useNavigate } from 'react-router'
const Navbar = () => {
  let navigate= useNavigate()
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-3">
          <span className="h-px w-6 bg-red-500 transition group-hover:bg-red-500" />
          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-red-600"
          onClick={()=>{
            navigate('/asterion/home')
          }}>
            Asterion
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink
            to={"/asterion/home"}
            className="text-xs font-medium uppercase tracking-widest text-zinc-400 transition hover:text-red-500"
          >
            Home
          </NavLink>
          <NavLink
            to={"/asterion/shop"}
            className="text-xs font-medium uppercase tracking-widest text-zinc-400 transition hover:text-red-500"
          >
            Shop
          </NavLink>

           <NavLink
            to={"/asterion/favourites"}
            className="text-xs font-medium uppercase tracking-widest text-zinc-400 transition hover:text-red-500"
          >
            Favourites
          </NavLink>

            <NavLink
            to={"/asterion/about"}
            className="text-xs font-medium uppercase tracking-widest text-zinc-400 transition hover:text-red-500"
          >
            About
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            className="text-red-500"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
              />
            </svg>
          </button>

          {/* Cart */}
          <button
            type="button"
            aria-label="Cart"
            className="relative text-red-500"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
              />
            </svg>
            {/* <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
              2
            </span> */}
          </button>
        
        </div>
      </div>
    </header>
  )
}

export default Navbar