import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { ServiceProvider } from '@/shared/api';
import type { AuthService, LoginPayload, AuthResponse } from '../api/auth.service';

const STORAGE_KEY = 'session';

export const useSessionStore = defineStore('session', () => {
  const accessToken = ref<string | null>(localStorage.getItem(`${STORAGE_KEY}:token`));
  const refreshToken = ref<string | null>(localStorage.getItem(`${STORAGE_KEY}:refreshToken`));
  const currentUser = ref<Omit<AuthResponse, 'accessToken' | 'refreshToken'> | null>(
    JSON.parse(localStorage.getItem(`${STORAGE_KEY}:user`) || 'null')
  );

  const isAuthenticated = computed(() => accessToken.value !== null);
  const service = () => ServiceProvider.get<AuthService>('auth');

  function setSession(data: AuthResponse) {
    accessToken.value = data.accessToken;
    refreshToken.value = data.refreshToken;
    const { accessToken: _a, refreshToken: _r, ...userProfile } = data;
    currentUser.value = userProfile;

    localStorage.setItem(`${STORAGE_KEY}:token`, data.accessToken);
    localStorage.setItem(`${STORAGE_KEY}:refreshToken`, data.refreshToken);
    localStorage.setItem(`${STORAGE_KEY}:user`, JSON.stringify(userProfile));
  }

  function clearSession() {
    accessToken.value = null;
    refreshToken.value = null;
    currentUser.value = null;

    localStorage.removeItem(`${STORAGE_KEY}:token`);
    localStorage.removeItem(`${STORAGE_KEY}:refreshToken`);
    localStorage.removeItem(`${STORAGE_KEY}:user`);
  }

  async function login(payload: LoginPayload) {
    const res = await service().login(payload);
    setSession(res);
  }

  return { accessToken, refreshToken, currentUser, isAuthenticated, setSession, clearSession, login };
});
