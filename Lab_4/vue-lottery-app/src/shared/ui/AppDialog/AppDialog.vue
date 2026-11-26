<script setup lang="ts">
import Dialog from 'primevue/dialog';

defineProps<{
  visible: boolean;
  header?: string;
  width?: string;
}>();

defineEmits<{
  'update:visible': [value: boolean];
}>();
</script>

<template>
  <Dialog
    :visible="visible"
    modal
    :header="header"
    :style="{ width: width || '460px' }"
    @update:visible="$emit('update:visible', $event)"
  >
    <slot />
  </Dialog>
</template>
