'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {  FiHelpCircle, FiSettings } from 'react-icons/fi';
import { CgProfile } from "react-icons/cg";
import { LuShoppingBag } from "react-icons/lu";
import { BsPatchCheck } from "react-icons/bs";
import { GrLogin } from "react-icons/gr";
interface ProfileSidebarProps {
  onClose?: () => void;
}

export default function ProfileSidebar({ onClose }: ProfileSidebarProps) {
  const pathname = usePathname();
  const [userImage] = useState('https://i.ibb.co.com/Rp880h6N/p5-png.png');

  const menuItems = [
    { label: 'Profile', href: '/dashbord', icon: CgProfile },
    { label: 'Order', href: '/dashbord/order', icon: LuShoppingBag },
    { label: 'StampCard', href: '/dashbord/stampcard', icon: BsPatchCheck },
    { label: 'Help', href: '/dashbord/help', icon: FiHelpCircle },
    { label: 'Setting', href: '/dashbord/setting', icon: FiSettings },
    { label: 'Log Out', href: '/logout', icon: GrLogin },
  ];

  const isActive = (href: string) => {
    if (href === '/profile') {
      return pathname === '/profile';
    }
    return pathname.startsWith(href);
  };

  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <aside className="bg-white  rounded-md ">
      {/* User Info */}
      <div className="text-center mb-9 ">
        <div className='rounded-t-md h-37.5 bg-[linear-gradient(-20.15deg,rgba(255,141,47,1)_17.412%,rgba(255,211,176,1)_122.633%)]'>
        <div className="relative -bottom-20 w-25 h-25 rounded-full mx-auto  overflow-hidden flex items-center justify-center bg-orange-50">
          <img
            src={userImage}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        </div>
        
        <h2 className="mt-8 text-lg font-medium text-gray-900">Mark Jecno</h2>
        <p className="text-sm text-gray-500">mark-jecno@gmail.com</p>
      </div>

      {/* Menu */}
      <div className='px-7 rounded-b-md'>
        <nav className="space-y-2">
        {menuItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className={`flex items-center gap-3 px-4 py-3 hover:text-[#ff6900] cursor-pointer rounded font-medium transition-colors ${
                active
                  ? 'text-orange-500'
                  : 'text-[#5c5c5c] hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      </div>
    </aside>
  );
}