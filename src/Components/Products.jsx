import React from 'react'
import browse from '../assets/image-three.png'
import girl from '../assets/image-five.png'
import sale from '../assets/image-four.png'
import category from '../assets/image-one.png'

const Products = () => {
  return (
    <div className="w-full sm:w-[95%] mt-10 mx-auto">
         <div className='flex flex-col justify-center gap-20' >
          <img
        src={category}
        alt="category"
        className="w-full object-cover"
      />
      <img
        src={browse}
        alt="browse"
        className="w-full object-cover "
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