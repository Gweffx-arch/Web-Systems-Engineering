<script setup lang="ts">
import Button from 'primevue/button';

defineProps<{
  label?: string;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  severity?: 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
  size?: 'small' | 'large';
  outlined?: boolean;
}>();

defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <Button
    :label="label"
    :icon="icon"
    :loading="loading"
    :disabled="disabled"
    :type="type || 'button'"
    :severity="severity"
    :size="size"
    :outlined="outlined"
    @click="$emit('click', $event)"
  >
    <slot />
  </Button>
</template>
