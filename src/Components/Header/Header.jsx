import React from 'react'
import { GrLocation } from "react-icons/gr";
import { RiTruckLine } from "react-icons/ri";
import { BiSolidOffer, BiMenuAltLeft } from "react-icons/bi";
import { CiSearch } from "react-icons/ci";
import { TfiMenuAlt } from "react-icons/tfi";
import { FiUser } from "react-icons/fi";
import { FiShoppingCart } from "react-icons/fi";
import Logo from "../../assets/Megamart.png"
import Navbar from './Navbar';
import Hero from './Hero';

const Header = () => {
    return (
        <>
            <header className='w-full h-auto md:h-screen'>
                <div className='px-6 xs:px-18 py-2 bg-[#F5F5F5] flex flex-col md:flex-row items-center justify-between'>
                    <div>
                        <p className='text-[#666666] text-lg'>Welcome to worldwide Megamart!</p>
                    </div>
                    <div className='flex items-center gap-3 sm:gap-6'>
                        <div className='flex items-center gap-2 sm:gap-4 border-r border-[#666666] pr-2.5 sm:pr-5'>
                            <GrLocation size={20} color='#008ECC' />
                            <p className='text-[#666666] text-xs xs:text-base'>Deliver to <span className='font-bold'>423651</span></p>
                        </div>
                        <div className='flex items-center gap-2 sm:gap-4 border-r border-[#666666] pr-2.5 sm:pr-5'>
                            <RiTruckLine size={20} color='#008ECC' />
                            <p className='text-[#666666] text-xs xs:text-base'>Track Your Order</p>
                        </div>
                        <div className='flex items-center gap-2 sm:gap-4'>
                            <BiSolidOffer size={20} color='#008ECC' />
                            <p className='text-[#666666] text-xs xs:text-base'>All Offers</p>
                        </div>
                    </div>
                </div>
                <div className='px-6 xs:px-18 pt-3 pb-2 flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <BiMenuAltLeft className='hidden sm:inline-block' size={30} color='#008ECC' style={{ backgroundColor: "#F3F9FB", padding: "4px", borderRadius: "6px", cursor: "pointer" }} />
                        <img src={Logo} className='cursor-pointer w-auto' />
                    </div>
                    <div className='flex flex-col md:flex-row items-end xs:items-center gap-2 md:gap-12'>
                        <div className='flex items-center bg-[#F3F9FB] px-2 xs:px-4 py-1.5 w-auto md:w-sm gap-1.5 xs:gap-3 rounded-sm'>
                            <CiSearch size={24} color='#008ECC' />
                            <input className='w-full placeholder:text-sm text-[#666666] outline-none hidden xs:inline-block' type='text' placeholder='Search essentials, groceries and more..' />
                            <TfiMenuAlt size={22} color='#008ECC' />
                        </div>
                        <div className='flex items-center gap-2 xs:gap-5'>
                            <div className='flex items-center gap-2 border-r border-[#666666] pr-1.5 xs:pr-3'>
                                <FiUser size={22} color='#008ECC' />
                                <div className='hidden xs:inline-block'>
                                    <a href='' className='text-[#666666] font-bold'>Sign Up</a>
                                    <span>/</span>
                                    <a href='' className='text-[#666666] font-bold'>Sing In</a>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FiShoppingCart size={22} color='#008ECC' />
                                <a href='' className='text-[#666666] font-bold'>Cart</a>
                            </div>
                        </div>
                    </div>
                </div>
                <Navbar />
                <Hero />
            </header>
        </>
    )
}

export default Header;