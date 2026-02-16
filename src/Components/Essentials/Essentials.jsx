import React from 'react'
import daily_image from '../../assets/daily-image.png'
import daily_image1 from '../../assets/daily-image1.png'
import daily_image2 from '../../assets/daily-image2.png'
import daily_image3 from '../../assets/daily-image3.png'
import daily_image4 from '../../assets/daily-image4.png'
import daily_image5 from '../../assets/daily-image5.png'
import { IoIosArrowForward } from "react-icons/io";

const Essentials = () => {
    return (
        <>
            <div className='px-6 xs:px-18 py-8'>
                <div className='flex items-center justify-between border-b-2 border-b-[#F5F5F5]'>
                    <h6 className='text-lg xs:text-2xl text-[#666666] font-bold border-b-2 border-b-[#008ECC] pb-4'>Daily <span className='text-[#008ECC]'>Essentials</span></h6>
                    <div className='flex items-center gap-0 xs:gap-1'>
                        <a className='text-[#222222]' href=''>View All</a>
                        <IoIosArrowForward size={18} color='#008ECC' />
                    </div>
                </div>
                <div className='py-16 grid grid-cols-2 xs:grid-cols-3 md:grid-cols-6 items-center gap-5'>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] border border-[#F5F5F5] hover:border-[#008ECC] duration-300 py-5 rounded-xl'>
                            <img className='w-full h-40 object-contain' src={daily_image} />
                        </div>
                        <div className='pt-5 flex flex-col items-center justify-center'>
                            <p className='text-[#666666] font-semibold'>Daily Essentials</p>
                            <h5 className='text-xl text-[#222222] font-bold'>UP of 50% OFF</h5>
                        </div>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] border border-[#F5F5F5] hover:border-[#008ECC] duration-300 py-5 rounded-xl'>
                            <img className='w-full h-40 object-contain' src={daily_image1} />
                        </div>
                        <div className='pt-5 flex flex-col items-center justify-center'>
                            <p className='text-[#666666] font-semibold'>Vegitables</p>
                            <h5 className='text-xl text-[#222222] font-bold'>UP of 50% OFF</h5>
                        </div>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] border border-[#F5F5F5] hover:border-[#008ECC] duration-300 py-5 rounded-xl'>
                            <img className='w-full h-40 object-contain' src={daily_image2} />
                        </div>
                        <div className='pt-5 flex flex-col items-center justify-center'>
                            <p className='text-[#666666] font-semibold'>Fruits</p>
                            <h5 className='text-xl text-[#222222] font-bold'>UP of 50% OFF</h5>
                        </div>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] border border-[#F5F5F5] hover:border-[#008ECC] duration-300 py-5 rounded-xl'>
                            <img className='w-full h-40 object-contain' src={daily_image3} />
                        </div>
                        <div className='pt-5 flex flex-col items-center justify-center'>
                            <p className='text-[#666666] font-semibold'>Strowberry</p>
                            <h5 className='text-xl text-[#222222] font-bold'>UP of 50% OFF</h5>
                        </div>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] border border-[#F5F5F5] hover:border-[#008ECC] duration-300 py-5 rounded-xl'>
                            <img className='w-full h-40 object-contain' src={daily_image4} />
                        </div>
                        <div className='pt-5 flex flex-col items-center justify-center'>
                            <p className='text-[#666666] font-semibold'>Mango</p>
                            <h5 className='text-xl text-[#222222] font-bold'>UP of 50% OFF</h5>
                        </div>
                    </div>
                    <div className='w-full h-full'>
                        <div className='bg-[#F5F5F5] border border-[#F5F5F5] hover:border-[#008ECC] duration-300 py-5 rounded-xl'>
                            <img className='w-full h-40 object-contain' src={daily_image5} />
                        </div>
                        <div className='pt-5 flex flex-col items-center justify-center'>
                            <p className='text-[#666666] font-semibold'>Cherry</p>
                            <h5 className='text-xl text-[#222222] font-bold'>UP of 50% OFF</h5>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Essentials;