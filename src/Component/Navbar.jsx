import React, { useState, useEffect } from 'react';
import { IoReorderThreeOutline, IoCloseOutline } from 'react-icons/io5';
import { NavLink, useLocation } from 'react-router';
import Logo from "../../public/Logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skill", path: "/skill" },
    { name: "Education", path: "/education" },
    { name: "Project", path: "/project" },
    { name: "Contact", path: "/contact" },
  ];

  const getTextColor = (isActive) => {
    if (isActive) return 'text-blue-600';
    if (isScrolled) return 'text-slate-600 hover:text-blue-600';
    return isHome ? 'text-gray-300 hover:text-white' : 'text-slate-600 hover:text-blue-600';
  };

  const getLogoTextColor = () => {
    if (isScrolled) return 'text-slate-900';
    return isHome ? 'text-white' : 'text-slate-900';
  };

  const getMenuIconColor = () => {
    if (isScrolled) return 'text-slate-900 hover:text-blue-600';
    return isHome ? 'text-white hover:text-gray-300' : 'text-slate-900 hover:text-blue-600';
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">

          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <img
              className={`w-10 h-10 object-contain drop-shadow-sm transition-transform duration-300 hover:scale-105 cursor-pointer ${!isScrolled && isHome ? 'brightness-200' : ''}`}
              src={Logo}
              alt="Logo"
            />
            <h2 className={`font-extrabold text-xl md:text-2xl tracking-tight transition-colors duration-300 ${getLogoTextColor()}`}>
              MD ARAFAT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">BHUIYAN</span>
            </h2>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `
                      text-sm font-bold uppercase tracking-wider transition-all duration-300 relative
                      ${getTextColor(isActive)}
                      after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-full after:h-0.5 
                      after:bg-blue-600 after:transform after:scale-x-0 after:transition-transform after:duration-300
                      ${isActive ? 'after:scale-x-100' : 'hover:after:scale-x-100'}
                    `}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a href="/contact" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold shadow-md hover:shadow-lg transform transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wide">
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`transition-colors duration-300 focus:outline-none ${getMenuIconColor()}`}
            >
              {isMobileMenuOpen ? (
                <IoCloseOutline size={32} />
              ) : (
                <IoReorderThreeOutline size={32} />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-400 ease-in-out overflow-hidden ${isMobileMenuOpen ? "max-h-96 border-t border-slate-100" : "max-h-0"
          }`}
      >
        <div className="px-4 py-6 space-y-4 flex flex-col">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => `
                block px-4 py-3 rounded-xl text-base font-semibold transition-colors duration-200
                ${isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                }
              `}
            >
              {item.name}
            </NavLink>
          ))}
          <a
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 block text-center px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-md active:scale-95 transition-transform"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;