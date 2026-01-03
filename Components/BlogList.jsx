import {useState, useEffect} from 'react';
import BlogItem from './BlogItem';
import {blog_data} from '@/Assets/assets';
const BlogList = () => {
  const [menu, setMenu] = useState ('All');
  const [blog, setBlog] = useState ([]);

  const fetchBlogs = async () => {
    try {
      const response = await fetch ('/api/blog');
      const data = await response.json ();
      setBlog (data.blogs);
      console.log ('Fetched blogs:', blog);
    } catch (error) {
      console.error ('Error fetching blogs:', error);
    }
  };
  useEffect (() => {
    fetchBlogs ();
  }, []);
  return (
    <div>
      <div className="flex justify-center gap-6 my-10">
        <button
          onClick={() => setMenu ('All')}
          className={
            menu === 'All'
              ? 'cursor-pointer bg-black text-white py-1 px-4 rounded-sm'
              : 'cursor-pointer'
          }
        >
          All
        </button>
        <button
          className={
            menu === 'Technology'
              ? 'cursor-pointer bg-black text-white pointer-cursor py-1 px-4 rounded-sm'
              : 'cursor-pointer'
          }
          onClick={() => setMenu ('Technology')}
        >
          Technology
        </button>
        <button
          className={
            menu === 'Lifestyle'
              ? 'cursor-pointer bg-black text-white pointer-cursor py-1 px-4 rounded-sm'
              : 'cursor-pointer'
          }
          onClick={() => setMenu ('Lifestyle')}
        >
          Lifestyle
        </button>
        <button
          className={
            menu === 'Startup'
              ? 'cursor-pointer bg-black text-white pointer-cursor py-1 px-4 rounded-sm'
              : 'cursor-pointer'
          }
          onClick={() => setMenu ('Startup')}
        >
          Startup
        </button>
      </div>
      <div className="flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24">
        {blog
          .filter (item => (menu === 'All' ? true : item.category === menu))
          .map ((item, idx) => {
            return (
              <BlogItem
                key={idx}
                id={item._id}
                image={item.imageUrl}
                title={item.title}
                description={item.description}
                category={item.category}
              />
            );
          })}
      </div>
    </div>
  );
};

export default BlogList;
