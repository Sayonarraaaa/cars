import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import PrimaryButton from './primarybutton';

const Navbar = ({ onCartClick, cartItemsCount = 0, onMenuClick, navLinks }) => {
  const location = useLocation();

  const renderNavLink = (link, isMobile = false) => (
    <NavLink
      key={link.to}
      to={link.to}
      className={({ isActive }) => `relative font-medium transition-colors duration-200 px-3 py-2 rounded-md ${isActive ? 'text-white bg-white/10' : 'text-gray-300 hover:bg-white/5'}`}
    >
      {link.label}
    </NavLink>
  );

  return (
    <nav className="w-full flex justify-between items-center px-4 sm:px-6 md:px-8 lg:px-12 py-4 bg-gray-900/70 backdrop-blur-lg shadow-lg sticky top-0 z-50 border-b border-white/10">
      <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
       A-Wheels
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-5">
        {navLinks.map((link) => renderNavLink(link))}
        {cartItemsCount > 0 ? (
          <PrimaryButton
            label={`Cart (${cartItemsCount})`}
            onClick={onCartClick}
            intent="accent"
            size="sm"
          />
        ) : (
          <button onClick={onCartClick} className="relative font-medium transition-colors duration-200 text-gray-300 hover:text-purple-400">Cart</button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-300 hover:text-purple-400 focus:outline-none"
        onClick={(e) => onMenuClick(e)}
        aria-label="Toggle menu"
      >
        <span className="sr-only">Open main menu</span>
        {/* Hamburger Icon */}
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>      
      </button>
    </nav>
  );
};

export default Navbar;