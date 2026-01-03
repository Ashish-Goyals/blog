'use client';

import Image from "next/image";
import BlogList from '../Components/BlogList';

import { ToastContainer, toast } from 'react-toastify';
export default function Home() {
  return (
    <> 
    <ToastContainer theme="dark" />
    <BlogList />
   
    </>
  );
}
