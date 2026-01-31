import React from 'react';
import Logo from './Logo';
import Social from './Social';
import { IoIosSend } from "react-icons/io";
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className='bg-black'>
            {/* social link */}
            <div className='sm:px-23.5 sm:pt-11.75 sm:pb-23.5 text-white xl:flex px-4 py-4 gap-29 '>

                <div className=''>
                    <Link href='/'>
                    <Logo></Logo>
                    </Link>
                    <p className='my-6 text-[#a5a5a5]'>Your go-to choice for fast and fresh <br/> delivery, bringing the best to your <br/> door in no time</p>
                    <Social></Social>
                </div>

                <div className=' flex-1 md:flex gap-18.75 '>
                    <div className='pr-14.25 pt-5 text-[#a5a5a5]'>
                         <h3 className='mb-10 text-2xl font-semibold text-white'>
                            Quick Link
                         </h3>
                         <p className='cursor-pointer hover:text-[#ed6923]'>About Us</p>
                         <p className='my-2.5 cursor-pointer hover:text-[#ed6923]'>How We works</p>
                         <p className='cursor-pointer hover:text-[#ed6923]'>Career</p>
                    </div>
                    <div className='pr-2 pt-5 text-[#a5a5a5]'>
                        <h3 className='mb-10 text-2xl font-semibold text-white'>
                            Quick Link
                         </h3>
                         <p className='cursor-pointer hover:text-[#ed6923]'>Privacy Policies</p>
                         <p className='my-2.5 cursor-pointer hover:text-[#ed6923]'>Terms & Conditions</p>
                         <p className='cursor-pointer hover:text-[#ed6923]'>Faq</p>
                    </div>
                    <div className='flex-1 pt-2'>
                        <h3 className='text-2xl font-semibold mb-9'>Newsletter</h3>
                        <p className='my-5 text-[#a5a5a5]'>Subscribe Our newsletter to get our <br/>Latest Update & News</p>
                        <div className='flex bg-[#181d21] rounded-md'>
                            <div className='flex-1 '><input className='focus:outline-none focus:ring-0 px-5 py-3 w-full' type="email" placeholder='Enter Email' /></div>
                            <div className='cursor-pointer min-w-13.5 flex justify-center items-center bg-[#ed6923] rounded-r-md'>
                                <IoIosSend size={24} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* copyright */}
            <div className='pt-5 pb-8 text-[#a5a5a5] text-center border border-t-1 border-[#5C5C5C]'>
                <p>© 2024 Tweet. All Rights Reserved</p>
            </div>
        </footer>
    );
};

export default Footer;