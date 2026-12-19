<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive'
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  label?: string
}>(), {
  variant: 'primary',
  type: 'button'
})
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

function click(event: MouseEvent) {
  emit('click', event)
}
</script>

<template>
  <button :type="type" :class="variant" :disabled="disabled || loading" :aria-label="label"
    :aria-busy="loading" @click="click">
    <span v-if="loading" aria-hidden="true">…</span>
    <slot />
  </button>
</template>

<style scoped>
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  min-height: 44px;
  min-width: 44px;
  padding: 8px 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-default);
  font: inherit;
  cursor: pointer;
}

.primary {
  background: var(--primary);
  color: var(--on-primary);
}

.secondary {
  background: var(--surface);
  color: var(--on-surface);
  border-color: var(--outline);
}

.tertiary {
  background: transparent;
  color: var(--primary);
  padding-inline: 12px;
}

.destructive {
  background: var(--destructive);
  color: var(--on-destructive);
}

.primary:hover:not(:disabled),
.destructive:hover:not(:disabled) {
  filter: brightness(.9);
}

.secondary:hover:not(:disabled) {
  background: var(--surface-subtle);
}

.tertiary:hover:not(:disabled) {
  background: var(--primary-container);
}

button:active:not(:disabled) {
  filter: brightness(.9);
}

button:disabled {
  opacity: .55;
  cursor: not-allowed;
}
</style>
