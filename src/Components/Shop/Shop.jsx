import React from 'react'
import Top from '../../assets/Top-image.png'
import Top1 from '../../assets/Top-image1.png'
import Top2 from '../../assets/Top-image2.png'
import Top3 from '../../assets/Top-image3.png'
import Top4 from '../../assets/Top-image4.png'
import Top5 from '../../assets/Top-image5.png'
import Top6 from '../../assets/Top-image6.png'
import { IoIosArrowForward } from "react-icons/io";

const Shop = () => {
    return (
        <>
            <div className='px-6 xs:px-18 py-8'>
                <div className='flex items-center justify-between border-b-2 border-b-[#F5F5F5]'>
                    <h6 className='text-lg xs:text-2xl text-[#666666] font-bold border-b-2 border-b-[#008ECC] pb-4'>Shop From <span className='text-[#008ECC]'>Top Categories</span></h6>
                    <div className='flex items-center gap-1'>
                        <a className='text-[#222222]' href=''>View All</a>
                        <IoIosArrowForward size={18} color='#008ECC' />
                    </div>
                </div>
                <div className='py-16 grid grid-cols-2 xs:grid-cols-3 md:grid-cols-7 items-center gap-5'>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6  flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Mobile</p>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6 flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top1} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Cosmetics</p>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6 flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top2} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Electronics</p>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6 flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top3} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Furniture</p>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6 flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top4} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Watches</p>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6 flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top5} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Decor</p>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] p-6 flex items-center justify-center rounded-full'>
                            <img className="h-26" src={Top6} />
                        </div>
                        <p className="text-center pt-4 font-semibold">Accessories</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Shop;