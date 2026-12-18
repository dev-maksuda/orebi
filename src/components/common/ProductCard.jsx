import React from "react";
import Image from "../../components/ui/Image";
import productImg1 from "../../assets/image/product-1.jpg";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { TbGitCompare } from "react-icons/tb";
import { Link } from "react-router";

const Productard = ({ name, image, price, isNew, discount, category, slug="#" }) => {
  return (
    <Link to={`/shop/${slug}`} className="group inline-block">
      <div className=" w-full aspect-[16/16] relative shadow overflow-hidden">
        <Image src={image} alt="img" className="w-full h-full object-cover" />
        {isNew && (
          <span className="inline-block bg-black1 py-2 px-7.5 text-white font-bold absolute top-5 left-5 capitalize">
            New
          </span>
        )}
        {discount && (
          <span className="inline-block bg-black1 py-2 px-7.5 text-white font-bold absolute top-5 left-5 capitalize">
            {discount}%
          </span>
        )}

        <div className="bg-white absolute bottom-0 left-0 w-full px-7.5 py-6.25 grid grid-cols-1 gap-5 translate-y-full group-hover:translate-y-0 transition-all duration-300 ">
          <div className="flex justify-end items-center gap-4">
            <span className="font-normal text-base text-gray1 font-medium hover:text-black1 cursor-pointer">
              Add to Wish List
            </span>
            <FaHeart />
          </div>
          <div className="flex justify-end items-center gap-4">
            <span className="font-normal text-base text-gray1 font-medium hover:text-black1 cursor-pointer">
              Compare
            </span>
            <TbGitCompare />
          </div>
          <div className="flex justify-end items-center gap-4">
            <span className="font-normal text-base text-gray1 font-medium hover:text-black1 cursor-pointer">
              Add to Cart
            </span>
            <FaShoppingCart />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-6 ">
        <h4 className="text-xl font-bold text-black1">{name}</h4>
        <span className="font-normal text-base text-gray1">${price}</span>
      </div>
      <div className="mt-3.75">
        <span className="font-normal text-base text-gray1">{category}</span>
      </div>
    </Link>
  );
};

export default Productard;