<script setup lang="ts">
import { AppButton } from '@/shared/ui';
</script>

<template>
  <div class="card-box text-center">
    <h1>404</h1>
    <p>Сторінку не знайдено</p>
    <router-link to="/">
      <AppButton label="На головну" />
    </router-link>
  </div>
</template>
