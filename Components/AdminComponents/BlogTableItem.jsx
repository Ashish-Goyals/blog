'use client';
import React from 'react';
import Image from 'next/image';
import {assets} from '../../Assets/assets';
import { useAuth } from '../../lib/context/AuthContext';
import { useRouter } from 'next/navigation';

const BlogTableItem = ({ owner, mongoId, authorImg, title, author, onDeleted }) => {
  const { user, token, isAdmin } = useAuth();
  const router = useRouter();

  const canManage = isAdmin || (owner && String(owner) === String(user?._id));

  const handleDelete = async () => {
    if (!confirm('Delete this blog?')) return;
    try {
      const res = await fetch(`/api/blog?id=${mongoId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      // Notify parent to remove from list
      onDeleted && onDeleted(mongoId);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to delete');
    }
  };

  const handleEdit = () => {
    // navigate to addProduct with id query param (edit mode should be handled in that page)
    router.push(`/admin/addProduct?id=${mongoId}`);
  };

  return (
    <tr className="bg-white border-b  hover:bg-gray-50 ">
      <th
        scope="row"
        className="items-center gap-3 hidden sm:flex px-6 py-4 font font-medium text-gray-900 whitespace-nowrap"
      >
        <Image
          src={authorImg ? authorImg : assets.profile_icon}
          alt="authorImg"
          width={40}
          height={40}
        />
        <p>
          {author ? author : 'No Author'}
        </p>
      </th>
      <td className="px-6 py-4">
        {title ? title : 'no title '}

      </td>

      <td className="px-6 py-4">
        {'11 December 2025'}

      </td>
      <td className="px-6 py-4  cursor-pointer">
        {canManage ? (
          <div className="flex gap-3 items-center">
            <button onClick={handleEdit} className="text-blue-600 hover:underline">Edit</button>
            <button onClick={handleDelete} className="text-red-600 hover:underline">Delete</button>
          </div>
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </td>
    </tr>
  );
};

export default BlogTableItem;
