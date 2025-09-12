import React from 'react'
import { BsFileFill } from "react-icons/bs";
import { MdWoman } from "react-icons/md";
import { MdMan } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight} from "react-icons/fa";




const Products = () => {
const gender=[
  {
    icon:<MdMan />,
    p:'Man'
  },
  {
    icon:<MdWoman />,
    p:'Woman'
  },
]


  return (
    <div className="w-full sm:w-[95%] mt-10 mx-auto">
         <div className='flex flex-col justify-center gap-20' >
         {/* category */}
         <div className="flex justify-items-center w-full p-6 ">
          <div className='flex flex-col justify-center items-start gap-5'>
            <div className='text-red-700 flex justify-center items-center  flex-col md:flex-row'>
              <p><BsFileFill className='text-4xl '/></p>
              <p className='text-xl font-medium'>Category</p>
            </div>
            <h1 className='text-3xl font-bold'>Browes By Category</h1>
            <div className='flex gap-8 mt-12'>
 {gender.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-between px-12 py-6 border border-gray-400 rounded-sm"
            >
              <p className="text-8xl">{item.icon}</p>
              <span className="text-xl">{item.p}</span>
            </div>
          ))}
            </div>
          </div>
          <div >
  <div className="flex gap-3 ">
    <p className="text-2xl bg-gray-200 text-gray-800 rounded-full p-4 ">
      <FaArrowLeft />
    </p>
    <p className="text-2xl text-gray-800 bg-gray-200 rounded-full p-4">
      <FaArrowRight />
    </p>
  </div>
</div>
         </div>   
    </div>
  
    </div>
  )
}

export default Products