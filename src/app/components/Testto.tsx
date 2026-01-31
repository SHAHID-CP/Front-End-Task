import React from 'react';
import { FaStar } from "react-icons/fa";
import { FaRegCircle } from "react-icons/fa";
import { FaCircle } from "react-icons/fa6";

const Testto = () => {
    return (
        <div className='grid lg:grid-cols-2 gap-18.25 sm:px-30.5 bg-[#fefaf8] px-4 py-2 sm:py-17.5 items-center'>
            <div>
                <h4 className='text-xl'>Popular Food</h4>
                <h3 className='text-5xl font-semibold mb-4 mt-3'>What <span className='text-[#ed6a24]'>Customer saying</span></h3>
                <p className='text-5xl font-semibold mb-4 mt-3'>About our services</p>

                <div className='border border-1 border-[#ed6a24] p-6.25 rounded-xl'>
                    <div>
                            
                            <p  className=''>
                                Love the convenience of Tweet! Fast, reliable, and super easy to use for all your food delivery cravings.
                            </p>
                            
                    </div>
                    <div className='sm:flex items-center justify-between'>
                        <div className='flex items-center gap-3'>
                            <img className='size-18.5' src="https://i.ibb.co.com/NdmhNNWb/Ellipse-92.png" alt="image" />
                            <div><p className='text-xl font-semibold'>Leon Fisher</p><p className='text-sm font-medium text-gray-500'>Satisfied Customer</p></div>
                        </div>
                        <div className='bg-[#ed6a24] p-2 flex gap-1 rounded-sm max-w-fit mt-2'>
                                <FaStar color='white'></FaStar>
                                <FaStar color='white'></FaStar>
                                <FaStar color='white'></FaStar>
                                <FaStar color='white'></FaStar>
                                <FaStar color='white'></FaStar>
                        </div>
                    </div>
                    
                </div>
                <div className='flex justify-center mt-6'>
                    <div className='flex items-center gap-2 text-[#ed6a24]'>
                            <FaRegCircle size={12}></FaRegCircle>
                            <FaRegCircle size={12}></FaRegCircle>
                            <FaCircle></FaCircle>
                            <FaRegCircle size={12}></FaRegCircle>
                            <FaRegCircle size={12}></FaRegCircle>
                    </div>
                </div>
            </div>
            
            <div>
                <div className="overflow-hidden">
                    <img className="w-full h-full object-cover object-center rounded-[66px]" src="https://i.ibb.co.com/tw84qCd0/Container.png" alt="Banner logo" />
                </div>
            </div>
        </div>
    );
};

export default Testto;

