import React from "react";
import { FaAngleRight } from "react-icons/fa6";
import { PiDotsSixBold } from "react-icons/pi";
import { BsGripHorizontal } from "react-icons/bs";
import { PiSlidersHorizontalFill } from "react-icons/pi";
import { RxDragHandleDots2 } from "react-icons/rx";

const Categories = () => {
  return (
    <>
    {/* Home categories */}
      <div className="flex bg-gray-100 p-6 justify-center items-center gap-2">
        <p>Home</p>
        <FaAngleRight className="size-3 text-gray-500" />
        <p>Category</p>
      </div>

      <div className="flex gap-6 mt-12 mx-10">
        {/* Categories links */}
      <aside className="flex flex-col gap-2 max-h-60 overflow-scroll w-[15%] shadow-md overflow-x-hidden mt-4">
        <h1 className="text-2xl mb-4 sticky top-0 bg-white">Categories</h1>

        <a href="#" className="hover:text-red-500 transition-all">Smartphone(8)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Electronics(8)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Fashion(12)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Furniture(7)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Jewelry(7)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Cosmetics(7)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Handbags(8)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Game & Console(7)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Cars & Motorbikes(0)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Sneakers(7)</a> 
        <a href="#" className="hover:text-red-500 transition-all">Health & Beauty(7)</a>
      </aside>
      
      {/* burger icon */}
      <div className="flex-1">
        <div className="flex justify-end mr-15">
        <h1 className="border border-gray-300 px-4 hover:border-gray-700 ">All</h1>
      </div>

      <div className="flex gap-4">
        <RxDragHandleDots2 className="size-7 text-gray-300 cursor-pointer hover:text-gray-900"/>
        <PiDotsSixBold className="size-7 text-gray-300 cursor-pointer hover:text-gray-900"/>
        <BsGripHorizontal className="size-7 text-gray-300 cursor-pointer hover:text-gray-900"/>
        <PiSlidersHorizontalFill className="size-7 text-gray-300 cursor-pointer hover:text-gray-900"/>
      </div>
        </div> 
      </div>
    </>
  );
};

export default Categories;
