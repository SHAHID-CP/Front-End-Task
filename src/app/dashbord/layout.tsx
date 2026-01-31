'use client';

import React, { useState } from "react"
import ProfileSidebar from "./components/ProfileSidebar";
import { FiMenu, FiX } from 'react-icons/fi';


export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex flex-col lg:flex-row p-7.75 bg-[#fdf0e9] ">
      {/* Mobile Header with Hamburger Menu */}
      <div className=" lg:hidden flex items-center justify-end p-4 sticky top-0 z-30">
        
        <div>
          <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-100 transition-colors bg-gray-300 rounded-full"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? (
            <FiX className="w-6 h-6 text-white" />
          ) : (
            <FiMenu className="w-6  h-6 text-gray-700" />
          )}
        </button>
        </div>
      </div>

      {/* Overlay for mobile sidebar blur*/}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-20"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - Hidden on mobile, visible on desktop */}
      <div
        className={`fixed lg:relative inset-y-0 left-0 z-30 lg:z-auto transform transition-transform duration-300 ease-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:w-64 w-64 bg-white border-b border-x border-gray-200 lg:pt-0 rounded-lg`}
      >
        <ProfileSidebar onClose={closeSidebar} />
      </div>

      {/* Main content */}
      <main className="flex-1 lg:pl-18.5 max-w-4xl ">
        {children}
      </main>
    </div>
  );
}