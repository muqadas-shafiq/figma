import React from 'react';
import { IoIosArrowForward } from "react-icons/io";
import heroSection from '../assets/hero-section.png';

const Home = () => {
  const categories = [
    {
      title: "Women's Fashion",
      Icon: <IoIosArrowForward />,
    },
    {
      title: "Men's Fashion",
      Icon: <IoIosArrowForward />,
    },
  ];

  return (
    <div className="flex md:flex-row flex-col">
      {/* section 1 */}
      <div className="md:w-[30%] w-full p-6 border-r border-gray-500 mr-10">
        <div className="">
          {categories.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3"
            >
              <p className="text-gray-700 font-medium">{item.title}</p>
              <span className="text-gray-500">{item.Icon}</span>
            </div>
          ))}
        </div>
      </div>
{/* section 2 */}

      <div className="w-full sm:w-[70%] mx-auto">
  <img
    src={heroSection}
    alt="Hero"
    className="w-full object-cover"
  />
</div>

    </div>
  );
};

export default Home;
