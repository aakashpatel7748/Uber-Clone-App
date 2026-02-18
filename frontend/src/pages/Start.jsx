import React from 'react'
import { Link } from 'react-router-dom'

const Start = () => {
    return (
        <div>
            <div className='flex flex-col pt-8 w-full pt-8 justify-between h-screen bg-cover bg-center bg-no-repeat bg-[url(https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=1344/height=1344/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy80MmEyOTE0Ny1lMDQzLTQyZjktODU0NC1lY2ZmZmUwNTMyZTkucG5n)]'>
                <img className='w-16 ml-8' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS1XGPfZgvYCJ7tlAd7ujFd-gCAkbFmtA2QQ&s" alt="" />
                <div className=' bg-white pb-7 py-2'>
                    <h2 className='font-3xl font-bold text-center mb-3'>Get Started With Uber</h2>
                    <Link to="/login" className='bg-black text-white rounded p-2 flex items-center justify-center w-full'>Continue</Link>
                </div>

            </div>
        </div>
    )
}

export default Start