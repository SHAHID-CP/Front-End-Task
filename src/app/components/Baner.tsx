import React from 'react';
import { FaLocationCrosshairs } from "react-icons/fa6";

const Baner = () => {
    return (
        <div className=' bg-[#feeadf] px-4 py-2 sm:pt-21.25 sm:pr-32.75 sm:pl-30.25  grid lg:grid-cols-2 items-center gap-3.75 pb-36.25'>
            {/* Banner text */}
            <div className=''>
              <h1 className="text-5xl lg:text-8xl font-bold mb-6" style={{ fontFamily: 'Lobster Two' }}>
              <span className="text-gray-900">Hungry?</span>
              <br />
              <span className="text-gray-900 text-7xl">Let Us </span>
              <span className="text-orange-500 text-7xl">Bring</span>
              <br />
              <span className="text-gray-900 text-7xl">The </span>
              <span className="text-orange-500 text-7xl">Feast</span>
              <span className="text-gray-900 text-7xl"> to You</span>
            </h1>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed w-11/12">
              Explore hundreds of delicious options from top restaurants and enjoy fast, reliable delivery right to you.
            </p>

            <div className='flex bg-white rounded-xl relative'>
                <div className='flex-1 relative'><input className='focus:outline-none focus:ring-0 border border-2 border-[#ed6923] px-5 py-5.5 w-full rounded-tl-xl text-sm rounded-bl-xl' type="text" placeholder='Enter Your Location' /></div>
                    <div className='text-sm absolute right-38 bottom-6 flex gap-1 items-center text-[#ed6923]'><FaLocationCrosshairs color='black' />Locate Me</div>
                    <div className='font-semibold text-white cursor-pointer px-8.5 flex justify-center items-center bg-[#ed6923] rounded-r-md'>
                        Find Food
                    </div>
                </div>
            </div>
            
            {/* Banner Image */}
            <div className='relative'>
                <div className='absolute left-4.75 rounded-[14px] bg-blue-400 w-48.5 h-37.5'></div>
                
                <div className='relative'>
                    <div className="overflow-hidden border border-2 rounded-[66px]">
                    <img className="w-full h-full object-cover object-center rounded-[66px]" src="https://i.ibb.co.com/kkcs9RN/Untitled-design-1-1.png" alt="Banner logo" />
                    </div>
                    
                    {/* right */}
                    <div className='absolute right-4.75 -bottom-2 rounded-[14px] bg-white p-3.75'></div>
                    {/* left */}
                    <div className='absolute left-4.75 -bottom-2 rounded-[14px] bg-white p-3.75'>
                        <div>

                        </div>
                        <div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Baner;