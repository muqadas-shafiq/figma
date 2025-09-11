import React from 'react'
import browse from '../assets/image-three.png'
import girl from '../assets/image-five.png'
import sale from '../assets/image-four.png'

const Products = () => {
  return (
    <div className="w-full sm:w-[95%] mt-10 mx-auto">
         <div className='flex flex-col justify-center gap-10' >
      <img
        src={browse}
        alt="Hero"
        className="w-full object-cover"
      />
    <img src={girl} 
     alt="girl"
        className="w-full object-cover"/>
    <img src={sale} 
     alt="sale"
        className="w-full object-cover"/>
    </div>
    </div>
  )
}

export default Products