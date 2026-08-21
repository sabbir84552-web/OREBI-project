import React from 'react'
import { Link } from "react-router-dom";
import Container from '../common/Container';
import Flex from '../common/Flex';
import { TiSocialFacebook } from "react-icons/ti";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";


const Footer = () => {
  return (
    <div className=''>
     <div className="bg-[#F5F5F3] pt-10">
     <Container>
      <div className={`flex justify-between `}>
         <ul className='w-[10%]'>
        <li className='text-[#262626] text-[16px] font-bold'>
          MENU
        </li>
        <li>
          <Link to={'/'}>Home</Link>
        </li>
        <li>
          <Link to={'/shop'}>Shop</Link>
        </li>
        <li>
          <Link to={'/about'}>About</Link>
        </li>
        <li>
          <Link to={'/contact'}>Contact</Link>
        </li>
        <li>
          <Link to={'/journal'}>Journal</Link>
        </li>
      </ul>
      <ul className='w-[10%]'>
        <li className='text-[#262626] text-[16px] font-bold'>
           SHOP
        </li>
        <li>
          <Link to={'/'}>Category 1</Link>
        </li>
        <li>
          <Link to={'/shop'}>Category 2</Link>
        </li>
        <li>
          <Link to={'/about'}>Category 3</Link>
        </li>
        <li>
          <Link to={'/contact'}>Category 4</Link>
        </li>
        <li>
          <Link to={'/journal'}>Category 5</Link>
        </li>
      </ul>
      <ul className='w-[10%]'>
        <li className='text-[#262626] text-[16px] font-bold'>
           HELP
        </li>
        <li>
          <Link to={'/'}>Privacy Policy</Link>
        </li>
        <li>
          <Link to={'/shop'}>Terms & Conditions</Link>
        </li>
        <li>
          <Link to={'/about'}>Special E-shop</Link>
        </li>
        <li>
          <Link to={'/contact'}>Shipping</Link>
        </li>
        <li>
          <Link to={'/journal'}>Secure Payments</Link>
        </li>
      </ul>
      <ul className='w-[20%]'>
      <li className='text-[#262626] text-[16px] font-bold'>(052) 611-5711</li>
      <li className='text-[#262626] text-[16px] font-bold'>company@domain.com</li>
      <li className='text-[#6D6D6D]'>575 Crescent Ave. Quakertown, PA 18951</li>
      </ul>
      <ul className='w-[20%]'>
        <li className='text-[#262626] text-4xl font-bold'>OREBI</li>
      </ul>
      </div>
      <div className="flex justify-between py-10">
        <div className="flex items-center gap-x-2"><TiSocialFacebook  className='text-[20px]'/><FaLinkedinIn />
        <FaInstagram /></div>
        <div className="text-[#6D6D6D] text-[14px] font-normal">2020 Orebi Minimal eCommerce Figma Template by Adveits</div>
      </div>
     </Container>
     </div>

    </div>
  )
}

export default Footer