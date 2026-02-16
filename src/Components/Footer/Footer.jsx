import React from 'react'
import Group4 from '../../assets/Group4.png'
import Megamart1 from '../../assets/Megamart1.png'
import image_10 from '../../assets/image_10.png'
import image_11 from '../../assets/image_11.png'
import { FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

const Footer = () => {
    return (
        <>
            <footer className='px-10 xs:px-18 py-8 bg-[#008ECC] relative'>
                <div className='flex flex-col md:flex-row items-start gap-10 md:gap-30 py-10 relative z-1'>
                    <div className='space-y-2 md:space-y-5'>
                        <img src={Megamart1} />
                        <div>
                            <h6 className='text-xl text-white font-bold'>Contact Us</h6>
                            <div className='flex items-center gap-2'>
                                <FaWhatsapp className='' size={24} color='white' />
                                <div className='pt-2 md:pt-5'>
                                    <p className='text-lg text-white'>Whats App</p>
                                    <p className='text-lg text-white'>+8801907334509</p>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FiPhoneCall className='' size={24} color='white' />
                                <div className='pt-2 md:pt-5'>
                                    <p className='text-lg text-white'>Call Us</p>
                                    <p className='text-lg text-white'>+8801907334509</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h6 className='text-xl text-white font-bold'>Download App</h6>
                            <div className='flex items-center gap-2 pt-4'>
                                <img className='w-30' src={image_11} />
                                <img className='w-30' src={image_10} />
                            </div>
                        </div>
                    </div>
                    <div>
                        <h5 className='text-xl text-white font-bold border-b-2 border-b-white pb-2'>Most Popular Categories</h5>
                        <div className='pt-5'>
                            <ul className='text-white list-disc space-y-1 md:space-y-3'>
                                <li>Staples</li>
                                <li>Beverages</li>
                                <li>Personal Care</li>
                                <li>Home Care</li>
                                <li>Baby Care</li>
                                <li>Vegetables & Fruits</li>
                                <li>Snacks & Foods</li>
                                <li>Dairy & Bakery</li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <h5 className='text-xl text-white font-bold border-b-2 border-b-white pb-2' >Customer Services</h5>
                        <div className='pt-5'>
                            <ul className='text-white list-disc space-y-1 md:space-y-3'>
                                <li>About Us</li>
                                <li>Terms & Conditions</li>
                                <li>FAQ</li>
                                <li>Privacy Policy</li>
                                <li>E-waste Policy</li>
                                <li>Cancellation & Return Policy</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div>
                    <img className='absolute top-0 right-0' src={Group4} />
                </div>
            </footer>
        </>
    )
}

export default Footer;