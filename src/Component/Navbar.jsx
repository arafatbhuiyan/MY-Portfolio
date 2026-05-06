import React from 'react';
import { IoReorderThreeOutline } from 'react-icons/io5';
import { NavLink } from 'react-router';
import Logo from "../../public/Logo.png"

const Navbar = () => {
  const links = (
    <>
      <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/about">About</NavLink></li>
      <li><NavLink to="/skill">Skill</NavLink></li>
      <li><NavLink to="/education">Education</NavLink></li>
      <li><NavLink to="/project">Project</NavLink></li>
      <li><NavLink to="/contact">Contact</NavLink></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      
      {/* Left side */}
      <div className="navbar-start">
        
        {/* Mobile menu icon */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <IoReorderThreeOutline size={25} />
          </div>

          {/* Mobile dropdown menu */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 z-50"
          >
            {links}
          </ul>
        </div>

        {/* Logo */}
        <div className='flex'>
          <img className='w-7' src={Logo} alt="Logo" />
          <h2 className=' font-bold text-xl ml-1'>MD ARAFAT BHUIYAN</h2> 
        </div>
        
      </div>

      {/* Desktop menu */}
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>

    </div>
  );
};

export default Navbar;