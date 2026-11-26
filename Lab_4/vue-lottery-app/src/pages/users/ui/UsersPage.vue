<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useToast } from 'primevue/usetoast';
import { useUsersStore, type CreateUserDto } from '@/entities/user';
import { UsersTable } from '@/widgets/users-table';
import { UserForm } from '@/features/user-form';
import { AppButton, AppInput, AppDialog } from '@/shared/ui';

const route = useRoute();
const router = useRouter();
const toast = useToast();
const usersStore = useUsersStore();
const { total, error } = storeToRefs(usersStore);

const limit = 10;
const searchQuery = ref((route.query.q as string) || '');
const showCreateModal = ref(false);

const currentPage = computed(() => Math.max(1, Number(route.query.page) || 1));
const totalPages = computed(() => Math.ceil(total.value / limit));

const load = () => {
  usersStore.fetchUsers({
    limit,
    skip: (currentPage.value - 1) * limit,
    query: searchQuery.value.trim() || undefined,
  });
};

onMounted(load);
watch(() => [route.query.page, route.query.q], load);

let timer: ReturnType<typeof setTimeout>;
const onSearch = (val: string) => {
  searchQuery.value = val;
  clearTimeout(timer);
  timer = setTimeout(() => {
    router.push({ query: { ...route.query, q: val || undefined, page: '1' } });
  }, 400);
};

const changePage = (page: number) => {
  router.push({ query: { ...route.query, page: String(page) } });
};

const handleCreate = async (dto: CreateUserDto) => {
  await usersStore.createUser(dto);
  showCreateModal.value = false;
  toast.add({ severity: 'success', summary: 'Створено', detail: `Користувача ${dto.firstName} додано`, life: 3000 });
};
</script>

<template>
  <div class="card-box">
    <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
      <h2 class="m-0">Користувачі</h2>
      <AppButton label="+ Додати юзера" @click="showCreateModal = true" />
    </div>

    <AppInput :model-value="searchQuery" placeholder="Пошук користувачів..." @update:model-value="onSearch" />

    <div v-if="error" class="text-danger mb-2">{{ error }}</div>

    <UsersTable />

    <div v-if="totalPages > 1" class="d-flex justify-content-center align-items-center gap-3 mt-3">
      <AppButton label="← Попередня" size="small" outlined :disabled="currentPage <= 1" @click="changePage(currentPage - 1)" />
      <span>Сторінка <strong>{{ currentPage }}</strong> з <strong>{{ totalPages }}</strong></span>
      <AppButton label="Наступна →" size="small" outlined :disabled="currentPage >= totalPages" @click="changePage(currentPage + 1)" />
    </div>

    <AppDialog v-model:visible="showCreateModal" header="Новий користувач">
      <UserForm submit-label="Створити" @submit="handleCreate" @cancel="showCreateModal = false" />
    </AppDialog>

    <router-view />
  </div>
</template>
