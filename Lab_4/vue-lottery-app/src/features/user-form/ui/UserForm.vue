<script setup lang="ts">
import { watch } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';
import type { User, CreateUserDto } from '@/entities/user';
import { AppButton, AppInput } from '@/shared/ui';

const props = defineProps<{
  initialUser?: User | null;
  submitLabel?: string;
}>();

const emit = defineEmits<{
  submit: [dto: CreateUserDto];
  cancel: [];
}>();

const schema = toTypedSchema(
  z.object({
    firstName: z.string().min(1, "Обов'язкове поле"),
    lastName: z.string().min(1, "Обов'язкове поле"),
    email: z.string().email('Некоректний email'),
    username: z.string().min(3, 'Мінімум 3 символи'),
    age: z.coerce.number().min(18, 'Мінімум 18 років').max(100),
    phone: z.string().min(5, 'Введіть телефон'),
  })
);

const { defineField, handleSubmit, errors, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    firstName: props.initialUser?.firstName || '',
    lastName: props.initialUser?.lastName || '',
    email: props.initialUser?.email || '',
    username: props.initialUser?.username || '',
    age: props.initialUser?.age || 25,
    phone: props.initialUser?.phone || '',
  },
});

watch(
  () => props.initialUser,
  (u) => {
    if (u) {
      resetForm({
        values: {
          firstName: u.firstName,
          lastName: u.lastName,
          email: u.email,
          username: u.username,
          age: u.age,
          phone: u.phone,
        },
      });
    }
  }
);

const [firstName, firstNameAttrs] = defineField('firstName');
const [lastName, lastNameAttrs] = defineField('lastName');
const [email, emailAttrs] = defineField('email');
const [username, usernameAttrs] = defineField('username');
const [age, ageAttrs] = defineField('age');
const [phone, phoneAttrs] = defineField('phone');

const onSubmit = handleSubmit((values) => {
  emit('submit', { ...values, gender: props.initialUser?.gender || 'male' });
});
</script>

<template>
  <form @submit.prevent="onSubmit">
    <AppInput v-model="firstName" v-bind="firstNameAttrs" label="Ім'я" :error="errors.firstName" />
    <AppInput v-model="lastName" v-bind="lastNameAttrs" label="Прізвище" :error="errors.lastName" />
    <AppInput v-model="email" v-bind="emailAttrs" label="Email" :error="errors.email" />
    <AppInput v-model="username" v-bind="usernameAttrs" label="Username" :error="errors.username" />
    <AppInput v-model="age" v-bind="ageAttrs" type="number" label="Вік" :error="errors.age" />
    <AppInput v-model="phone" v-bind="phoneAttrs" label="Телефон" :error="errors.phone" />

    <div class="d-flex justify-content-end gap-2 mt-3">
      <AppButton label="Скасувати" severity="secondary" outlined @click="$emit('cancel')" />
      <AppButton type="submit" :label="submitLabel || 'Зберегти'" />
    </div>
  </form>
</template>
