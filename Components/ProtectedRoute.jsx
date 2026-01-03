'use client';

import {useAuth} from '@/lib/context/AuthContext';
import {useRouter} from 'next/navigation';
import {useEffect} from 'react';

export const ProtectedRoute = ({children, requireAdmin = false}) => {
  const {user, loading} = useAuth ();
  const router = useRouter ();

  useEffect (
    () => {
      if (!loading) {
        if (!user) {
          router.push ('/auth/login');
        } else if (requireAdmin && user.role !== 'admin') {
          router.push ('/');
        }
      }
    },
    [user, loading, router, requireAdmin]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!user || (requireAdmin && user.role !== 'admin')) {
    return null;
  }

  return children;
};
