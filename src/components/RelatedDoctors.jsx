import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({ speciality, docId }) => {
    const { doctors } = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        if (doctors.length > 0 && speciality && docId) {
            const doctorsDate = doctors.filter((doc) => doc.speciality === speciality && doc._id != docId)
            setRelDoc(doctorsDate)
        }

    }, [docId, doctors, speciality])
    return (
        <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
            <h1 className='text-3xl font-medium'>You May Like These Doctors</h1>
            <p className='sm:w-1/3 text-center text-sm'>Doctors with the same speciality as your selected doctor</p>
            <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
                {relDoc.slice(0, 5).map((item, index) => (
                    <div key={index} onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'>
                        <img className='bg-blue-50' src={item.image} alt="" />
                        <div className='p-4'>
                            <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                                <p className='w-2 h-2 bg-green-500 rounded-full'></p><p>Available</p>
                            </div>
                            <h1 className='text-gray-900 text-lg font-medium'>{item.name}</h1>
                            <p className='text-gray-600 text-sm'>{item.speciality}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={() => { navigate('/doctors'); scrollTo(0, 0) }} className=' cursor-pointer text-primary border border-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-500'>More Doctors</button>
        </div>
    )
}

export default RelatedDoctors