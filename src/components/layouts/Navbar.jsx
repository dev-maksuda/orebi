import React,{useState} from 'react'
import Container from '../common/Container'
import Image from '../ui/image'
import logo from '../../assets/image/logo.png'
import { Link, useLocation } from 'react-router-dom'
import { menuData } from '../../dummyData/MenuData'
import { HiBars3CenterLeft } from "react-icons/hi2";
import { FaUser, FaCaretDown, FaShoppingCart } from "react-icons/fa";
import Input from '../ui/Input'
import { IoIosSearch } from "react-icons/io";

const Navbar = () => {
  const [searchValue, setSearchValue] = useState("")
    const pathname = useLocation()

    return (
        <header>
            <Container className='py-6'>
                <div className="flex justify-between items-center">
                    <Link to="/">
                        <Image src={logo} />
                    </Link>
                    <ul className='flex gap-20'>
                        {menuData.map((item, index) => (
                            <li key={index}>
                                <Link to={item.url} className={`font-medium uppercase ${item.url === pathname.pathname ? 'text-blue-600' : 'text-black'}`}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>
                  <div className='bg-footerbg py-6.25'>
        <Container>
          <div className='grid grid-cols-[auto_600px_auto] justify-between items-center'>
            <div className='flex gap-2 items-center'>
              <HiBars3CenterLeft />
              <span>Shop by Category</span>
            </div>
                        <div className='max-w-150 bg-white h-12.5 relative'>
              <Input className="pl-5.25 py-4 w-full pr-20 outline-none" type="search" placeholder="Search Product" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
              <IoIosSearch className='absolute right-5 top-1/2 -translate-y-1/2 text-2xl' />
            </div>

            <div className='flex gap-10 items-center'>
              <div className='flex items-center gap-2'>
                <FaUser />
                <FaCaretDown />
              </div>
              <FaShoppingCart />
            </div>
          </div>
        </Container>
      </div>

    </header>

    )
}

export default Navbar
