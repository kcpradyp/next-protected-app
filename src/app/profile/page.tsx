'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import type { CreateProfileRequest, UserProfile } from '@/types/auth';

export default function Profile() {
  const [formData, setFormData] = useState<CreateProfileRequest>({
    firstName: '',
    lastName: '',
    bio: '',
    phone: '',
    dateOfBirth: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    },
    preferences: {
      theme: 'system',
      notifications: true,
      language: 'en',
    },
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [existingProfile, setExistingProfile] = useState<UserProfile | null>(null);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Load existing profile
  useEffect(() => {
    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated]);

  const loadProfile = async () => {
    try {
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setExistingProfile(data.profile);
        setFormData({
          firstName: data.profile.firstName,
          lastName: data.profile.lastName,
          bio: data.profile.bio || '',
          phone: data.profile.phone || '',
          dateOfBirth: data.profile.dateOfBirth || '',
          address: data.profile.address || {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
          },
          preferences: data.profile.preferences || {
            theme: 'system',
            notifications: true,
            language: 'en',
          },
        });
        setIsEditing(true);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const method = isEditing ? 'PUT' : 'POST';
      const response = await fetch('/api/profile', {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        if (isEditing) {
          setExistingProfile(data.profile);
          alert('Profile updated successfully!');
        } else {
          alert('Profile created successfully! You can now access protected pages.');
          router.push('/');
        }
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address!,
          [field]: value,
        },
      }));
    } else if (name.startsWith('preferences.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences!,
          [field]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-4xl mx-auto'>
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-900 dark:text-white mb-4'>
            {isEditing ? 'Edit Profile' : 'Create Your Profile'}
          </h1>
          <p className='text-lg text-gray-600 dark:text-gray-300'>
            {isEditing
              ? 'Update your profile information below.'
              : 'Complete your profile to access all features of the application.'}
          </p>
        </div>

        <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8'>
          {error && (
            <div className='bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 px-4 py-3 rounded-md text-sm mb-6'>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-8'>
            {/* Basic Information */}
            <div>
              <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-6'>Basic Information</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label
                    htmlFor='firstName'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    First Name *
                  </label>
                  <input
                    type='text'
                    id='firstName'
                    name='firstName'
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label htmlFor='lastName' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
                    Last Name *
                  </label>
                  <input
                    type='text'
                    id='lastName'
                    name='lastName'
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label htmlFor='phone' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
                    Phone Number
                  </label>
                  <input
                    type='tel'
                    id='phone'
                    name='phone'
                    value={formData.phone}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label
                    htmlFor='dateOfBirth'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    Date of Birth
                  </label>
                  <input
                    type='date'
                    id='dateOfBirth'
                    name='dateOfBirth'
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
              </div>
              <div className='mt-6'>
                <label htmlFor='bio' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
                  Bio
                </label>
                <textarea
                  id='bio'
                  name='bio'
                  rows={4}
                  value={formData.bio}
                  onChange={handleChange}
                  className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  placeholder='Tell us about yourself...'
                />
              </div>
            </div>

            {/* Address Information */}
            <div>
              <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-6'>Address Information</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='md:col-span-2'>
                  <label
                    htmlFor='address.street'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    Street Address
                  </label>
                  <input
                    type='text'
                    id='address.street'
                    name='address.street'
                    value={formData.address?.street || ''}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label
                    htmlFor='address.city'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    City
                  </label>
                  <input
                    type='text'
                    id='address.city'
                    name='address.city'
                    value={formData.address?.city || ''}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label
                    htmlFor='address.state'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    State/Province
                  </label>
                  <input
                    type='text'
                    id='address.state'
                    name='address.state'
                    value={formData.address?.state || ''}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label
                    htmlFor='address.zipCode'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    ZIP/Postal Code
                  </label>
                  <input
                    type='text'
                    id='address.zipCode'
                    name='address.zipCode'
                    value={formData.address?.zipCode || ''}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
                <div>
                  <label
                    htmlFor='address.country'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    Country
                  </label>
                  <input
                    type='text'
                    id='address.country'
                    name='address.country'
                    value={formData.address?.country || ''}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  />
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div>
              <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-6'>Preferences</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label
                    htmlFor='preferences.theme'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    Theme
                  </label>
                  <select
                    id='preferences.theme'
                    name='preferences.theme'
                    value={formData.preferences?.theme || 'system'}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  >
                    <option value='light'>Light</option>
                    <option value='dark'>Dark</option>
                    <option value='system'>System</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor='preferences.language'
                    className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
                  >
                    Language
                  </label>
                  <select
                    id='preferences.language'
                    name='preferences.language'
                    value={formData.preferences?.language || 'en'}
                    onChange={handleChange}
                    className='w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                  >
                    <option value='en'>English</option>
                    <option value='es'>Spanish</option>
                    <option value='fr'>French</option>
                    <option value='de'>German</option>
                  </select>
                </div>
                <div className='md:col-span-2'>
                  <div className='flex items-center'>
                    <input
                      type='checkbox'
                      id='preferences.notifications'
                      name='preferences.notifications'
                      checked={formData.preferences?.notifications || false}
                      onChange={handleChange}
                      className='h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded'
                    />
                    <label
                      htmlFor='preferences.notifications'
                      className='ml-2 block text-sm text-gray-700 dark:text-gray-300'
                    >
                      Enable notifications
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className='flex justify-end space-x-4'>
              <button
                type='button'
                onClick={() => router.push('/')}
                className='px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500'
              >
                Cancel
              </button>
              <button
                type='submit'
                disabled={isLoading}
                className='px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isLoading ? 'Saving...' : isEditing ? 'Update Profile' : 'Create Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
