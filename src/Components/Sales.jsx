import React from 'react'
import { BsFileFill } from "react-icons/bs";
// import { FaArrowLeft } from "react-icons/fa";
// import { FaArrowRight} from "react-icons/fa";



const Sales = () => {
  return (
   <div className="flex flex-col lg:flex-row w-full sm:w-[95%] mt-10 mx-auto">
  <div className="flex justify-items-center w-full p-6 gap-6">
    {/* Left side (Category + Flash sales) */}
    <div className="flex  justify-center items-start gap-5">
      <div className="text-red-700 flex  justify-center items-center">
        <p>
          <BsFileFill className="text-4xl " />
        </p>
        <p className="text-xl font-medium">Category</p>
      </div>
      <h1 className="text-3xl font-bold">Flash sales</h1>
    </div>

    {/* Timer blocks */}
    <div className="flex flex-row justify-center gap-4">
      <div>
        <p className="text-xl font-bold">Days</p>
        <h1 className="text-4xl font-bold">03</h1>
      </div>
      <p className="text-5xl pt-2 text-red-700">:</p>
    </div>

    <div className="flex flex-row justify-center gap-4">
      <div>
        <p className="text-xl font-bold">Hours</p>
        <h1 className="text-4xl font-bold">23</h1>
      </div>
      <p className="text-5xl pt-2 text-red-700">:</p>
    </div>

    <div className="flex flex-row justify-center gap-4">
      <div>
        <p className="text-xl font-bold">Minutes</p>
        <h1 className="text-4xl font-bold">19</h1>
      </div>
      <p className="text-5xl pt-2 text-red-700">:</p>
    </div>

    <div className="flex flex-row justify-center gap-4">
      <div>
        <p className="text-xl font-bold">Seconds</p>
        <h1 className="text-4xl font-bold">56</h1>
      </div>
    </div>
  </div>
</div>


        
    
  )
}

export default Sales

{/*       
           <div className="flex gap-3 ">
            <p className="text-2xl bg-gray-200 text-gray-800 rounded-full p-4 ">
              <FaArrowLeft />
            </p>
            <p className="text-2xl text-gray-800 bg-gray-200 rounded-full p-4">
              <FaArrowRight />
            </p>
          </div> */}