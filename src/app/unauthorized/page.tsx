import Link from 'next/link';

export default function Unauthorized() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-red-50 to-orange-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center'>
      <div className='max-w-md mx-auto text-center px-4'>
        <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8'>
          <div className='w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-6'>
            <svg
              className='w-8 h-8 text-red-600 dark:text-red-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
              />
            </svg>
          </div>

          <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-4'>Access Denied</h1>

          <p className='text-gray-600 dark:text-gray-300 mb-6'>
            You don&apos;t have permission to access this page. This area is protected and requires authentication.
          </p>

          <div className='space-y-4'>
            <Link
              href='/'
              className='block w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold'
            >
              Go to Home
            </Link>

            <Link
              href='/about'
              className='block w-full bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors font-semibold'
            >
              Learn More About Us
            </Link>
          </div>

          <div className='mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg'>
            <p className='text-sm text-yellow-800 dark:text-yellow-200'>
              <strong>Note:</strong> To access protected routes, please{' '}
              <Link href='/login' className='underline font-medium'>
                login
              </Link>{' '}
              with your credentials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
