import React from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import background from '../../assets/background.png'
import image from '../../assets/image1.png'
import image1 from '../../assets/android-mobile.png'
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay'

const Hero = () => {
    return (
        <>
            <div className='px-8 xs:px-18 py-4 relative'>
                <div className='absolute top-1/2 -translate-y-1/2 left-2 xs:left-10 z-10 bg-[#F3F9FB] p-3 xs:p-4 rounded-full shadow-xl'>
                    <IoIosArrowBack className='cursor-pointer hover:scale-130 duration-400 prev' size={26} color='#038DD4' />
                </div>
                <Swiper
                    modules={[Pagination, Navigation, Autoplay]}
                    slidesPerView={1}
                    loop={true}
                    navigation={{ prevEl: ".prev", nextEl: ".next" }}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 2000 }}
                    style={{ "--swiper-pagination-color": "#ffffff" }}
                >
                    <SwiperSlide>
                        <div className='bg-[#212844] grid grid-cols-1 md:grid-cols-2  rounded-xl h-auto md:h-[67vh]'>
                            <div className='pl-10 xs:pl-15 flex flex-col items-start gap-3 py-10 md:pt-20'>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>Best Deal Online on smart watches</h5>
                                <h1 className='text-white text-4xl md:text-6xl font-semibold uppercase'>Smart Wearable.</h1>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>UP to 80% OFF</h5>
                            </div>
                            <div className='h-full flex justify-center items-center relative'>
                                <img className='absolute top-0 right-0 h-full' src={background} />
                                <img className='w-sm relative z-1' src={image} />
                            </div>
                            {/* <div className='h-full'>
                                <img className='h-full relative' src={background} />
                                <img className='absolute top-1/2 -translate-y-1/2 right-40 w-sm' src={image} />
                            </div> */}
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='bg-[#212844] grid grid-cols-1 md:grid-cols-2  rounded-xl h-auto md:h-[67vh]'>
                            <div className='pl-10 xs:pl-15 flex flex-col items-start gap-3 py-10 md:pt-20'>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>Best Deal Online on smart phone</h5>
                                <h1 className='text-white text-4xl md:text-6xl font-semibold uppercase italic'>Samsung Galaxy S22</h1>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>UP to 40% OFF</h5>
                            </div>
                            <div className='h-full flex justify-center items-center relative'>
                                <img className='absolute top-0 right-0 h-full' src={background} />
                                <img className='w-sm relative z-1' src={image1} />
                            </div>
                            {/* <div className='h-full'>
                                <img className='h-full relative' src={background} />
                                <img className='absolute top-1/2 -translate-y-1/2 right-40 w-sm' src={image1} />
                            </div> */}
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='bg-[#212844] grid grid-cols-1 md:grid-cols-2  rounded-xl h-auto md:h-[67vh]'>
                            <div className='pl-10 xs:pl-15 flex flex-col items-start gap-3 py-10 md:pt-20'>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>Best Deal Online on smart watches</h5>
                                <h1 className='text-white text-4xl md:text-6xl font-semibold uppercase'>Smart Wearable.</h1>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>UP to 80% OFF</h5>
                            </div>
                            <div className='h-full flex justify-center items-center relative'>
                                <img className='absolute top-0 right-0 h-full' src={background} />
                                <img className='w-sm relative z-1' src={image} />
                            </div>
                            {/* <div className='h-full'>
                                <img className='h-full relative' src={background} />
                                <img className='absolute top-1/2 -translate-y-1/2 right-40 w-sm' src={image} />
                            </div> */}
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='bg-[#212844] grid grid-cols-1 md:grid-cols-2  rounded-xl h-auto md:h-[67vh]'>
                            <div className='pl-10 xs:pl-15 flex flex-col items-start gap-3 py-10 md:pt-20'>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>Best Deal Online on smart phone</h5>
                                <h1 className='text-white text-4xl md:text-6xl font-semibold uppercase italic'>Samsung Galaxy S22</h1>
                                <h5 className='text-white text-xl md:text-2xl font-semibold'>UP to 40% OFF</h5>
                            </div>
                            <div className='h-full flex justify-center items-center relative'>
                                <img className='absolute top-0 right-0 h-full' src={background} />
                                <img className='w-sm relative z-1' src={image1} />
                            </div>
                            {/* <div className='h-full'>
                                <img className='h-full relative' src={background} />
                                <img className='absolute top-1/2 -translate-y-1/2 right-40 w-sm' src={image1} />
                            </div> */}
                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className='absolute top-1/2 -translate-y-1/2 right-2 xs:right-10 z-10 bg-[#F3F9FB] p-3 xs:p-4 rounded-full shadow-xl'>
                    <IoIosArrowForward className='cursor-pointer hover:scale-130 duration-400 next' size={26} color='#038DD4' />
                </div>
            </div>
        </>
    )
}

export default Hero;