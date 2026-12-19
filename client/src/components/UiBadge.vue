<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'neutral' | 'income' | 'expense' | 'warning'
}>(), {
  tone: 'neutral'
})
</script>
<template>
  <span class="badge" :class="tone">
    <slot />
  </span>
</template>
<style scoped>
.badge {
  display: inline-flex;
  gap: 4px;
  padding: 4px 8px;
  border-radius: var(--radius-full);
  background: var(--surface-subtle);
  color: var(--on-surface);
  overflow-wrap: anywhere;
}

.income {
  background: var(--income-container);
  color: var(--on-income-container);
}

.expense {
  background: var(--expense-container);
  color: var(--on-expense-container);
}

.warning {
  background: var(--warning-container);
  color: var(--on-warning-container);
}
</style>
