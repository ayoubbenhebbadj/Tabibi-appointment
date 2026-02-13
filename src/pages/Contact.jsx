import React, { useContext } from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { AppContext } from '../context/AppContext'

const Contact = () => {
    const { adrEmail } = useContext(AppContext)
    return (
        <div>
            <div className='text-center text-2xl pt-10 text-gray-500'>
                <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
            </div>
            <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
                <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
                <div className='flex flex-col justify-center gap-6 items-start'>
                    <p className='font-semibold text-lg text-gray-600 '>Our Office</p>
                    <p className='text-gray-500'>Colonel Amirouche,Algiers Center 16000,Algeria</p>
                    <p className='text-gray-500'>Tel : +213 555 555 555</p>
                    <p className='text-gray-500'>{adrEmail}</p>
                    <p className='text-gray-500'>Sunday - Saturday: 9:00 AM - 5:00 PM</p>
                    <button className=' border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 cursor-pointer'>Explore Jobs</button>
                </div>
            </div>
        </div>
    )
}

export default Contact