<script setup lang="ts">
import InputText from 'primevue/inputtext';

defineProps<{
  modelValue?: string | number;
  label?: string;
  type?: string;
  placeholder?: string;
  error?: string;
}>();

defineEmits<{
  'update:modelValue': [value: string];
  blur: [event: FocusEvent];
}>();
</script>

<template>
  <div class="app-input-field">
    <label v-if="label" class="app-input-label">{{ label }}</label>
    <InputText
      :model-value="modelValue != null ? String(modelValue) : ''"
      :type="type || 'text'"
      :placeholder="placeholder"
      :invalid="Boolean(error)"
      class="w-100"
      @update:model-value="$emit('update:modelValue', $event ?? '')"
      @blur="$emit('blur', $event)"
    />
    <small v-if="error" class="app-input-error">{{ error }}</small>
  </div>
</template>

<style scoped lang="scss">
.app-input-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 0.9rem;
}
.app-input-label {
  font-weight: 500;
  font-size: 0.9rem;
}
.app-input-error {
  color: #ef4444;
  font-size: 0.8rem;
}
.w-100 {
  width: 100%;
}
</style>
