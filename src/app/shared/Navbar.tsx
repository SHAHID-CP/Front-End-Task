'use client';

import React from 'react';
import Logo from './Logo';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Navbar = () => {
    const router = useRouter();

    const handleProfileClick = () => {
    router.push('/dashbord');
    };

    return (
        <nav className='z-50 sticky top-0'>
            {/* headline */}
            <div className='bg-[#ed6923] text-center'>
                <p className='py-3 text-white text-base font-normal'> Free Delivery on Your First Order – Order Now!</p>
            </div>
            {/*Main navbar  */}
            <div className='bg-blue-300 flex justify-between px-4 py-2 sm:py-5.5 max-h-25 sm:pl-30.5 sm:pr-28.25'>
                <Link href="/">
                    <Logo></Logo>
                </Link>
                <button onClick={handleProfileClick} aria-label='Go to dashbord'>
                        <img src="https://i.ibb.co.com/1fM48MgN/nav2.png" alt="profile" />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;