<script setup lang="ts">
defineProps<{
  selected?: boolean
  disabled?: boolean
}>()
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

function click(event: MouseEvent) {
  emit('click', event)
}
</script>
<template>
  <button type="button" :aria-pressed="selected || false" :disabled="disabled" :class="{ selected }"
    @click="click">
    <span v-if="selected" aria-hidden="true">✓ </span>
    <slot />
  </button>
</template>
<style scoped>
button {
  min-height: 44px;
  min-width: 44px;
  padding: 8px 16px;
  border: 1px solid var(--outline);
  border-radius: var(--radius-full);
  background: var(--surface);
  color: var(--on-surface);
  font: inherit;
}

button.selected {
  background: var(--primary-container);
  color: var(--on-primary-container);
}

button:disabled {
  opacity: .55;
}
</style>
