import React, { useState, useEffect, useRef, useContext } from "react"; // ১. useContext যোগ করা হয়েছে
import Container from "../common/Container";
import Flex from "../common/Flex";
import { LuAlignLeft } from "react-icons/lu";
import { MdOutlineSearch } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaUser, FaShoppingCart, FaCaretDown } from "react-icons/fa";
// import { CartContext } from "../context/CartContext"; // ২. CartContext ইম্পোর্ট করা হয়েছে (পাথ চেক করে নেবেন)
import { CartContext } from '../context/CartContext';
const Header = () => {
  const { cartCount } = useContext(CartContext); // ৩. Context থেকে cartCount আনলাম
  const [showCategory, setShowCategory] = useState(false);
  const categoryRef = useRef(null);

  // বাইরে ক্লিক করলে ড্রপডাউন বন্ধ হওয়া
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setShowCategory(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="fixed z-10 w-full bg-amber-50 ">
        <Container className={`border-b py-3`}>
          <Flex className={""}>
            <div className="text-2xl pr-120">
              <Link to={"/"}>OREBI</Link>
            </div>
            <ul className="flex items-center gap-x-5">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <Link to={"/about"}>About</Link>
              </li>
              <li>
                <Link to={"/shop"}>Shop</Link>
              </li>
              <li>
                <Link to={"/contact"}>Contacts</Link>
              </li>
            </ul>
          </Flex>
        </Container>
        <Container className={"py-3"}>
          <Flex className={`justify-between`}>
            <div ref={categoryRef} className="relative">
              <button
                type="button"
                onClick={() => setShowCategory((prev) => !prev)}
                aria-haspopup="true"
                aria-expanded={showCategory}
                className="cursor-pointer flex items-center gap-x-2 font-semibold text-gray-800 hover:text-black transition-colors"
              >
                <LuAlignLeft className="text-xl" />
                <span>Shop by category</span>
              </button>

              {/* Dropdown Menu */}
              {showCategory && (
                <ul className="absolute left-0 top-full mt-3 w-52 bg-[#262626] text-[#979797] py-2 shadow-lg z-50 rounded-sm">
                  {["Accesories", "Furniture", "Electronics", "Clothes", "Bags"].map((item, index) => (
                    <li key={index} className="border-b border-[#2D2D2D] last:border-none">
                      <Link
                        to="/shop"
                        onClick={() => setShowCategory(false)}
                        className="block px-5 py-3 hover:text-white hover:pl-7 transition-all duration-300"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="relative w-125">
              <input
                type="text"
                placeholder="Search products..."
                className="rounded-2xl w-full px-5 py-3 bg-white border-none outline-none text-sm placeholder:text-gray-400"
              />
              <MdOutlineSearch className="absolute top-1/2 -translate-y-1/2 right-4 text-2xl text-gray-500 cursor-pointer" />
            </div>
            
            {/* User & Cart Action Controls */}
            <div className="flex items-center gap-x-5">
              <button type="button" className="cursor-pointer flex items-center gap-x-1 hover:text-gray-600 transition-colors">
                <FaUser />
                <FaCaretDown className="text-xs" />
              </button>
              
              {/* ৪. কার্ট বাটন ও লাল কাউন্টার ব্যাজ */}
              <button type="button" aria-label="Shopping Cart" className="cursor-pointer hover:text-gray-600 transition-colors relative">
                <FaShoppingCart className="text-lg" />
                {cartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
                
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;