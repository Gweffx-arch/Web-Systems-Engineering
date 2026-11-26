<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useToast } from 'primevue/usetoast';
import { useUsersStore, type User } from '@/entities/user';
import { AppTable, AppButton, AppConfirmDialog } from '@/shared/ui';

const usersStore = useUsersStore();
const { users, isLoading } = storeToRefs(usersStore);
const router = useRouter();
const toast = useToast();

const columns = [
  { field: 'id', header: 'ID' },
  { field: 'firstName', header: "Ім'я" },
  { field: 'email', header: 'Email' },
  { field: 'username', header: 'Username' },
  { field: 'age', header: 'Вік' },
  { field: 'phone', header: 'Телефон' },
];

const confirmVisible = ref(false);
const userToDelete = ref<User | null>(null);

const askDelete = (user: User) => {
  userToDelete.value = user;
  confirmVisible.value = true;
};

const confirmDelete = async () => {
  if (!userToDelete.value) return;
  await usersStore.removeUser(userToDelete.value.id);
  toast.add({ severity: 'info', summary: 'Видалено', detail: 'Користувача видалено зі списку', life: 3000 });
  userToDelete.value = null;
};
</script>

<template>
  <AppTable :items="(users as unknown as Record<string, unknown>[])" :columns="columns" :loading="isLoading">
    <template #cell-firstName="{ row }">
      <router-link :to="`/users/${row.id}`" class="fw-semibold">
        {{ row.firstName }} {{ row.lastName }}
      </router-link>
    </template>

    <template #actions="{ row }">
      <div class="d-flex gap-2">
        <AppButton label="Деталі" size="small" severity="info" outlined @click="router.push(`/users/${row.id}`)" />
        <AppButton label="Edit" size="small" severity="secondary" outlined @click="router.push(`/users/${row.id}/edit`)" />
        <AppButton label="Delete" size="small" severity="danger" outlined @click="askDelete(row as unknown as User)" />
      </div>
    </template>
  </AppTable>

  <AppConfirmDialog
    v-model:visible="confirmVisible"
    header="Видалення користувача"
    :message="`Ви дійсно бажаєте видалити ${userToDelete?.firstName || ''} ${userToDelete?.lastName || ''}?`"
    @confirm="confirmDelete"
  />
</template>
