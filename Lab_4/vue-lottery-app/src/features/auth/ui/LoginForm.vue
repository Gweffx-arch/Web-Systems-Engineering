<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';
import { useToast } from 'primevue/usetoast';
import { useSessionStore } from '@/entities/session';
import { AppButton, AppInput } from '@/shared/ui';

const sessionStore = useSessionStore();
const router = useRouter();
const route = useRoute();
const toast = useToast();
const isSubmitting = ref(false);

const schema = toTypedSchema(
  z.object({
    username: z.string().min(1, 'Введіть логін'),
    password: z.string().min(4, 'Мінімум 4 символи'),
  })
);

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
  initialValues: { username: '', password: '' },
});

const [username, usernameAttrs] = defineField('username');
const [password, passwordAttrs] = defineField('password');

const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true;
  try {
    await sessionStore.login(values);
    toast.add({ severity: 'success', summary: 'Успішний вхід', detail: `Вітаємо, ${values.username}!`, life: 3000 });
    const redirect = (route.query.redirect as string) || '/users';
    router.push(redirect);
  } catch (e) {
    toast.add({ severity: 'error', summary: 'Помилка авторизації', detail: (e as Error).message, life: 4000 });
  } finally {
    isSubmitting.value = false;
  }
});
</script>

<template>
  <form @submit.prevent="onSubmit">
    <AppInput v-model="username" v-bind="usernameAttrs" label="Логін (emilys)" :error="errors.username" />
    <AppInput v-model="password" v-bind="passwordAttrs" type="password" label="Пароль (emilyspass)" :error="errors.password" />
    <AppButton type="submit" label="Увійти" :loading="isSubmitting" class="w-100 mt-2" />
  </form>
</template>
