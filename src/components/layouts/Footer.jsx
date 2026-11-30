import React from 'react'
import Container from '../common/Container'
import Paragraph from '../ui/Paragraph'
import { Link } from 'react-router-dom'
import { menuData, categoryData, footerNavData } from '../../dummyData/MenuData'
import logo from '../../assets/image/logo.png'
import Image from '../ui/image'
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='bg-[#F5F5F3] pt-13.75 pb-13'>
      <Container>
        <div className='grid grid-cols-[1fr_1fr_1fr_1.5fr_1fr] gap-6'>
          <div>
            <h3 className='font-bold text-black1 uppercase mb-4.25'>MENU</h3>
            <ul className='grid grid-cols-1 gap-1.5'>
              {menuData.map((item,index)=>(
                <li key={index}>
                  <Link to={item.url} className='font-normal text-sm text-gray3 capitalize'>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='font-bold text-black1 uppercase mb-4.25'>SHOP</h3>
            <ul className='grid grid-cols-1 gap-1.5'>
              {categoryData.map((item,index)=>(
                <li key={index}>
                  <Link to={item.url} className='font-normal text-sm text-gray3 capitalize'>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='font-bold text-black1 uppercase mb-4.25'>HELP</h3>
            <ul className='grid grid-cols-1 gap-1.5'>
              {footerNavData.map((item,index)=>(
                <li key={index}>
                  <Link to={item.url} className='font-normal text-sm text-gray3 capitalize'>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='font-bold text-black1 mb-4.25 leading-6'>
              (052) 611-5711 <br />
              company@domain.com
            </h3>
            <address className='font-normal not-italic text-sm text-gray3'>
              575 Crescent Ave. Quakertown, PA 18951
            </address>
          </div>

          <div>
            <Image src={logo} alt='img' className='w-[90px]' />
          </div>
        </div>

        <div className='pt-16 flex justify-between items-center'>
          <ul className='flex gap-6.5 items-center'>
            <li>
              <Link to="#"><FaFacebookF /></Link>
            </li>
            <li>
              <Link to="#"><FaLinkedinIn /></Link>
            </li>
            <li>
              <Link to="#"><FaInstagram /></Link>
            </li>
          </ul>
          <Paragraph text="2020 Orebi Minimal eCommerce Figma Template by Adveits" className="font-normal not-italic text-sm text-gray3" />
        </div>
      </Container>
    </footer>
  )
}

export default Footer
