import React from 'react'
import arivals from '../assets/image-six.png'
import option from '../assets/image-seven.png'



const Arivals = () => {
  return (
    <div className="w-full sm:w-[95%] mt-10 mx-auto">
        <div className='flex flex-col justify-center items-center gap-30' >
             <img
                    src={arivals}
                    alt="arivals"
                    className="w-full object-cover"
                  />
                   <img
        src={option}
        alt="option"
        className="w-[70%]  object-cover"
      />
        </div>
    </div>
  )
}

export default Arivals