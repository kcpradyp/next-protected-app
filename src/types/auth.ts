export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: number;
    email: string;
    role: string;
  };
}

export interface LoginError {
  error: string;
}

export interface User {
  id: number;
  email: string;
  role: string;
  profile?: UserProfile;
}

export interface UserProfile {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  bio?: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  preferences?: {
    theme: 'light' | 'dark' | 'system';
    notifications: boolean;
    language: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfileRequest {
  firstName: string;
  lastName: string;
  bio?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  preferences?: {
    theme: 'light' | 'dark' | 'system';
    notifications: boolean;
    language: string;
  };
}

export interface UpdateProfileRequest extends Partial<CreateProfileRequest> {}

export interface ProfileResponse {
  success: boolean;
  message: string;
  profile: UserProfile;
}

export interface ProfileError {
  error: string;
}

