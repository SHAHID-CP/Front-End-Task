import React from 'react';
import { IoMdPerson } from "react-icons/io";
import { IoMdMail } from "react-icons/io";
import { IoIosLock } from "react-icons/io";

const Dashbord = () => {
    return (
    <div className=" rounded-[10px]">
        <div className='p-6 rounded-[10px] bg-white'>
        <h3 className='mb-7.5 text-2xl font-medium'>Profile</h3>
        <div className='p-6 mb-6 border border-[#d0d0d0] border-dashed rounded-[13px]'>
            <div className='flex items-center gap-2.75 font-medium'>
                <IoMdPerson color='#f1874f'/>
                <p>Name :</p>
            </div>
            <p className='pl-6.75 text-sm text-gray-500'>Mark Jecno</p>
        </div>
        <div className='p-6 mb-6 border border-[#d0d0d0] border-dashed rounded-[13px]'>
            <div className='flex items-center gap-2.75 font-medium'>
                <IoMdMail color='#f1874f'/>
                <p>Email :</p>
            </div>
            <p className='pl-6.75 text-sm text-gray-500'>mark-jecno@gmail.com</p>
        </div>
        <div className='p-6 mb-6 border border-[#d0d0d0] border-dashed rounded-[13px]'>
            <div className='flex items-center gap-2.75 font-medium'>
                <IoIosLock color='#f1874f'/>
                <p>Address :</p>
            </div>
            <p className='pl-6.75 text-sm text-gray-500'>93, Songbird Cir, Blackville, South Carolina, USA-29817</p>
        </div>
        </div>
        <div className='flex justify-end mt-4.25'>
            <div className='rounded-xl bg-[#ed6923] font-semibold min-w-49.5 p-3.5 text-center text-white cursor-pointer'>Update</div>
        </div>

        {/* changes password */}
        <div className='p-6 rounded-[10px] bg-white mt-11.5'>
        <h3 className='mb-7.5 text-2xl font-medium'>Change Password</h3>
        <div className='p-6 mb-6 border border-[#d0d0d0] border-dashed rounded-[13px]'>
            <div className='flex items-center gap-2.75 font-medium'>
                <IoIosLock color='#f1874f'/>
                <p>Current Password :</p>
            </div>
            <p className='pl-6.75 text-gray-500'>********</p>
        </div>
        <div className='p-6 mb-6 border border-[#d0d0d0] border-dashed rounded-[13px]'>
            <div className='flex items-center gap-2.75 font-medium'>
                <IoIosLock color='#f1874f'/>
                <p>New Password :</p>
            </div>
            <p className='pl-6.75 text-gray-500'>********</p>
        </div>
        <div className='p-6 mb-6 border border-[#d0d0d0] border-dashed rounded-[13px]'>
            <div className='flex items-center gap-2.75 font-medium'>
                <IoIosLock color='#f1874f'/>
                <p>Confirm password :</p>
            </div>
            <p className='pl-6.75  text-gray-500'>********</p>
        </div>
        </div>
        <div className='flex justify-end mt-4.25'>
            <div className='rounded-xl bg-[#ed6923] font-semibold min-w-49.5 p-3.5 text-center text-white cursor-pointer'>Save Changes</div>
        </div>
    </div>
    );
};

export default Dashbord;