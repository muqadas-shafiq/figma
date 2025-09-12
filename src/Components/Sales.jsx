import React from 'react'
import { BsFileFill } from "react-icons/bs";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Sales = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full sm:w-[95%] mt-10 mx-auto justify-between items-center gap-6">
      
    
      <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-6 p-6">
        
      
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
          <div className="text-red-700 flex justify-center items-center gap-2">
            <BsFileFill className="text-4xl" />
            <p className="text-xl font-medium">Category</p>
          </div>
          <h1 className="text-3xl font-bold">Flash sales</h1>
        </div>

  {/* time */}
        <div className="flex flex-col sm:flex-row justify-start items-center gap-6">
          
        
          <div className="flex flex-row justify-center items-center gap-4">
            <div>
              <p className="text-xl font-bold">Days</p>
              <h1 className="text-4xl font-bold">03</h1>
            </div>
            <p className="text-5xl pt-2 text-red-700">:</p>
          </div>

          
          <div className="flex flex-row justify-center items-center gap-4">
            <div>
              <p className="text-xl font-bold">Hours</p>
              <h1 className="text-4xl font-bold">23</h1>
            </div>
            <p className="text-5xl pt-2 text-red-700">:</p>
          </div>

          
          <div className="flex flex-row justify-center items-center gap-4">
            <div>
              <p className="text-xl font-bold">Minutes</p>
              <h1 className="text-4xl font-bold">19</h1>
            </div>
            <p className="text-5xl pt-2 text-red-700">:</p>
          </div>

        
          <div className="flex flex-row justify-center items-center gap-4">
            <div>
              <p className="text-xl font-bold">Seconds</p>
              <h1 className="text-4xl font-bold">56</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <div className="flex gap-3 justify-center items-center">
        <p className="text-2xl bg-gray-200 text-gray-800 rounded-full p-4 cursor-pointer hover:bg-gray-300 transition">
          <FaArrowLeft />
        </p>
        <p className="text-2xl text-gray-800 bg-gray-200 rounded-full p-4 cursor-pointer hover:bg-gray-300 transition">
          <FaArrowRight />
        </p>
      </div>
    </div>
  )
}

export default Sales
