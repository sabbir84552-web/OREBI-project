import React, { useContext } from "react"; // ১. useContext যোগ করা হয়েছে
import picone from "../../assets/Ad_1.jpg";
import pictwo from "../../assets/Ad_2.png";
import picthree from "../../assets/Ad_3.jpg";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SliderPackage from "react-slick";
import Container from "../common/Container";
import Flex from "../common/Flex";
import { Heart, RefreshCcw, ShoppingCart, Van } from "lucide-react";
import { SlReload } from "react-icons/sl";
import Image from "../common/Image";
import { Link } from "react-router-dom";
// ভুল ছিল: import { CartContext } from "../context/CartContext";
// সঠিক (ফোল্ডার ডেপথ অনুযায়ী দেখুন):
// import { CartContext } from "../../context/CartContext"; // ২. CartContext ইম্পোর্ট করা হয়েছে (পাথ চেক করে নেবেন)
import { CartContext } from '../context/CartContext';
const Slider = SliderPackage.default || SliderPackage;

const Banner = () => {
  const { addToCart } = useContext(CartContext); // ৩. Context থেকে addToCart আনলাম

  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <>
      <Slider {...settings} className="pt-30">
        <div className="bg-[url(/src/assets/chobi.png)] py-75 bg-no-repeat bg-center bg-cover"></div>
        <div className="bg-[url(/src/assets/chobi.png)] py-75 bg-no-repeat bg-center bg-cover"></div>
        <div className="bg-[url(/src/assets/chobi.png)] py-75 bg-no-repeat bg-center bg-cover"></div>
        <div className="bg-[url(/src/assets/chobi.png)] py-75 bg-no-repeat bg-center bg-cover"></div>
        <div className="bg-[url(/src/assets/chobi.png)] py-75 bg-no-repeat bg-center bg-cover"></div>
        <div className="bg-[url(/src/assets/chobi.png)] py-75 bg-no-repeat bg-center bg-cover"></div>
      </Slider>

      <Container className={"pt-10"}>
        <Flex className={"justify-between"}>
          <div className="">
            <span className="mr-3 text-[20px] font-bold text-[#262626]">2</span>
            <span className="text-[16px] text-[#6D6D6D]">
              Two years warranty
            </span>
          </div>
          <div className="flex">
            <Van />
            <span className="ml-3">Free shipping</span>
          </div>
          <div className="flex items-center">
            <SlReload />
            <span className="ml-3 text-[16px] text-[#6D6D6D]">
              Return policy in 30 days
            </span>
          </div>
        </Flex>
      </Container>

      <Container className={"pt-10"}>
        <Flex className={"gap-x-5"}>
          <div>
            <Image IMGsrc={picone} />
          </div>
          <div>
            <Image className={"pb-5"} IMGsrc={pictwo} />
            <Image IMGsrc={picthree} />
          </div>
        </Flex>
      </Container>

      <Container>
        <h3 className="text-[#262626] text-[40px] font-bold py-16.25">
          New Arrivals
        </h3>
      </Container>

      <Container className={`flex justify-between`}>
        {/* Product Card 1 */}
        <div className="w-75">
          <div className=" relative group bg-[url(/src/assets/ad1.png)] py-64 bg-center bg-no-repeat ">
            <div className="absolute bottom-15 right-5 flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out transform translate-y-2 group-hover:translate-y-0">
              <button className="cursor-pointer flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Add to Wish List</span>
                <Heart size={16} className="fill-black stroke-black" />
              </button>

              <button className="cursor-pointer flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Compare</span>
                <RefreshCcw size={16} />
              </button>

              {/* ৪. onClick={addToCart} বসানো হলো */}
              <button onClick={addToCart} className="cursor-pointer flex items-center gap-2 text-sm font-bold text-black hover:opacity-70 transition-opacity">
                <span>Add to Cart</span>
                <ShoppingCart size={16} />
              </button>
            </div>

            <div className="absolute top-2 left-2">
              <Link to={"/"}>
                <button className="cursor-pointer text-white text-[14px] font-bold py-4.5 px-11.5 bg-black">
                  New
                </button>
              </Link>
            </div>
            <div className="absolute bottom-0">
              <div className="flex items-center gap-x-12">
                <h3 className="text-[#262626] text-[20px] font-bold">
                  Basic Crew Neck Tee
                </h3>
                <h3 className="text-[#767676] text-[16px] font-normal">
                  $44.00
                </h3>
              </div>
              <h3 className="text-[16px] font-normal text-[#767676]">Back</h3>
            </div>
          </div>
        </div>

        {/* Product Card 2 */}
        <div className="w-75">
          <div className=" relative group bg-[url(/src/assets/ad2.png)] py-64 bg-center bg-no-repeat ">
            <div className="absolute bottom-15 right-5 flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out transform translate-y-2 group-hover:translate-y-0">
              <button className="flex items-center cursor-pointer gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Add to Wish List</span>
                <Heart size={16} className="fill-black stroke-black" />
              </button>

              <button className="flex items-center cursor-pointer gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Compare</span>
                <RefreshCcw size={16} />
              </button>

              {/* ৪. onClick={addToCart} বসানো হলো */}
              <button onClick={addToCart} className="flex items-center cursor-pointer gap-2 text-sm font-bold text-black hover:opacity-70 transition-opacity">
                <span>Add to Cart</span>
                <ShoppingCart size={16} />
              </button>
            </div>

            <div className="absolute top-2 left-2">
              <Link to={"/"}>
                <button className="cursor-pointer text-white text-[14px] font-bold py-4.5 px-11.5 bg-black">
                  New
                </button>
              </Link>
            </div>
            <div className="absolute bottom-0">
              <div className="flex items-center gap-x-12">
                <h3 className="text-[#262626] text-[20px] font-bold">
                  Basic Crew Neck Tee
                </h3>
                <h3 className="text-[#767676] text-[16px] font-normal">
                  $44.00
                </h3>
              </div>
              <h3 className="text-[16px] font-normal text-[#767676]">Back</h3>
            </div>
          </div>
        </div>

        {/* Product Card 3 */}
        <div className="w-75">
          <div className=" relative group bg-[url(/src/assets/ad3.png)] py-64 bg-center bg-no-repeat ">
            <div className="absolute bottom-15 right-5 flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out transform translate-y-2 group-hover:translate-y-0">
              <button className="cursor-pointer flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Add to Wish List</span>
                <Heart size={16} className="fill-black stroke-black" />
              </button>

              <button className="cursor-pointer flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Compare</span>
                <RefreshCcw size={16} />
              </button>

              {/* ৪. onClick={addToCart} বসানো হলো */}
              <button onClick={addToCart} className="cursor-pointer flex items-center gap-2 text-sm font-bold text-black hover:opacity-70 transition-opacity">
                <span>Add to Cart</span>
                <ShoppingCart size={16} />
              </button>
            </div>

            <div className="absolute top-2 left-2">
              <Link to={"/"}>
                <button className="cursor-pointer text-white text-[14px] font-bold py-4.5 px-11.5 bg-black">
                  New
                </button>
              </Link>
            </div>
            <div className="absolute bottom-0">
              <div className="flex items-center gap-x-12">
                <h3 className="text-[#262626] text-[20px] font-bold">
                  Basic Crew Neck Tee
                </h3>
                <h3 className="text-[#767676] text-[16px] font-normal">
                  $44.00
                </h3>
              </div>
              <h3 className="text-[16px] font-normal text-[#767676]">Back</h3>
            </div>
          </div>
        </div>

        {/* Product Card 4 */}
        <div className="w-75">
          <div className=" relative group bg-[url(/src/assets/ad4.png)] py-64 bg-center bg-no-repeat ">
            <div className="absolute bottom-15 right-5 flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out transform translate-y-2 group-hover:translate-y-0">
              <button className="cursor-pointer flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Add to Wish List</span>
                <Heart size={16} className="fill-black stroke-black" />
              </button>

              <button className="cursor-pointer flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span>Compare</span>
                <RefreshCcw size={16} />
              </button>

              {/* ৪. onClick={addToCart} বসানো হলো */}
              <button onClick={addToCart} className="cursor-pointer flex items-center gap-2 text-sm font-bold text-black hover:opacity-70 transition-opacity">
                <span>Add to Cart</span>
                <ShoppingCart size={16} />
              </button>
            </div>

            <div className="absolute top-2 left-2">
              <Link to={"/"}>
                <button className="cursor-pointer text-white text-[14px] font-bold py-4.5 px-11.5 bg-black">
                  New
                </button>
              </Link>
            </div>
            <div className="absolute bottom-0">
              <div className="flex items-center gap-x-12">
                <h3 className="text-[#262626] text-[20px] font-bold">
                  Basic Crew Neck Tee
                </h3>
                <h3 className="text-[#767676] text-[16px] font-normal">
                  $44.00
                </h3>
              </div>
              <h3 className="text-[16px] font-normal text-[#767676]">Back</h3>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};

export default Banner;