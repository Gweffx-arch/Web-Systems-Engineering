<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useUsersStore } from '@/entities/user';
import { AppButton } from '@/shared/ui';

const props = defineProps<{ id: string }>();
const router = useRouter();
const usersStore = useUsersStore();
const { currentUser, isLoading, error } = storeToRefs(usersStore);

onMounted(() => usersStore.fetchUser(Number(props.id)));
</script>

<template>
  <div class="card-box">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="m-0">Профіль користувача #{{ id }}</h2>
      <AppButton label="← Назад" severity="secondary" size="small" outlined @click="router.back()" />
    </div>

    <div v-if="isLoading">Завантаження...</div>
    <div v-else-if="error" class="text-danger">{{ error }}</div>
    <div v-else-if="currentUser" class="d-flex gap-4 align-items-center flex-wrap">
      <img
        :src="currentUser.image || 'https://dummyjson.com/icon/emilys/128'"
        alt="avatar"
        width="110"
        height="110"
        style="border-radius: 50%; object-fit: cover;"
      />
      <div>
        <h3>{{ currentUser.firstName }} {{ currentUser.lastName }}</h3>
        <p>@{{ currentUser.username }}</p>
        <p><strong>Email:</strong> {{ currentUser.email }}</p>
        <p><strong>Телефон:</strong> {{ currentUser.phone }}</p>
        <p><strong>Вік:</strong> {{ currentUser.age }} | <strong>Стать:</strong> {{ currentUser.gender }}</p>
        <AppButton label="Редагувати" size="small" @click="router.push(`/users/${currentUser.id}/edit`)" />
      </div>
    </div>
  </div>
</template>
