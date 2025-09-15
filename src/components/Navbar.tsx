// src/components/Navbar.tsx
import React from 'react';
import { Link } from 'react-router-dom';
const Navbar: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href')?.substring(1);
    const targetElement = document.getElementById(targetId!);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };
  return (

    <nav className="bg-[#001f54] absolute top-0 left-0 right-0 z-20 p-4 md:p-8 flex items-center justify-between">
      {/* Brand Logo and Name */}
      <div className="flex items-center space-x-2">
        <Link to='/'>
        <img src="./logo.jpg" alt="Discover Group Logo" className="h-10 w-10 rounded-lg" />
        {/* <span className="text-black text-xl md:text-2xl font-bold tracking-tight">iscover Group</span> */}
      </Link>
      </div>

      {/* Navigation Links */}
      <ul className="hidden md:flex space-x-8 text-white text-base font-medium">
        <li><a href="#home" onClick={handleScroll} className="hover:text-black transition-colors duration-300">Home</a></li>
        <li><a href="#why-choose-us" onClick={handleScroll} className="hover:text-black transition-colors duration-300">Why Us</a></li>
        <li><a href="#featured-tours" onClick={handleScroll} className="hover:text-black transition-colors duration-300">Tours</a></li>
        <li><a href="#testimonials" onClick={handleScroll} className="hover:text-black transition-colors duration-300">Testimonials</a></li>
      </ul>

      {/* Language Switcher */}
      <div className="flex items-center space-x-2 text-white font-medium">
        <span>EN</span>

        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;