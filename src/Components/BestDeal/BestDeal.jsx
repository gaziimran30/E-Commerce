import React from 'react'
import image from '../../assets/Deal-image.png'
import image1 from '../../assets/Deal-image1.png'
import image2 from '../../assets/Deal-image2.png'
import image3 from '../../assets/Deal-image3.png'
import image4 from '../../assets/Deal-image4.png'
import { IoIosArrowForward } from "react-icons/io";

const BestDeal = () => {
    return (
        <>
            <div className='px-6 xs:px-18 py-8'>
                <div className='flex items-center justify-between border-b-2 border-b-[#F5F5F5]'>
                    <h6 className='text-lg xs:text-2xl text-[#666666] font-bold border-b-2 border-b-[#008ECC] pb-4'>Grab the best deal on <span className='text-[#008ECC]'>Smartphones</span></h6>
                    <div className='flex items-center xs:justify-end gap-0 xs:gap-1 w-24 xs:w-auto'>
                        <a className='text-[#222222]' href=''>View All</a>
                        <IoIosArrowForward size={18} color='#008ECC' />
                    </div>
                </div>
                <div className='pt-16 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-5 items-center gap-5'>
                    <div className='rounded-xl border-2 border-[#F5F5F5] hover:border-[#008ECC] hover:shadow-lg duration-300 relative'>
                        <div className='bg-[#F5F5F5] flex justify-center rounded-t-xl'>
                            <img className='py-5 h-80 xs:h-60' src={image} />
                        </div>
                        <div className='p-4'>
                            <div className='space-y-2 border-b-2 border-b-[#F5F5F5] pb-2'>
                                <h6 className='text-[#222222] text-base font-semibold'>Galaxy S22 Ultra</h6>
                                <p className='text-[#222222] text-lg font-bold'>₹32999 <del className='pl-2 font-normal'> ₹74999</del></p>
                            </div>
                            <p className='pt-3 text-lg font-semibold text-[#249B3E]'>Save - ₹32999</p>
                        </div>
                        <div className='bg-[#008ECC] absolute top-0 right-0 w-12 h-16 flex items-center justify-center rounded-tr-xl rounded-bl-xl'>
                            <p className='text-lg font-semibold text-white'>56% <br />OFF</p>
                        </div>
                    </div>
                    <div className='rounded-xl border-2 border-[#F5F5F5] hover:border-[#008ECC] hover:shadow-lg duration-300 relative'>
                        <div className='bg-[#F5F5F5] flex justify-center rounded-t-xl'>
                            <img className='py-5 h-80 xs:h-60' src={image1} />
                        </div>
                        <div className='p-4'>
                            <div className='space-y-2 border-b-2 border-b-[#F5F5F5] pb-2'>
                                <h6 className='text-[#222222] text-base font-semibold'>Galaxy M13 (4GB | 64GB)</h6>
                                <p className='text-[#222222] text-lg font-bold'>₹10499 <del className='pl-2 font-normal'> ₹14999</del></p>
                            </div>
                            <p className='pt-3 text-lg font-semibold text-[#249B3E]'>Save - ₹4500</p>
                        </div>
                        <div className='bg-[#008ECC] absolute top-0 right-0 w-12 h-16 flex items-center justify-center rounded-tr-xl rounded-bl-xl'>
                            <p className='text-lg font-semibold text-white'>56% <br />OFF</p>
                        </div>
                    </div>
                    <div className='rounded-xl border-2 border-[#F5F5F5] hover:border-[#008ECC] hover:shadow-lg duration-300 relative'>
                        <div className='bg-[#F5F5F5] flex justify-center rounded-t-xl'>
                            <img className='py-5 h-80 xs:h-60' src={image2} />
                        </div>
                        <div className='p-4'>
                            <div className='space-y-2 border-b-2 border-b-[#F5F5F5] pb-2'>
                                <h6 className='text-[#222222] text-base font-semibold'>Galaxy M33 (4GB | 64GB)</h6>
                                <p className='text-[#222222] text-lg font-bold'>₹16999 <del className='pl-2 font-normal'> ₹24999</del></p>
                            </div>
                            <p className='pt-3 text-lg font-semibold text-[#249B3E]'>Save - ₹8000</p>
                        </div>
                        <div className='bg-[#008ECC] absolute top-0 right-0 w-12 h-16 flex items-center justify-center rounded-tr-xl rounded-bl-xl'>
                            <p className='text-lg font-semibold text-white'>56% <br />OFF</p>
                        </div>
                    </div>
                    <div className='rounded-xl border-2 border-[#F5F5F5] hover:border-[#008ECC] hover:shadow-lg duration-300 relative'>
                        <div className='bg-[#F5F5F5] flex justify-center rounded-t-xl'>
                            <img className='py-5 h-80 xs:h-60' src={image3} />
                        </div>
                        <div className='p-4'>
                            <div className='space-y-2 border-b-2 border-b-[#F5F5F5] pb-2'>
                                <h6 className='text-[#222222] text-base font-semibold'>Galaxy M53 (4GB | 64bg)</h6>
                                <p className='text-[#222222] text-lg font-bold'>₹31999 <del className='pl-2 font-normal'> ₹40999</del></p>
                            </div>
                            <p className='pt-3 text-lg font-semibold text-[#249B3E]'>Save - ₹9000</p>
                        </div>
                        <div className='bg-[#008ECC] absolute top-0 right-0 w-12 h-16 flex items-center justify-center rounded-tr-xl rounded-bl-xl'>
                            <p className='text-lg font-semibold text-white'>56% <br />OFF</p>
                        </div>
                    </div>
                    <div className='rounded-xl border-2 border-[#F5F5F5] hover:border-[#008ECC] hover:shadow-lg duration-300 relative'>
                        <div className='bg-[#F5F5F5] flex justify-center rounded-t-xl'>
                            <img className='py-5 h-80 xs:h-60' src={image4} />
                        </div>
                        <div className='p-4'>
                            <div className='space-y-2 border-b-2 border-b-[#F5F5F5] pb-2'>
                                <h6 className='text-[#222222] text-base font-semibold'>Galaxy S22 +</h6>
                                <p className='text-[#222222] text-lg font-bold'>₹67999 <del className='pl-2 font-normal'> ₹85999</del></p>
                            </div>
                            <p className='pt-3 text-lg font-semibold text-[#249B3E]'>Save - ₹18000</p>
                        </div>
                        <div className='bg-[#008ECC] absolute top-0 right-0 w-12 h-16 flex items-center justify-center rounded-tr-xl rounded-bl-xl'>
                            <p className='text-lg font-semibold text-white'>56% <br />OFF</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BestDeal;