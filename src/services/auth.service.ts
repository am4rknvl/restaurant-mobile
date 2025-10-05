import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { User, AuthTokens } from '../types';
import * as SecureStore from 'expo-secure-store';

export interface RequestOTPPayload {
  phone: string;
}

export interface VerifyOTPPayload {
  phone: string;
  otp: string;
}

export interface SignUpPayload {
  phone: string;
  name: string;
  email?: string;
  password: string;
}

export interface SignInPayload {
  phone: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  async requestOTP(payload: RequestOTPPayload): Promise<{ message: string }> {
    return apiService.post(ENDPOINTS.AUTH.REQUEST_OTP, payload);
  }

  async verifyOTP(payload: VerifyOTPPayload): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>(
      ENDPOINTS.AUTH.VERIFY_OTP,
      payload
    );
    await this.saveTokens(response.accessToken, response.refreshToken);
    return response;
  }

  async signUp(payload: SignUpPayload): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>(
      ENDPOINTS.AUTH.SIGNUP,
      payload
    );
    await this.saveTokens(response.accessToken, response.refreshToken);
    return response;
  }

  async signIn(payload: SignInPayload): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>(
      ENDPOINTS.AUTH.SIGNIN,
      payload
    );
    await this.saveTokens(response.accessToken, response.refreshToken);
    return response;
  }

  async logout(): Promise<void> {
    try {
      await apiService.post(ENDPOINTS.AUTH.LOGOUT);
    } finally {
      await this.clearTokens();
    }
  }

  async refreshToken(): Promise<AuthTokens> {
    const refreshToken = await SecureStore.getItemAsync('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiService.post<AuthTokens>(
      ENDPOINTS.AUTH.REFRESH,
      { refreshToken }
    );
    await this.saveTokens(response.accessToken, response.refreshToken);
    return response;
  }

  private async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    await SecureStore.setItemAsync('accessToken', accessToken);
    await SecureStore.setItemAsync('refreshToken', refreshToken);
  }

  private async clearTokens(): Promise<void> {
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
  }

  async getAccessToken(): Promise<string | null> {
    return await SecureStore.getItemAsync('accessToken');
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this.getAccessToken();
    return !!token;
  }
}

export const authService = new AuthService();
