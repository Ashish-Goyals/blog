"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function BlogPageClient({ id }) {
  const [data, setData] = useState(null);
  const [related, setRelated] = useState([]);
  const router = useRouter();

  // Fetch Single Blog
  useEffect(() => {
    fetch(`/api/blog?id=${id}`)
      .then(res => res.json())
      .then(res => setData(res?.blog));
  }, [id]);

  // Fetch related category blogs
  useEffect(() => {
    if (data?.category) {
      fetch(`/api/blog`)                         // all blogs list
        .then(res => res.json())
        .then(res => {
          const list = res?.blogs
            ?.filter(item => item.category === data.category && item._id !== id)
            ?.slice(0, 4);                          // show 4 max
          setRelated(list || []);
        });
    }
  }, [data]);

  if (!data) return <p className="text-center p-6 animate-pulse">Loading...</p>;

  return (
    <div className="px-5 sm:px-10 lg:px-32 py-10 max-w-5xl mx-auto">

      {/* BACK BUTTON */}
      <button
        onClick={() => router.back()}
        className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-sm font-medium transition"
      >
        ← Back
      </button>

      {/* Blog Title */}
      <h1 className="text-3xl sm:text-4xl font-bold leading-snug">{data.title}</h1>

      {/* Category */}
      <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm mt-3">
        {data.category}
      </span>

      {/* Image */}
      <div className="my-6 overflow-hidden rounded-xl shadow-md">
        <img
          src={data.imageUrl}
          alt={data.title}
          className="w-full h-[230px] sm:h-[380px] object-cover duration-300 hover:scale-105"
        />
      </div>

      {/* Description */}
      <p className="text-gray-700 leading-8 text-base sm:text-lg tracking-wide">{data.description}</p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-10 border-t pt-6">
        <img 
          src={data.authorImg || "https://via.placeholder.com/50"}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold">{data.author}</p>
          <p className="text-gray-500 text-sm">Published {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* -------- RELATED BLOGS -------- */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl sm:text-2xl font-semibold mb-5">Related blogs</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((blog) => (
              <div
                key={blog._id}
                onClick={() => router.push(`/blogs/${blog._id}`)}
                className="rounded-xl overflow-hidden border shadow-sm cursor-pointer hover:shadow-lg transition"
              >
                <img src={blog.imageUrl} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <p className="text-blue-600 text-xs font-medium">{blog.category}</p>
                  <h3 className="text-lg font-semibold mt-1 line-clamp-2">{blog.title}</h3>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                    {blog.description}
                  </p>
                  <button className="mt-3 text-sm font-medium text-blue-500">Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
