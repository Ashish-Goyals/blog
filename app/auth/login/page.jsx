'use client';

import React, {useState} from 'react';
import {useAuth} from '@/lib/context/AuthContext';
import {useRouter} from 'next/navigation';
import Link from 'next/link';

const Login = () => {
  const [email, setEmail] = useState ('');
  const [password, setPassword] = useState ('');
  const [error, setError] = useState ('');
  const [loading, setLoading] = useState (false);

  const {login} = useAuth ();
  const router = useRouter ();

  const handleSubmit = async e => {
    e.preventDefault ();
    setError ('');
    setLoading (true);

    const result = await login (email, password);

    if (result.success) {
      router.push ('/admin/addProduct');
    } else {
      setError (result.error);
    }

    setLoading (false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Sign In
        </h2>

        {error &&
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail (e.target.value)}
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
              value={password}
              onChange={e => setPassword (e.target.value)}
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
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 text-sm">
          Don&apos;t have an account?{' '}
          <Link
            href="/auth/signup"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
