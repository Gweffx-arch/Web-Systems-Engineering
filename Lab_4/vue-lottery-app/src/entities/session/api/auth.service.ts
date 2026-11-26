import { http } from '@/shared/api';

export interface LoginPayload {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    return http<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ ...payload, expiresInMins: 30 }),
    });
  }
}
