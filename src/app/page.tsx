'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const { isAuthenticated, user, hasProfile, profile } = useAuth();

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800'>
      <div className='container mx-auto px-4 py-16'>
        <div className='text-center'>
          <h1 className='text-5xl font-bold text-gray-900 dark:text-white mb-6'>Welcome to Protected Next App</h1>
          <p className='text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto'>
            A Next.js application with protected routes for admin and game sections, plus public pages for everyone to
            explore.
          </p>

          {/* Auth Status */}
          {isAuthenticated ? (
            <div className='bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 max-w-2xl mx-auto mb-8'>
              <p className='text-green-800 dark:text-green-200'>
                <strong>✓ Authenticated as:</strong> {user?.email} ({user?.role})
              </p>
              {hasProfile ? (
                <p className='text-green-800 dark:text-green-200 mt-2'>
                  <strong>✓ Profile Complete:</strong> Welcome, {profile?.firstName} {profile?.lastName}!
                </p>
              ) : (
                <p className='text-yellow-800 dark:text-yellow-200 mt-2'>
                  <strong>⚠ Profile Required:</strong> Complete your profile to access all features
                </p>
              )}
            </div>
          ) : (
            <div className='bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 max-w-2xl mx-auto mb-8'>
              <p className='text-yellow-800 dark:text-yellow-200'>
                <strong>⚠ Not authenticated:</strong> Login to access protected routes
              </p>
            </div>
          )}

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12'>
            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-4'>Authentication</h2>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>
                Login with mock credentials to access protected routes.
              </p>
              <div className='space-y-2'>
                <Link href='/login' className='block text-indigo-600 dark:text-indigo-400 hover:underline font-medium'>
                  Login Page
                </Link>
              </div>
            </div>

            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-4'>Public Pages</h2>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>Accessible to everyone without authentication.</p>
              <div className='space-y-2'>
                <Link href='/about' className='block text-blue-600 dark:text-blue-400 hover:underline'>
                  About Us
                </Link>
              </div>
            </div>

            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-4'>Protected Routes</h2>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>Require authentication to access.</p>
              <div className='space-y-2'>
                <Link href='/admin' className='block text-green-600 dark:text-green-400 hover:underline'>
                  Admin Panel
                </Link>
                <Link href='/game' className='block text-purple-600 dark:text-purple-400 hover:underline'>
                  Game Section
                </Link>
                <p className='text-sm text-gray-500 dark:text-gray-400'>
                  (Login required - will redirect if not authenticated)
                </p>
              </div>
            </div>
          </div>

          <div className='bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 max-w-2xl mx-auto'>
            <p className='text-blue-800 dark:text-blue-200'>
              <strong>Authentication:</strong> Use the{' '}
              <Link href='/login' className='underline font-medium'>
                Login Page
              </Link>{' '}
              to authenticate with mock credentials and access protected routes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
