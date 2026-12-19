<script setup lang="ts">
withDefaults(defineProps<{
  kind: 'loading' | 'empty' | 'success' | 'error' | 'offline'
  title: string
  message?: string
}>(), {})
</script>
<template>
  <section class="state" :class="kind"
    :role="kind === 'error' || kind === 'offline' ? 'alert' : 'status'">
    <strong>{{ title }}</strong>
    <span v-if="kind === 'loading'" class="skeleton" aria-hidden="true"></span>
    <p v-if="message">{{ message }}</p>
    <slot />
  </section>
</template>
<style scoped>
.state {
  padding: 16px;
  border: 1px solid var(--outline);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--on-surface);
}

.error {
  background: var(--expense-container);
  color: var(--on-expense-container);
}

.offline {
  background: var(--warning-container);
  color: var(--on-warning-container);
}

p {
  margin: 8px 0 0;
}

.skeleton {
  display: block;
  width: 100%;
  height: 1rem;
  margin-top: 8px;
  background: var(--surface-subtle);
  border-radius: var(--radius-sm);
}
</style>
