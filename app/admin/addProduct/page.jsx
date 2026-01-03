'use client';

import React,{useState, useEffect} from 'react'
import Image  from 'next/image';
import { assets } from '../../../Assets/assets';
import { ToastContainer, toast } from 'react-toastify';
import  axios  from 'axios';
import {useRouter, useSearchParams} from 'next/navigation';

import { useAuth } from '@/lib/context/AuthContext';
const Page = () => {
  const [image,setImage]= useState(false);
  const [previewSrc, setPreviewSrc] = useState(null);
  const { user, token } = useAuth();
  const router = useRouter ();
  const searchParams = useSearchParams();
  const [data,setDate] = useState({
    title: '',
    description: '',

    category: 'Startup',
    author: user?.name || "Arlex",
    authorImg: user?.authorImg || "/author_img.png"
  });

  const onChangeHandler = (e) => {
    setDate({...data, [e.target.name]: e.target.value});
  };
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const id = searchParams.get('id');
    if (!id) return;
    // fetch blog and prefill
    const load = async () => {
      try {
        const res = await fetch(`/api/blog?id=${id}`);
        const json = await res.json();
        if (res.ok && json.blog) {
          const b = json.blog;
          setDate({
            title: b.title || '',
            description: b.description || '',
            category: b.category || 'Startup',
            author: b.author || user?.name || 'Arlex',
            authorImg: b.authorImg || user?.authorImg || '/author_img.png'
          });
          setPreviewSrc(b.imageUrl || null);
          setIsEditing(true);
          setEditingId(id);
        }
      } catch (err) {
        console.error('Failed to load blog for edit', err);
      }
    };
    load();
  }, [searchParams, user]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('author', data.author);
    formData.append('authorImg', data.authorImg);
    if (image) formData.append('thumbnail', image);

    try {
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      let res;
      if (isEditing && editingId) {
        res = await axios.patch(`/api/blog?id=${editingId}`, formData, { headers });
      } else {
        res = await axios.post('/api/blog', formData, { headers });
      }

      if (res.status === 200 || res.status === 201) {
        toast.success(isEditing ? 'Blog updated successfully' : 'Blog added successfully');
        setDate({
          title: '',
          description: '',
          category: 'Startup',
          author: user?.name || 'Arlex',
          authorImg: user?.authorImg || '/author_img.png',
        });
        setImage(false);
        setPreviewSrc(null);
        setIsEditing(false);
        setEditingId(null);
        console.log('Blog saved successfully');
        router.push('/admin/blogList');
      } else {
        toast.error('Error while saving blog');
      }
    } catch (error) {
      console.log('Error while adding blog:', error);
      toast.error('Error while adding blog');
    }
  };
  return (
    <>
      <form onSubmit={onSubmitHandler} className="pt-5 px-5 sm:pt-12 sm:pl-16">
        <p className="text-xl "> Upload Thumbnail</p>
        <label htmlFor="image">
            {previewSrc ? (
              // preview of existing or selected image
              <Image src={previewSrc} alt="upload_area" width={140} height={70} />
            ) : (
              <Image src={assets.upload_area} alt="upload_area" width={140} height={70} />
            )}
        </label>
        <input onChange={(e) => {
            const f = e.target.files[0];
            setImage(f);
            if (f) setPreviewSrc(URL.createObjectURL(f));
          }}
          type="file" id="image" hidden required={!isEditing} />
        <p className="text-xl mt-4">Blog Title</p>
        <input name="title" value={data.title} onChange={onChangeHandler} type="text" placeholder="Type here" required className="w-full sm:w-[500px] mt-4 px-4 py-3 border "></input>
          <p className="text-xl mt-4">Blog Description</p>
        
        <textarea name="description" value={data.description} onChange={onChangeHandler} type="text" placeholder="Write content here" rows={6} required className="w-full sm:w-[500px] mt-4 px-4 py-3 border "></textarea>
         <p className="text-xl mt-4">Blog Category</p>
         <select name="category" value={data.category} onChange={onChangeHandler} className="w-40 mt-4 px-4 py-3 border text-gray-500">
          <option value="Startup">Startup</option>
          <option value="Technology">Technology</option>
          <option value="Lifestyle">Lifestyle</option>
         </select>
         <button type="submit" className="block">
          <p className="bg-black hover:bg-gray-600 text-white px-6 py-3 rounded-md mt-6">Add Product</p>
         </button>
      </form>
    </>
  )
}

export default Page
