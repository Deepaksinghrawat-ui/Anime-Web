import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-white text-2xl font-bold hover:text-pink-400 transition duration-300"
            >
              AnimeHub
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-pink-400 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                ></path>
              </svg>
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link
              to="/manga"
              className="text-white hover:text-pink-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Manga
            </Link>
            <Link
              to="/animepage"
              className="text-white hover:text-pink-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Anime
            </Link>
            <Link
              to="/news"
              className="text-white hover:text-pink-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              News
            </Link>
            <Link
              to="/community"
              className="text-white hover:text-pink-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Community
            </Link>
            <Link
              to="/categories"
              className="text-white hover:text-pink-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Categories
            </Link>

            {/* Login */}
            <Link
              to="/login"
              className="text-white hover:text-pink-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              Home
            </Link>
            <Link
              to="/manga"
              className="text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              Manga
            </Link>
            <Link
              to="/animepage"
              className="text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              Anime
            </Link>
            <Link
              to="/news"
              className="text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              News
            </Link>
            <Link
              to="/community"
              className="text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              Community
            </Link>
            <Link
              to="/categories"
              className="text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              Categories
            </Link>
            <Link
              to="/login"
              className=" bg-pink-500 text-white hover:text-pink-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
