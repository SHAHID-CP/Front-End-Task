import React from 'react';
import { FaFacebookF , FaTwitter , FaLinkedinIn , FaWhatsapp } from "react-icons/fa";
const Social = () => {
    return (
        <div className='flex gap-2'>
            <div className='bg-[#1c2125]  text-white rounded-full py-4 px-3.5 size-11 cursor-pointer hover:bg-[#ed6923]'>
                <FaFacebookF  />
            </div>
            <div className='bg-[#1c2125]  text-white rounded-full py-4 px-3.5 size-11 cursor-pointer hover:bg-[#ed6923]'>
                <FaTwitter/>
            </div>
            <div className='bg-[#1c2125]  text-white rounded-full py-4 px-3.5 p size-11 cursor-pointer hover:bg-[#ed6923]'>
                <FaLinkedinIn />
            </div>
            <div className='bg-[#1c2125]  text-white rounded-full py-4 px-3.5 size-11 cursor-pointer hover:bg-[#ed6923]'>
                <FaWhatsapp />
            </div>
        </div>
    );
};

export default Social;