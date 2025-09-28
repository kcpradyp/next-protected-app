import { NextRequest, NextResponse } from 'next/server';
import type { CreateProfileRequest, ProfileResponse, ProfileError, UserProfile } from '@/types/auth';

const mockProfiles: UserProfile[] = [
  {
    id: 1,
    userId: 1, // admin@example.com
    firstName: 'John',
    lastName: 'Admin',
    bio: 'System administrator with full access to all features.',
    phone: '+1-555-0123',
    dateOfBirth: '1990-01-15',
    address: {
      street: '123 Admin Street',
      city: 'Tech City',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    },
    preferences: {
      theme: 'dark',
      notifications: true,
      language: 'en'
    },
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  }
];

function getUserFromToken(request: NextRequest): { id: number; email: string } | null {
  try {
    const token = request.cookies.get('authToken')?.value;
    if (!token) return null;
    
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = JSON.parse(atob(parts[1]));
    return {
      id: parseInt(payload.sub),
      email: payload.email
    };
  } catch (error) {
    console.error('Error getting user from token:', error);
    return null;
  }
}
export async function GET(request: NextRequest) {
  try {
    const user = getUserFromToken(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' } as ProfileError,
        { status: 401 }
      );
    }

    const profile = mockProfiles.find(p => p.userId === user.id);
    
    if (!profile) {
      return NextResponse.json(
        { error: 'Profile not found' } as ProfileError,
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Profile retrieved successfully',
      profile
    } as ProfileResponse);

  } catch (error) {
    console.error('Get profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' } as ProfileError,
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = getUserFromToken(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' } as ProfileError,
        { status: 401 }
      );
    }

    const existingProfile = mockProfiles.find(p => p.userId === user.id);
    if (existingProfile) {
      return NextResponse.json(
        { error: 'Profile already exists' } as ProfileError,
        { status: 409 }
      );
    }

    const body = await request.json();
    const profileData = body as CreateProfileRequest;

    if (!profileData.firstName || !profileData.lastName) {
      return NextResponse.json(
        { error: 'First name and last name are required' } as ProfileError,
        { status: 400 }
      );
    }

    const newProfile: UserProfile = {
      id: mockProfiles.length + 1,
      userId: user.id,
      firstName: profileData.firstName,
      lastName: profileData.lastName,
      bio: profileData.bio,
      phone: profileData.phone,
      dateOfBirth: profileData.dateOfBirth,
      address: profileData.address,
      preferences: profileData.preferences || {
        theme: 'system',
        notifications: true,
        language: 'en'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    mockProfiles.push(newProfile);

    return NextResponse.json({
      success: true,
      message: 'Profile created successfully',
      profile: newProfile
    } as ProfileResponse);

  } catch (error) {
    console.error('Create profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' } as ProfileError,
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = getUserFromToken(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' } as ProfileError,
        { status: 401 }
      );
    }

    const profileIndex = mockProfiles.findIndex(p => p.userId === user.id);
    if (profileIndex === -1) {
      return NextResponse.json(
        { error: 'Profile not found' } as ProfileError,
        { status: 404 }
      );
    }

    const body = await request.json();
    const updateData = body as Partial<CreateProfileRequest>;

    const updatedProfile = {
      ...mockProfiles[profileIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    mockProfiles[profileIndex] = updatedProfile;

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
      profile: updatedProfile
    } as ProfileResponse);

  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' } as ProfileError,
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
