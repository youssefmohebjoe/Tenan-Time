import { apiClient } from './client';
import type { AuthUser } from '../context/AuthContext';

export interface RegisterPayload {
  tenantSlug?: string;
  tenantName?: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber?: string;
}

export interface RegisterResponse {
  message: string;
  data: {
    userId: string;
    tenantSlug?: string;
    otp: number;
  };
}

export interface ConfirmEmailPayload {
  email: string;
  OTP: string;
  tenantSlug?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  tenantSlug?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer' | 'System';
}

export interface LoginResponse {
  message: string;
  data: {
    user: AuthUser;
    tokens: AuthTokens;
  };
}

export const register = async (payload: RegisterPayload) => {
  const { data } = await apiClient.post<RegisterResponse>('/auth/register', payload);
  return data;
};

export const confirmEmail = async (payload: ConfirmEmailPayload) => {
  const { data } = await apiClient.patch<{ message: string }>('/auth/confirm-email', payload);
  return data;
};

export const login = async (payload: LoginPayload) => {
  const { data } = await apiClient.post<LoginResponse>('/auth/login', payload);
  return data;
};

export const adminLogin = async (payload: LoginPayload) => {
  const { data } = await apiClient.post<LoginResponse>('/auth/admin/login', payload);
  return data;
};

