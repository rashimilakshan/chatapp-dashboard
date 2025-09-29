'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import {
  FaTachometerAlt,
  FaComments,
  FaUsers,
  FaCog,
  FaBan,
  FaQuestionCircle,
  FaFileAlt,
  FaClock,
} from 'react-icons/fa';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', permission: 'dashboard', icon: <FaTachometerAlt className="w-5 h-5" /> },
  { name: 'Chat Record', href: '/dashboard/chat-record', permission: 'chat-record', icon: <FaComments className="w-5 h-5" /> },
  { name: 'Users', href: '/dashboard/users', permission: 'users', icon: <FaUsers className="w-5 h-5" /> },
  { name: 'Blocking', href: '/dashboard/blocking', permission: 'blocking', icon: <FaBan className="w-5 h-5" /> },
  { name: 'Reports', href: '/dashboard/reports', permission: 'reports', icon: <FaFileAlt className="w-5 h-5" /> },
  { name: 'TTL', href: '/dashboard/ttl', permission: 'ttl', icon: <FaClock className="w-5 h-5" /> },
  { name: 'Settings', href: '/dashboard/settings', permission: 'settings', icon: <FaCog className="w-5 h-5" /> },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const pathname = usePathname();
  const { hasPermission } = useAuth();



  const visibleNavigation = navigation.filter(item =>
    !item.permission || hasPermission(item.permission)
  );


  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div
            className="fixed inset-0 bg-slate-600 bg-opacity-75 transition-opacity"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setIsOpen(false)}
              >
                <FaBan className="w-6 h-6 text-white" />
              </button>
            </div>
            <SidebarContent pathname={pathname} navigation={visibleNavigation} />
          </div>
        </div>
      )}

      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-30">
        <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-slate-200 shadow-sm">
          <SidebarContent pathname={pathname} navigation={visibleNavigation} />
        </div>
      </div>
    </>
  );
}

function SidebarContent({ pathname, navigation }) {
  return (
    <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
      <div className="flex items-center flex-shrink-0 px-4 mb-8">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
          <FaTachometerAlt className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Chat App</h2>
          <p className="text-xs text-slate-500">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`${isActive
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                } group flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out`}
            >
              <div className="flex items-center">
                <span className={`${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-500'} mr-3 flex-shrink-0`}>
                  {item.icon}
                </span>
                {item.name}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="flex-shrink-0 px-3 py-4 border-t border-slate-200">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
              <FaQuestionCircle className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-900">Need Help?</p>
              <p className="text-xs text-blue-700">Contact Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
