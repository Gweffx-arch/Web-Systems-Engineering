<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { AppButton } from '@/shared/ui';
import { useThemeStore } from '../model/theme.store';

const themeStore = useThemeStore();
const { isDark } = storeToRefs(themeStore);
</script>

<template>
  <AppButton
    :label="isDark ? '☀️ Світла' : '🌙 Темна'"
    severity="secondary"
    size="small"
    outlined
    @click="themeStore.toggleTheme()"
  />
</template>
