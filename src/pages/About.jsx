import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const About = () => {
    return (
        <div>
            <div className='text-center text-2xl pt-10 text-gray-500'>
                <p>About <span className='text-gray-700 font-medium'>US</span></p >
            </div>
            <div className='my-10 flex flex-col md:flex-row gap-12'>
                <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, corporis eligendi sed perferendis a quibusdam iste maiores quod molestiae vitae saepe doloribus ullam. Laboriosam, quisquam. Saepe quas ad iste possimus.</p>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Pariatur perferendis in laudantium modi dolor eligendi dolorem aperiam ipsum nemo quo dignissimos, ipsam temporibus accusantium quasi vel enim eaque consectetur possimus.</p>
                    <b className='text-gray-800'>Our vision</b>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis ipsum commodi error sunt aliquid quasi deleniti? Perspiciatis ipsa maiores, nihil inventore totam magni temporibus. Vitae accusamus quaerat temporibus ex pariatur.</p>
                </div>
            </div>
            <div className='text-xl my-4'>
                <p>WHY<span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
            </div>

            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>Efficient & Easy Booking</b>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error consequatur perferendis temporibus officiis? Corporis aliquam ullam dolorum.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer border-t-0 md:border-t md:border-l-0'>
                    <b>Convenience</b>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error consequatur perferendis temporibus officiis? Corporis aliquam ullam dolorum.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer border-t-0 md:border-t md:border-l-0'>
                    <b>Personalization</b>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error consequatur perferendis temporibus officiis? Corporis aliquam ullam dolorum.</p>
                </div>
            </div>


        </div>
    )
}

export default About