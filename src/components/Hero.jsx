import React from 'react';
import HeroImg from '../assets/Hero.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className='raltive bg-green-600 text-white mt-12 md:mt-15'>
        <div className='max-w-6xl mx-auto py-16 flex flex-col md:flex-row items-center px-6 md:px-0 gap-7'>
            <div className='md:w-1/2 mb-8 md:mb-0'>
                <h1 className='text-4xl md:text-5xl font-bold mb-4'>Fresh <span className='text-orange-400'>Groceries</span> Delivered to your Door</h1>
                <p className='text-lg mb-6'>Shop from our wide selection of fresh fruits, vegetables, dairy, and more. Get same-day delivery.</p>
                <div className='flex flex-wrap gap-4 items-center'>
                    <Link to={'/shop'}><button className='bg-white text-green-600 hover:bg-gray-300 rounded-full px-3 py-1 cursor-pointer'>Shop Now</button></Link>
                    <Link to={'/about'}><button className='text-white border-white bg-green-700 hover:bg-green-500 rounded-full px-3 py-2 cursor-pointer'>Learn More</button></Link>
                </div>
            </div>
            <div className='relative flex justify-center'>
                <div className=''>
                    <img src={HeroImg} className='z-10' />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero;