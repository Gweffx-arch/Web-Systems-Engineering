<script setup lang="ts">
import Dialog from 'primevue/dialog';
import AppButton from '../AppButton/AppButton.vue';

defineProps<{
  visible: boolean;
  header?: string;
  message: string;
}>();

const emit = defineEmits<{
  'update:visible': [value: boolean];
  confirm: [];
}>();

const close = () => emit('update:visible', false);
const onConfirm = () => {
  emit('confirm');
  close();
};
</script>

<template>
  <Dialog
    :visible="visible"
    modal
    :header="header || 'Підтвердження'"
    :style="{ width: '400px' }"
    @update:visible="$emit('update:visible', $event)"
  >
    <p class="m-0">{{ message }}</p>
    <template #footer>
      <AppButton label="Скасувати" severity="secondary" outlined @click="close" />
      <AppButton label="Підтвердити" severity="danger" @click="onConfirm" />
    </template>
  </Dialog>
</template>
