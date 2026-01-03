'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Page = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmail = async () => {
    try {
      const res = await axios.get('/api/email');

      // Fix: Ensure correct structure and fallback
      const data =
        res.data?.subscriptions ||
        res.data?.data ||
        res.data ||
        [];

      setSubscriptions(data);
    } catch (err) {
      console.error('Error fetching subscriptions', err);
      setSubscriptions([]); // Prevent undefined map errors
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmail();
  }, []);

  return (
    <div className="px-5 sm:px-10 lg:px-20 py-10">
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-800">
        All Subscriptions
      </h1>

      {loading ? (
        <p className="text-gray-600 text-sm">Loading subscriptions...</p>
      ) : (
        <div className="overflow-x-auto border border-gray-300 rounded-lg shadow-md">
          <table className="w-full text-sm text-gray-700">
            <thead className="bg-gray-100 text-gray-900 text-xs uppercase sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4 text-left whitespace-nowrap">
                  Email
                </th>
                <th className="px-6 py-4 text-left whitespace-nowrap">
                  Subscribed At
                </th>
              </tr>
            </thead>

            <tbody>
              {subscriptions.length === 0 ? (
                <tr>
                  <td className="px-6 py-4" colSpan="2">
                    No subscriptions found.
                  </td>
                </tr>
              ) : (
                subscriptions.map((sub, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 transition">
                    <td className="px-6 py-4">{sub.email}</td>
                    <td className="px-6 py-4">
                      {sub.date}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Page;
