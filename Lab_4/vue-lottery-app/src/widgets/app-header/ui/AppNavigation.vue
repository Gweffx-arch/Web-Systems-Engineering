<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useSessionStore } from '@/entities/session';
import { LogoutButton } from '@/features/auth';
import { ThemeSwitcher } from '@/features/theme-switcher';
import { AppButton } from '@/shared/ui';

const sessionStore = useSessionStore();
const { isAuthenticated } = storeToRefs(sessionStore);
</script>

<template>
  <nav class="nav-links">
    <router-link to="/" class="nav-item" active-class="active">Home</router-link>
    <router-link to="/about" class="nav-item" active-class="active">About author</router-link>
    <router-link to="/users" class="nav-item" active-class="active">Users</router-link>
    <ThemeSwitcher />
    <LogoutButton v-if="isAuthenticated" />
    <router-link v-else to="/login">
      <AppButton label="Login" size="small" />
    </router-link>
  </nav>
</template>

<style scoped lang="scss">
.nav-links {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.nav-item {
  text-decoration: none;
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  color: inherit;
  font-weight: 500;
}
.nav-item.active {
  background: #10b981;
  color: #fff;
}
</style>
