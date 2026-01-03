'use client';
import React, {useState, useEffect} from 'react';
import BlogTableItem from '../../../Components/AdminComponents/BlogTableItem';

const Page = () => {
  const [blogs, setBlogs] = useState ([]);
  const fetchBlogs = async () => {
    try {
      const response = await fetch ('/api/blog');
      const data = await response.json ();
      setBlogs (data.blogs);
    } catch (error) {
      console.error (error);
    }
  };
  useEffect (() => {
    const load = async () => {
      await fetchBlogs ();
    };
    load ();
  }, []);

  const handleDeleteLocal = id => {
    setBlogs (prev => prev.filter (b => String (b._id) !== String (id)));
  };
  return (
    <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16">
      <h1>All Blogs</h1>
      <div className="relative h-[80vh] max-w-[850px] overflow-x-auto mt-4 border border-gray-400 scrollbar-hide">
        <table className="w-full text-sm text-left text-gray-500 ">
          <thead className="text-sm text-gray-700 text-left uppercase bg-gray-50  ">
            <tr>
              <th scope="col" className="hidden sm:block px-6 py-3">
                Author Name
              </th>
              <th scope="col" className=" px-6 py-3">
                Blog Title
              </th>
              <th scope="col" className=" px-6 py-3">
                Blog Date
              </th>
              <th scope="col" className=" px-6 py-3">
                Action
              </th>

            </tr>
          </thead>
          <tbody>
            {blogs.map ((blog, indx) => (
              <BlogTableItem
                key={indx}
                mongoId={blog._id}
                owner={blog.owner}
                authorImg={blog.authorImg}
                title={blog.title}
                date={blog.date}
                author={blog.author}
                onDeleted={handleDeleteLocal}
              />
            ))}
            {/*             
            <BlogTableItem
              authorImg={null}
              title="Understanding React Hooks: A Comprehensive Guide"
            /> */}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Page;
