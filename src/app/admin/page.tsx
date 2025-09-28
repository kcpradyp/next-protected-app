import Link from 'next/link';

export default function Admin() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-red-50 to-pink-100 dark:from-gray-900 dark:to-gray-800'>
      <div className='container mx-auto px-4 py-16'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-12'>
            <h1 className='text-5xl font-bold text-gray-900 dark:text-white mb-6'>Admin Panel</h1>
            <p className='text-xl text-gray-600 dark:text-gray-300 mb-4'>Welcome to the protected admin section</p>
            <div className='inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium'>
              ✓ Authenticated Access
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>
            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <div className='flex items-center mb-4'>
                <div className='w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-4'>
                  <svg
                    className='w-6 h-6 text-blue-600 dark:text-blue-400'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'
                    />
                  </svg>
                </div>
                <h3 className='text-xl font-semibold text-gray-900 dark:text-white'>User Management</h3>
              </div>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>Manage user accounts, permissions, and roles.</p>
              <button className='w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors'>
                Manage Users
              </button>
            </div>

            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <div className='flex items-center mb-4'>
                <div className='w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-4'>
                  <svg
                    className='w-6 h-6 text-green-600 dark:text-green-400'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                    />
                  </svg>
                </div>
                <h3 className='text-xl font-semibold text-gray-900 dark:text-white'>Analytics</h3>
              </div>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>View system analytics and performance metrics.</p>
              <button className='w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors'>
                View Analytics
              </button>
            </div>

            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <div className='flex items-center mb-4'>
                <div className='w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mr-4'>
                  <svg
                    className='w-6 h-6 text-purple-600 dark:text-purple-400'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                  </svg>
                </div>
                <h3 className='text-xl font-semibold text-gray-900 dark:text-white'>Settings</h3>
              </div>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>Configure system settings and preferences.</p>
              <button className='w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors'>
                Open Settings
              </button>
            </div>
          </div>

          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8'>
            <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-6'>System Status</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              <div className='text-center'>
                <div className='text-3xl font-bold text-green-600 dark:text-green-400 mb-2'>99.9%</div>
                <div className='text-gray-600 dark:text-gray-300'>Uptime</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2'>1,234</div>
                <div className='text-gray-600 dark:text-gray-300'>Active Users</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2'>56</div>
                <div className='text-gray-600 dark:text-gray-300'>Games Played</div>
              </div>
            </div>
          </div>

          <div className='text-center'>
            <Link
              href='/'
              className='inline-flex items-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors mr-4'
            >
              ← Back to Home
            </Link>
            <Link
              href='/game'
              className='inline-flex items-center px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors'
            >
              Go to Game →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
