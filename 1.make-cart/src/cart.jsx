import React from 'react'
import img from './assets/Minimal Go Clip Logo.png'

export default function cart() {
    return (
        <div className='p-10'>
            <div className='w-50 h-70 rounded p-1 gap-3 bg-gray-400'>
               
                <div className='h-full w-full flex flex-col items-center justify-between p-5 bg-white'>
                    <img className='h-30 w-30 rounded-full' src={img} alt="profile img" />
                    <h3 className='font-extrabold text-3xl text-amber-400'>GoClipro</h3>
                    <p className='font-bold text-blue-500 '>Lorem ipsum dolor sit amet.</p>
                </div>

            </div>
        </div>
    )
}
