"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '../lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

import {assets} from '../Assets/assets';

const Header = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleGetStarted = () => {
    if (user) {
      router.push('/admin');
    } else {
      router.push('/auth/login');
    }
  };

  return (
    <div className="py-5 px-5 md:px-12 lg:px-28">
        <ToastContainer theme="dark" />
      <div className="flex items-center justify-between">
        <Link href="/">
          <Image
            src={assets.logo}
            alt="logo_image"
            width={180}
            className="w-[130px] sm:w-auto"
          />
        </Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm font-medium text-gray-700">
                Hello, {user.name}
              </span>
              {user.role === 'admin' && (
                <Link href="/admin">
                  <button className="flex cursor-pointer items-center shadow-[-5px_5px_0px_#000000] gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black hover:bg-gray-100">
                    Admin Panel
                    {' '}
                    <Image
                      src={assets.arrow}
                      alt="arrow_icon"
                      width={15}
                    />
                  </button>
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="flex cursor-pointer items-center shadow-[-5px_5px_0px_#000000] gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-red-500 text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleGetStarted}
              className="flex cursor-pointer items-center shadow-[-5px_5px_0px_#000000] gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black"
            >
              Get Started
              {' '}
              <Image
                src={assets.arrow}
                alt="arrow_icon"
                width={15}
              />
            </button>
          )}
        </div>
      </div>
      <div className="text-center my-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-4">
          Latest Blogs
        </h1>
        <p className="mt-10 max-w-[740px] m-auto text-xs sm:text-base">
          {' '}
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit totam quia iste eaque accusamus libero minus! Omnis magni minima sit, provident voluptate ea perspiciatis aperiam molestiae nulla atque. Quia, sit.
        </p>
        <form onSubmit={async (e) => {
            e.preventDefault();
            try {
              const response = await axios.post('/api/email', { email });
              if (response?.data?.status === 200) {
                toast.success(response.data.message || 'Subscribed');
                setEmail('');
              } else {
                toast.error(response?.data?.message || 'Subscribe failed');
              }
            } catch (err) {
              console.error('Subscribe error', err);
              toast.error('Something went wrong!');
            }
          }}
          className="flex justify-between max-w-[500px] scale-75 sm:scale-100 mx-auto mt-10 border border-black shadow-[-7px_7px_0px_#000000]"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            className=" pl-4 outline-none"
            required
          />
          <button
            type="submit"
            className="border border-black py-4 px-4 sm:px-8 active:bg-gray-600 active:text-white"
          >
            Subscribe
          </button>
        </form>
      
      </div>
    </div>
  );
};

export default Header;
