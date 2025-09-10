import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";

import { FaRegHeart } from "react-icons/fa";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white py-4 px-6 shadow-md">
      <div className="flex items-center justify-between">
      
        <div className="text-xl font-bold text-gray-800">Exclusive</div>

        {/*Links */}
        <ul className="hidden md:flex space-x-10">
          {["Home", "Shop", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="group relative cursor-pointer text-gray-700 font-sans font-medium" >
                   {item}   </li>
          ))}
        </ul>

        {/* search bar */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="what are you looking for?"
              className="pl-10 pr-4 py-2 rounded-xl bg-gray-100"
            />
            <  FaSearch  className="absolute left-3 top-1/2 transform -translate-y-1/2 " />
          </div>

          {/* Icons */}
          <button className="text-xl text-gray-700 hover:text-black">
            < FaRegHeart />
          </button>
          <button className="text-2xl">
          
<IoCartOutline />
          </button>

          {/*Mobile*/}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl text-gray-700 hover:text-black"
            >
              {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      
    {menuOpen && (
  <ul className="md:hidden mt-4 space-y-4 px-2">
    {["Home", "Shop", "About", "Contact"].map((item) => (
      <li
        key={item}
        className="text-gray-700 hover:text-black border-b pb-2"
      >
        {item}
      </li>
    ))}

    {/* Search Bar in Mobile Menu */}
    <div className="relative mt-2">
      <input
        type="text"
        placeholder="what are you looking for?"
        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
      />
      <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
    </div>
  </ul>
)}

    </nav>
  );
};

export default Navbar;
