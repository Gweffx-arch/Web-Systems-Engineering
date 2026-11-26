<script setup lang="ts">
import { AppButton } from '@/shared/ui';
</script>

<template>
  <div class="card-box">
    <h1 class="mb-3">Про проєкт vue-lottery-app (FSD Edition)</h1>
    <p>
      Вебзастосунок для керування учасниками розіграшу з використанням архітектури Feature-Sliced Design,
      Pinia, PrimeVue та зовнішнього REST API DummyJSON.
    </p>
    <ul>
      <li>Архітектура Feature-Sliced Design (app, pages, widgets, features, entities, shared)</li>
      <li>Централізований стан Pinia (setup stores, storeToRefs, persistedstate)</li>
      <li>UI-обгортки shared/ui над PrimeVue + VeeValidate / Zod</li>
      <li>Repository Pattern та JWT-авторизація</li>
    </ul>
    <router-link to="/users">
      <AppButton label="Перейти до користувачів" class="mt-2" />
    </router-link>
  </div>
</template>
