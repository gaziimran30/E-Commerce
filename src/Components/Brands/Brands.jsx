import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import Brand1 from '../../assets/Brand1.png'
import Brand2 from '../../assets/Brand2.png'
import Brand3 from '../../assets/Brand3.png'
import Group1 from '../../assets/Group1.png'
import Group2 from '../../assets/Group2.png'
import Group3 from '../../assets/Group3.png'
import Apple from '../../assets/Apple.png'
import Realme from '../../assets/Realme.png'
import Xiaomi from '../../assets/Xiaomi.png'
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/autoplay"

const Brands = () => {
    return (
        <>
            <div className='px-6 xs:px-18 py-8'>
                <div className='flex items-center justify-between border-b-2 border-b-[#F5F5F5]'>
                    <h6 className='text-lg xs:text-2xl text-[#666666] font-bold border-b-2 border-b-[#008ECC] pb-4'>Top <span className='text-[#008ECC]'>Electronics Brands</span></h6>
                    <div className='flex items-center gap-1'>
                        <a className='text-[#222222]' href=''>View All</a>
                        <IoIosArrowForward size={18} color='#008ECC' />
                    </div>
                </div>
                <div className='pt-16'>
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        slidesPerView={1}
                        pagination={{ clickable: true }}
                        loop={true}
                    // autoplay={{ delay: 2000 }}
                    >
                        <SwiperSlide className='pb-10'>
                            <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 items-center gap-5'>
                                <div className='bg-[#313131] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#494949] text-center text-white uppercase rounded-xl py-1'>Iphone</p>
                                        <img src={Brand1} />
                                        <p className='text-xl text-white'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group1} />
                                        <img className='relative z-10' src={Apple} />
                                    </div>
                                </div>
                                <div className='bg-[#FFF3CC] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-5 pl-6'>
                                        <p className='bg-[#F6DE8D] text-center text-[#3C392F] uppercase rounded-xl py-1'>Realme</p>
                                        <img src={Brand2} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group2} />
                                        <img className='relative z-10' src={Realme} />
                                    </div>
                                </div>
                                <div className='bg-[#FFECDF] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#FFD1B0] text-center text-[#3C392F] uppercase rounded-xl py-1'>Xiaomi</p>
                                        <img src={Brand3} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group3} />
                                        <img className='relative z-10' src={Xiaomi} />
                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>
                        <SwiperSlide className='pb-10'>
                            <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 items-center gap-5'>
                                <div className='bg-[#313131] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#494949] text-center text-white uppercase rounded-xl py-1'>Iphone</p>
                                        <img src={Brand1} />
                                        <p className='text-xl text-white'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group1} />
                                        <img className='relative z-10' src={Apple} />
                                    </div>
                                </div>
                                <div className='bg-[#FFF3CC] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-5 pl-6'>
                                        <p className='bg-[#F6DE8D] text-center text-[#3C392F] uppercase rounded-xl py-1'>Realme</p>
                                        <img src={Brand2} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group2} />
                                        <img className='relative z-10' src={Realme} />
                                    </div>
                                </div>
                                <div className='bg-[#FFECDF] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#FFD1B0] text-center text-[#3C392F] uppercase rounded-xl py-1'>Xiaomi</p>
                                        <img src={Brand3} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group3} />
                                        <img className='relative z-10' src={Xiaomi} />
                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>
                        <SwiperSlide className='pb-10'>
                            <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 items-center gap-5'>
                                <div className='bg-[#313131] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#494949] text-center text-white uppercase rounded-xl py-1'>Iphone</p>
                                        <img src={Brand1} />
                                        <p className='text-xl text-white'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group1} />
                                        <img className='relative z-10' src={Apple} />
                                    </div>
                                </div>
                                <div className='bg-[#FFF3CC] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-5 pl-6'>
                                        <p className='bg-[#F6DE8D] text-center text-[#3C392F] uppercase rounded-xl py-1'>Realme</p>
                                        <img src={Brand2} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group2} />
                                        <img className='relative z-10' src={Realme} />
                                    </div>
                                </div>
                                <div className='bg-[#FFECDF] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#FFD1B0] text-center text-[#3C392F] uppercase rounded-xl py-1'>Xiaomi</p>
                                        <img src={Brand3} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group3} />
                                        <img className='relative z-10' src={Xiaomi} />
                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>
                        <SwiperSlide className='pb-10'>
                            <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 items-center gap-5'>
                                <div className='bg-[#313131] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#494949] text-center text-white uppercase rounded-xl py-1'>Iphone</p>
                                        <img src={Brand1} />
                                        <p className='text-xl text-white'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group1} />
                                        <img className='relative z-10' src={Apple} />
                                    </div>
                                </div>
                                <div className='bg-[#FFF3CC] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-5 pl-6'>
                                        <p className='bg-[#F6DE8D] text-center text-[#3C392F] uppercase rounded-xl py-1'>Realme</p>
                                        <img src={Brand2} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group2} />
                                        <img className='relative z-10' src={Realme} />
                                    </div>
                                </div>
                                <div className='bg-[#FFECDF] flex justify-between items-center rounded-xl'>
                                    <div className='space-y-3 pl-6'>
                                        <p className='bg-[#FFD1B0] text-center text-[#3C392F] uppercase rounded-xl py-1'>Xiaomi</p>
                                        <img src={Brand3} />
                                        <p className='text-xl text-[#222222]'>UP to 80% OFF</p>
                                    </div>
                                    <div className='relative'>
                                        <img className='absolute top-0 right-0 rounded-tr-xl' src={Group3} />
                                        <img className='relative z-10' src={Xiaomi} />
                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </>
    )
}

export default Brands;