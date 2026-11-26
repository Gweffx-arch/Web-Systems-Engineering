import { ref, watch } from 'vue';
import { defineStore } from 'pinia';

export const useThemeStore = defineStore(
  'theme',
  () => {
    const isDark = ref(false);

    function applyTheme(dark: boolean) {
      document.documentElement.classList.toggle('app-dark', dark);
    }

    function toggleTheme() {
      isDark.value = !isDark.value;
    }

    watch(isDark, (val) => applyTheme(val), { immediate: true });

    return { isDark, toggleTheme };
  },
  { persist: true }
);
