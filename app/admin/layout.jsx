'use client';

import React from 'react'
import Sidebar from '../../Components/AdminComponents/Sidebar';
import Image from 'next/image';
import { assets } from '../../Assets/assets';
import { ToastContainer, toast } from 'react-toastify';
import { ProtectedRoute } from '../../Components/ProtectedRoute';
import { useAuth } from '../../lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';

const Layout = ({children}) => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  React.useEffect(() => {
    // If user lands on /admin, redirect them to addProduct subpage by default
    if (pathname === '/admin') {
      router.push('/admin/addProduct');
    }
  }, [pathname, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <ProtectedRoute requireAdmin={false}>
      <div className="flex">
        <ToastContainer theme="dark" />
        <Sidebar />
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between w-full py-3 max-h-[60px] px-12 border-b border-black">
            <h3 className="font-medium">Admin Panel</h3>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="text-sm px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Logout
              </button>
              <Image src={assets.profile_icon} width={40} alt="profile_icon" />
            </div>
          </div>
          {children}
        </div>
      </div>
    </ProtectedRoute>
  )
}

export default Layout;
