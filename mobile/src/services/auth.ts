import api, { setAuthToken, removeAuthToken, getAuthToken } from './api';

export interface LoginData {
  email: string;
  password: string;
  deviceId?: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  deviceId?: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    avatar?: string;
  };
}

export const authService = {
  async login(data: LoginData): Promise<AuthResponse> {
    const res = await api.post('/auth/login', data);
    await setAuthToken(res.data.access_token);
    return res.data;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const res = await api.post('/auth/register', data);
    await setAuthToken(res.data.access_token);
    return res.data;
  },

  async getProfile(): Promise<AuthResponse['user']> {
    const token = await getAuthToken();
    if (!token) throw new Error('No token');
    const res = await api.get('/auth/profile');
    return res.data;
  },

  async logout(): Promise<void> {
    await removeAuthToken();
  },

  async isAuthenticated(): Promise<boolean> {
    const token = await getAuthToken();
    return !!token;
  },
};
