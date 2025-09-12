import React from "react";
import lady from "../assets/lady.png";

const Explore = () => {
  return (
    <div className="w-full  bg-gray-100 flex flex-col md:flex-row items-center justify-between px-6 md:px-16 ">
      {/* Left Content */}
      <div className="flex flex-col justify-center items-center  font-bold gap-3 md:gap-5 text-gray-900">
        <h1 className="bg-white p-3 text-4xl md:text-6xl ">LET'S</h1>
        <h1 className="text-4xl md:text-6xl">EXPLORE</h1>
        <h1 className="bg-amber-200 p-3 text-4xl md:text-6xl">UNIQUE</h1>
        <h1 className="text-4xl md:text-6xl">CLOTHES</h1>
        <p className="text-gray-600">Live for influential and innovative fashion!</p>
        <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg ">
          SHOP NOW
        </button>
      </div>

      {/* Right Image */}
    
<div className="flex justify-center items-center md:justify-start mt-10 md:mt-0 w-full md:w-[60%] ">
  <img
    src={lady}
    alt="lady"
    className="w-[280px]  md:w-[420px] object-cover"
  />
</div>

    </div>
  );
};

export default Explore;
