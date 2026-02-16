import React, { useState } from 'react'
import { IoIosArrowDown } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

const navList = [
    { id: 0, label: "Groceries", link: "#" },
    { id: 1, label: "Premium Fruits", link: "#" },
    { id: 2, label: "Home & Kitchen", link: "#" },
    { id: 3, label: "Fashion", link: "#" },
    { id: 4, label: "Electronics", link: "#" },
    { id: 5, label: "Beauty", link: "#" },
    { id: 6, label: "Home Improvement", link: "#" },
    { id: 7, label: "Sports, Toys & Luggage", link: "#" },
]
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className='px-6 xs:px-18 py-2 border-y border-y-[#F5F5F5] overflow-hidden'>
            <ul className='md:flex items-center justify-between hidden'>
                {navList.map((value) => {
                    return <li className='' key={value.id}>
                        <a className='flex items-center gap-1 bg-[#F3F9FB] px-3 py-1 rounded-2xl font-semibold hover:bg-[#008ECC] duration-300 hover:text-white' href={value.link}>{value.label}<IoIosArrowDown size={19} /></a>
                    </li>
                })}
            </ul>

            <div className='flex justify-end'>
                <IoMdMenu onClick={() => setIsOpen(true)} className='block md:hidden cursor-pointer' size={22} color='#008ECC' />
            </div>

            {/* Mobile Menu */}

            <div className={`md:hidden ${isOpen ? "inline-block w-full left-0" : "w-0 h-0 -left-100"} absolute top-49 md:top-37 max-w-[320px] max-h-[70vh] h-full bg-[#F5F5F5] p-6 duration-300 z-20`}>
                <div className='flex justify-end'>
                    <IoMdClose className='cursor-pointer' onClick={() => setIsOpen(false)} size={22} color='#008ECC' />
                </div>
                <div className='flex items-start justify-center h-full pt-2 md:pt-10'>
                    <ul className='flex flex-col gap-3'>
                        {navList.map((value) => {
                            return <li key={value.id}>
                                <a className='flex items-center gap-1 bg-[#F3F9FB] px-3 py-1 rounded-2xl font-semibold hover:bg-[#008ECC] duration-300 hover:text-white' href={value.link}>{value.label}</a>
                            </li>
                        })}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;