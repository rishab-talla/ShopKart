import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div>
            <div className='grid grid-cols-3 gap-20 px-2 py-2'>
                <div className='flex flex-col gap-3'>
                    <img className='w-28' src={assets.logo} alt="" />
                    <p className='text-gray-500 text-xs'>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                </div>

                <div className='flex flex-col gap-3'>
                    <h1 className='text-xl font-bold'>COMPANY</h1>
                    <ul className='flex flex-col gap-1 text-gray-500'>
                        <Link to="/" className='hover:underline text-[14px] '>Home</Link>
                        <Link to="/about" className='hover:underline text-[14px]'>About</Link>
                        <Link to="/" className='hover:underline text-[14px]'>Delivery</Link>
                        <Link to="/" className='hover:underline text-[14px]'>Privacy Policy</Link>
                    </ul>
                </div>

                <div className='flex flex-col gap-2'>
                    <h1 className='text-xl font-bold'>GET IN TOUCH</h1>
                    <div className='flex flex-row gap-2 items-center text-sm text-gray-500'>
                        <i className="fa-solid fa-envelope"></i>
                        <p>+91 8291614202</p>
                    </div>

                    <div className='flex flex-row gap-2 items-center text-sm text-gray-500'>
                        <i className="fa-solid fa-phone"></i>
                        <p>connect.rishab.talla@gmail.com</p>
                    </div>

                </div>

            </div>

            <div className='mt-4'>
                <hr className='bg-gray-500'/>
            <p className='text-center text-[12px] py-4'>Copyright 2026@ forever.com - All Right Reserved </p>

            </div>
            


        </div>
    )
}

export default Footer