import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              alt="Career Bridge"
              className="h-8 w-auto"
            />
            <span className="text-lg font-bold text-indigo-400">
             
              <Link to="/">Career Bridge</Link>
            </span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-300"
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-6 h-6"
              >
                <path
                  d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-6 h-6"
              >
                <path
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:gap-x-12">
          <a href="#" className="text-sm font-semibold hover:text-indigo-400">
            Courses
          </a>
          <a href="#" className="text-sm font-semibold hover:text-indigo-400">
            Programs
          </a>
          <a href="#" className="text-sm font-semibold hover:text-indigo-400">
            Mentorship
          </a>
          <a href="#" className="text-sm font-semibold hover:text-indigo-400"><Link to="/about">About Us</Link>
         
          </a>
          <a href="#" className="text-sm font-semibold hover:text-indigo-400">
            Contact
          </a>
        </div>

        {/* Login Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a
            href="#"
            className="text-sm font-semibold text-indigo-400 hover:text-indigo-300"
          >
         
            <Link to="/login">   Log in</Link>
             <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-gray-800 px-6 py-4 space-y-3">
          <a href="#" className="block text-sm font-semibold hover:text-indigo-400">
            Courses
          </a>
          <a href="#" className="block text-sm font-semibold hover:text-indigo-400">
            Programs
          </a>
          <a href="#" className="block text-sm font-semibold hover:text-indigo-400">
            Mentorship
          </a>
          <a href="#" className="block text-sm font-semibold hover:text-indigo-400">
            About Us
          </a>
          <a href="#" className="block text-sm font-semibold hover:text-indigo-400">
            Contact
          </a>
          <hr className="border-gray-700" />
          <a
            href="#"
            className="block text-sm font-semibold text-indigo-400 hover:text-indigo-300"
          >
            Log in →
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
