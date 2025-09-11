import React from 'react'
import { FaLocationArrow } from "react-icons/fa6";
import { BsQrCode } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FiTwitter } from "react-icons/fi";
import { RiLinkedinLine } from "react-icons/ri";



const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10">
    {/* options */}
        <nav
          className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 */}
          <ul className="space-y-2 flex flex-col gap-4 ">
              <p className="text-xl font-bold ">Exclusive</p>
            <li className='text-xl'>Subscribe </li>
            <li className='font-medium'>Get 10% off on your first order</li>
            <div className='flex justify-center items-center border border-amber-50 p-2  rounded-sm'>
                <input type="text" placeholder='Enter Your Email.'  className='' />
                <p><FaLocationArrow className='text-xl'/></p>
            </div>       
          </ul>

          {/* Column 2 */}
          <ul className="space-y-2 flex flex-col gap-4 ">
            <p className="text-xl font-medium">Support</p>
            <li className='text-[16px]'> Block # 5 D1 TownShip Lahore</li>
           <li className='text-[16px]'> exclusive@gmail.com</li>
           <li className='text-[16px]'> +92761996122</li>
          </ul>

          {/* Column 3 */}
          <ul className="space-y-2 flex flex-col gap-2 ">
            <p className="text-xl font-bold ">Exclusive</p>
            <li className='text-[16px]'> My Account</li>
        <li className='text-[16px]'> Login/Register</li>
        <li className='text-[16px]'> Cart</li>
        <li className='text-[16px]'> WishList</li>
          </ul>

          {/* Column 4 */}
          <ul className="space-y-2 flex flex-col gap-4 ">
            <p className="text-xl font-bold ">Download App</p>
            <p className=' text-gray-200'>Save with App New Users only</p>
            <p><BsQrCode className='text-7xl'/></p>
            <div className='flex justify-items-center gap-5 text-xl'>
                <p><FiTwitter /></p>
                <p><RiLinkedinLine /></p>
                <p><FaInstagram /></p>
                <p><FaFacebookF /></p>
            </div>
            <div>
            </div>
          </ul>        
        </nav>

        {/* Divider */}
        <div className="border-t border-white mt-8 pt-6">
          <div className="flex items-center justify-center gap-4">
            <p className=" text-gray-400">
              @ Exclusive. All rights reserved.
            </p>
            
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer