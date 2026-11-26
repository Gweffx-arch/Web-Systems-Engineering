<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Toast from 'primevue/toast';
import { AppHeader } from '@/widgets/app-header';

const route = useRoute();
const isAuthLayout = computed(() => route.meta.layout === 'auth');
</script>

<template>
  <Toast />
  <AppHeader v-if="!isAuthLayout" />
  <main class="container">
    <router-view />
  </main>
</template>
