<script setup lang="ts">
defineProps<{
  interactive?: boolean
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
  <button v-if="interactive" type="button" class="card interactive" :disabled="disabled"
    @click="click">
    <slot />
  </button>
  <div v-else class="card">
    <slot />
  </div>
</template>
<style scoped>
.card {
  display: block;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--divider);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--on-surface);
  overflow-wrap: anywhere;
  text-align: left;
}

.interactive {
  min-height: 44px;
  border-color: var(--outline);
  cursor: pointer;
  font: inherit;
}

.interactive:hover:not(:disabled) {
  background: var(--surface-subtle);
}

.interactive:disabled {
  opacity: .55;
}
</style>
