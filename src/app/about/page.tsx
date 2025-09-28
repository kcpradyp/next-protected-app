import Link from 'next/link';

export default function About() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800'>
      <div className='container mx-auto px-4 py-16'>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-12'>
            <h1 className='text-5xl font-bold text-gray-900 dark:text-white mb-6'>About Us</h1>
            <p className='text-xl text-gray-600 dark:text-gray-300'>
              Learn more about our protected Next.js application
            </p>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12'>
            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8'>
              <h2 className='text-3xl font-semibold text-gray-900 dark:text-white mb-6'>Our Mission</h2>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>
                We&apos;re building a modern web application that demonstrates best practices for route protection and
                user authentication in Next.js.
              </p>
              <p className='text-gray-600 dark:text-gray-300'>
                Our goal is to create a secure, scalable, and maintainable application that serves as a foundation for
                future projects.
              </p>
            </div>

            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8'>
              <h2 className='text-3xl font-semibold text-gray-900 dark:text-white mb-6'>Features</h2>
              <ul className='space-y-3 text-gray-600 dark:text-gray-300'>
                <li className='flex items-center'>
                  <span className='w-2 h-2 bg-green-500 rounded-full mr-3'></span>
                  Protected routes with middleware
                </li>
                <li className='flex items-center'>
                  <span className='w-2 h-2 bg-blue-500 rounded-full mr-3'></span>
                  Public pages accessible to all
                </li>
                <li className='flex items-center'>
                  <span className='w-2 h-2 bg-purple-500 rounded-full mr-3'></span>
                  Admin panel for management
                </li>
                <li className='flex items-center'>
                  <span className='w-2 h-2 bg-orange-500 rounded-full mr-3'></span>
                  Game section for entertainment
                </li>
                <li className='flex items-center'>
                  <span className='w-2 h-2 bg-red-500 rounded-full mr-3'></span>
                  Responsive design with Tailwind CSS
                </li>
              </ul>
            </div>
          </div>

          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12'>
            <h2 className='text-3xl font-semibold text-gray-900 dark:text-white mb-6'>Technology Stack</h2>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
              <div className='text-center'>
                <div className='bg-blue-100 dark:bg-blue-900 rounded-lg p-4 mb-3'>
                  <h3 className='font-semibold text-blue-800 dark:text-blue-200'>Next.js 15</h3>
                </div>
                <p className='text-sm text-gray-600 dark:text-gray-300'>React Framework</p>
              </div>
              <div className='text-center'>
                <div className='bg-cyan-100 dark:bg-cyan-900 rounded-lg p-4 mb-3'>
                  <h3 className='font-semibold text-cyan-800 dark:text-cyan-200'>TypeScript</h3>
                </div>
                <p className='text-sm text-gray-600 dark:text-gray-300'>Type Safety</p>
              </div>
              <div className='text-center'>
                <div className='bg-teal-100 dark:bg-teal-900 rounded-lg p-4 mb-3'>
                  <h3 className='font-semibold text-teal-800 dark:text-teal-200'>Tailwind CSS</h3>
                </div>
                <p className='text-sm text-gray-600 dark:text-gray-300'>Styling</p>
              </div>
              <div className='text-center'>
                <div className='bg-indigo-100 dark:bg-indigo-900 rounded-lg p-4 mb-3'>
                  <h3 className='font-semibold text-indigo-800 dark:text-indigo-200'>Middleware</h3>
                </div>
                <p className='text-sm text-gray-600 dark:text-gray-300'>Route Protection</p>
              </div>
            </div>
          </div>

          <div className='text-center'>
            <Link
              href='/'
              className='inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
