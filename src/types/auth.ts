export interface LoginFormData {
  email: string;
  password: string;
}

export interface LoginValidationErrors {
  email?: string;
  password?: string;
}

export interface RegisterFormData extends LoginFormData {
  name: string;
  confirmPassword: string;
  venueManager: boolean;
}

export interface RegisterValidationErrors extends LoginValidationErrors {
  name?: string;
  confirmPassword?: string;
}

// API for authentication and user management
export interface Avatar {
  url: string;
  alt: string;
}

export interface UserVerificationRequirement {
  verified: boolean;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  name: string;
  email: string;
  avatar?: Avatar;
  venueManager?: boolean;
  bio?: string | null;
}

// Response structure for login API
export interface LoginResponse {
  accessToken: string;
  name: string;
  email: string;
  avatar?: Avatar;
  venueManager: boolean;
}

//Request function for login API
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  venueManager: boolean;
}

export interface UpdatedAvatarData {
  avatar: Avatar;
}
