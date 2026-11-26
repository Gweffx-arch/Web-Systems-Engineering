<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useToast } from 'primevue/usetoast';
import { useUsersStore, type CreateUserDto } from '@/entities/user';
import { UserForm } from '@/features/user-form';
import { AppDialog } from '@/shared/ui';

const props = defineProps<{ id: string }>();
const router = useRouter();
const toast = useToast();
const usersStore = useUsersStore();
const { currentUser } = storeToRefs(usersStore);

onMounted(() => usersStore.fetchUser(Number(props.id)));

const close = () => router.push('/users');

const handleUpdate = async (dto: CreateUserDto) => {
  await usersStore.updateUser(Number(props.id), dto);
  toast.add({ severity: 'success', summary: 'Оновлено', detail: 'Дані користувача збережено', life: 3000 });
  close();
};
</script>

<template>
  <AppDialog :visible="true" :header="`Редагування #${id}`" @update:visible="close">
    <UserForm v-if="currentUser" :initial-user="currentUser" submit-label="Оновити" @submit="handleUpdate" @cancel="close" />
  </AppDialog>
</template>
