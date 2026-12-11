import React from "react";
import productImg1 from '../../assets/images/product-1.jpg'
import Image from '../../components/ui/image'
import { FaHeart } from 'react-icons/fa'
import { IoCart } from 'react-icons/io5'
import { GoGitCompare } from 'react-icons/go'

const ProductCard = ({name,image,price, isNew, discount, category}) => {
  return (
    <div className="group">
      <div className=" w-full aspect-[16/16] relative shadow overflow-hidden">
        <Image src={image} className="w-full h-full object-cover" />
        {isNew &&
            <span className="inline-block bg-black1 py-2 px-7.5 font-bold text-sm text-white capitalize absolute left-5 top-5 z-20">
            New
            </span>
        }
        {discount &&
            <span className="inline-block bg-black1 py-2 px-7.5 font-bold text-sm text-white capitalize absolute left-5 top-5 z-20">
            {discount}%
            </span>
        }
        <div className="bg-white absolute bottom-0 left-0 w-full px-7.5 py-6.25 grid grid-cols-1 gap-5 translate-y-full group-hover:translate-y-0 transition-all duration-300">
          <div className="flex justify-end items-center gap-4">
            <span className="text-base text-gray1 font-medium hover:text-black1 cursor-pointer">
              Add to Wish List
            </span>
            <FaHeart />
          </div>
          <div className="flex justify-end items-center gap-4">
            <span className="text-base text-gray1 font-medium hover:text-black1 cursor-pointer">
              Compare
            </span>
            <GoGitCompare />
          </div>
          <div className="flex justify-end items-center gap-4">
            <span className="text-base text-gray1 font-medium hover:text-black1 cursor-pointer">
              Add to Cart
            </span>
            <IoCart />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-6">
        <h4 className="text-xl font-bold text-black1">{name}</h4>
        <span className="font-normal text-base text-gray1">${price}</span>
      </div>
      <div className="mt-3.75">
        <span className="font-normal text-base text-gray1">{category}</span>
      </div>
    </div>
  );
};

export default ProductCard;