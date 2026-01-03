import React from 'react';
import Image from 'next/image';
import {assets} from '../../Assets/assets';
import Link from 'next/link';

const Sidebar = () => {
  return (
    <div className="flex flex-col bg-slate-100 ">
      <div className="px-2 sm:pl-14 py-3 border border-black">
        <Link href="/">
          <Image src={assets.logo} width={120} alt="logo" />
        </Link>
      </div>
      <div className="w-28 sm:w-80 min-h-screen relative py-12 border border-black">
        <div className="w-[50%] sm:w-[80%] absolute right-0">

          <Link
            href="/admin/addProduct"
            className="flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white py-2 shadow-[-5px_5px_0px_#000000]"
          >
            <Image src={assets.add_icon} width={28} alt="add_icon" />
            <p>Add Blogs</p>
          </Link>
          <Link
            href="/admin/blogList"
            className="mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white py-2 shadow-[-5px_5px_0px_#000000]"
          >
            <Image src={assets.blog_icon} width={28} alt="blog_icon" />
            <p>Blog Lists</p>
          </Link>
          <Link
            href="/admin/subscriptions"
            className="mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white py-2 shadow-[-5px_5px_0px_#000000]"
          >
            <Image src={assets.email_icon} width={28} alt="email_icon" />
            <p>Subscriptions</p>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
