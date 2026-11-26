<script setup lang="ts">
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';

export interface TableColumn {
  field: string;
  header: string;
}

defineProps<{
  items: Record<string, unknown>[];
  columns: TableColumn[];
  loading?: boolean;
}>();
</script>

<template>
  <DataTable :value="items" :loading="loading" striped-rows responsive-layout="scroll">
    <template #empty>
      <div class="text-center py-3">Даних не знайдено</div>
    </template>
    <Column v-for="col in columns" :key="col.field" :field="col.field" :header="col.header">
      <template #body="slotProps">
        <slot :name="`cell-${col.field}`" :row="slotProps.data">
          {{ slotProps.data[col.field] }}
        </slot>
      </template>
    </Column>
    <Column v-if="$slots.actions" header="Дії">
      <template #body="slotProps">
        <slot name="actions" :row="slotProps.data" />
      </template>
    </Column>
  </DataTable>
</template>
