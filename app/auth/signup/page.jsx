'use client';

import React, {useState} from 'react';
import {useAuth} from '@/lib/context/AuthContext';
import {useRouter} from 'next/navigation';
import Link from 'next/link';

const Signup = () => {
  const [formData, setFormData] = useState ({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState ('');
  const [loading, setLoading] = useState (false);

  const {signup} = useAuth ();
  const router = useRouter ();

  const handleChange = e => {
    const {name, value} = e.target;
    setFormData (prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault ();
    setError ('');

    // Client-side validation
    if (formData.password !== formData.confirmPassword) {
      setError ('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError ('Password must be at least 6 characters');
      return;
    }

    setLoading (true);

    const result = await signup (
      formData.name,
      formData.email,
      formData.password,
      formData.confirmPassword
    );

    if (result.success) {
      router.push ('/admin');
    } else {
      setError (result.error);
    }

    setLoading (false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Create Account
        </h2>

        {error &&
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="••••••"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 font-medium transition"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 text-sm">
          Already have an account?{' '}
          <Link
            href="/auth/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
