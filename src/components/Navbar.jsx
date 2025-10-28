import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { FaBagShopping } from 'react-icons/fa6';
import { HiOutlineMenu } from 'react-icons/hi';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const triggerPoint = 64;
      setIsSticky(window.scrollY > triggerPoint);
    };

    // Only enable scroll effect on desktop screens
    if (window.innerWidth >= 768) {
      window.addEventListener('scroll', handleScroll);
    }

    // Cleanup
    return () => {
      if (window.innerWidth >= 768) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300
        ${isSticky ? 'text-black bg-white/50 backdrop-blur-xl' : 'text-white'}
      `}
    >
      <div className="relative flex items-center justify-between px-4 md:px-8 py-3">
        {/* Left side */}
        <div className="flex items-center">
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <HiOutlineMenu />
          </button>

          <div className="hidden md:flex space-x-6 ml-6">
            <span className="cursor-pointer hover:text-pink-500">Home</span>
            <span className="cursor-pointer hover:text-pink-500">Shop</span>
            <span className="cursor-pointer hover:text-pink-500">Products</span>
            <span className="cursor-pointer hover:text-pink-500">Work</span>
          </div>
        </div>

        {/* Center Logo */}
        <h1 className="sm:text-md absolute left-1/2 transform -translate-x-1/2 md:text-3xl lavishly-yours-regular">
          FLOWER WORLD
        </h1>

        {/* Right side */}
        <div className="flex items-center space-x-4 text-xl">
          <FaSearch className="cursor-pointer hover:text-pink-500" />
          <div className="relative">
            <FaBagShopping className="cursor-pointer hover:text-pink-500" />
            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full px-1.5">
              0
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-2 px-4">
          <span className="block py-2 cursor-pointer hover:text-pink-500">Home</span>
          <span className="block py-2 cursor-pointer hover:text-pink-500">Shop</span>
          <span className="block py-2 cursor-pointer hover:text-pink-500">Products</span>
          <span className="block py-2 cursor-pointer hover:text-pink-500">Work</span>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
