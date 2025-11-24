// Backend API Request Types
export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  mobile?: string;
}

export interface PasswordResetRequest {
  usernameOrEmail: string;
}

export interface PasswordUpdateRequest {
  token?: string;
  usernameOrEmail?: string;
  otp?: string;
  newPassword: string;
}

// Backend API Response Types
export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  user: MemberResponse;
}

export interface MemberResponse {
  memberId: number;
  username: string;
  email: string;
  name?: string;
  mobile?: string;
  aadharNo?: string;
  address?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
}

// Error Response Type
export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  errorId: string;
}

// Legacy types for compatibility with current UI
export interface User {
  id: number;
  username: string;
  email: string;
  name?: string;
  mobile?: string;
  roles?: string[];
}