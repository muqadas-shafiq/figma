import React from 'react'
import { FaRegEye } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaStar, FaArrowLeft } from "react-icons/fa";  // <-- Arrow import add kiya
import Tshirt from '../assets/img-one.jpg'
import boy from '../assets/img-two.jpg'
import shirt from '../assets/img-three.jpg'

const Category = () => {

  const container = [
    {
      id: 1,
      name: "AK-900wired keyboard",
      discount: "-35%",
      price: 960,
      oldPrice: 1160,
      img: Tshirt,
      rating: 4,
      reviews: 120,
    },
    {
      id: 2,
      name: "IPS LCD gaming moniter",
      discount: "-30%",
      price: 370,
      oldPrice: 400,
      img: boy,
      rating: 5,
      reviews: 99,
    },
    {
      id: 3,
      name: "S-Series Comfort Chair",
      discount: "-25%",
      price: 375,
      oldPrice: 400,
      img: shirt,
      rating: 4,
      reviews: 99,
    },
    {
      id: 4,
      name: "Cotton T-Shirt",
      discount: "-20%",
      price: 280,
      oldPrice: 350,
      img: Tshirt,
      rating: 3,
      reviews: 50,
    },
  ];

  return (
    <div className="flex flex-wrap gap-6 justify-center p-4 sm:p-6">
      {container.map((p) => (
        <div
          key={p.id}
          className=" w-full sm:w-64 bg-gray-100 p-4 flex flex-col items-center"
        >
          {/* Left */}
      <div className='flex flex-row '>    <button
            className=" h-10 rounded-sm text-white px-2 bg-red-700 flex items-center justify-center  "
          >
            <p>{p.discount}</p>
          </button>

           {/* Product image */}
          <img
            src={p.img}
            alt={p.name}
            className="w-40 h-40  object-contain my-4"
          />

          {/* Right icons */}
          <div className="flex flex-col gap-2">
            <button className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center">
              <FaRegHeart className="text-gray-600" />
            </button>
            <button className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition">
              <FaRegEye className="text-gray-600" />
            </button>
          </div>

         </div>

          {/* Add To Cart button */}
          <button className="w-full bg-black text-white py-2 rounded hover:opacity-90 transition">
            Add To Cart
          </button>

          {/* Product info */}
          <div className="w-full mt-3 text-center">
            <h3 className="font-medium text-gray-800 text-sm sm:text-base">{p.name}</h3>

            {/* Price */}
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="text-red-500 font-semibold">${p.price}</span>
              <span className="line-through text-gray-400 text-sm">
                ${p.oldPrice}
              </span>
            </div>

            {/* Ratings */}
            <div className="flex items-center justify-center gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`${
                    i < p.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
              <span className="text-sm text-gray-500">({p.reviews})</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Category;
