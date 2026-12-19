<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  id: string
  label: string
  modelValue: string
  kind?: 'text' | 'date' | 'amount' | 'select'
  required?: boolean
  disabled?: boolean
  hint?: string
  error?: string
}>(), {
  kind: 'text'
})
const describedBy = computed(() => [
  props.kind === 'amount' && `${props.id}-currency`,
  props.hint && `${props.id}-hint`,
  props.error && `${props.id}-error`,
].filter(Boolean).join(' ') || undefined)
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function update(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }} <span v-if="required">(required)</span></label>
    <div class="control" :class="{ invalid: error }">
      <span v-if="kind === 'amount'" aria-hidden="true">₹</span>
      <span v-if="kind === 'amount'" :id="`${id}-currency`" hidden>Indian rupees</span>
      <select v-if="kind === 'select'" :id="id" :value="modelValue" :required="required"
        :disabled="disabled" :aria-invalid="!!error" :aria-describedby="describedBy" @change="update">
        <slot />
      </select>
      <input v-else :id="id" :type="kind === 'date' ? 'date' : 'text'"
        :inputmode="kind === 'amount' ? 'decimal' : undefined" :value="modelValue"
        :required="required" :disabled="disabled" :aria-invalid="!!error"
        :aria-describedby="describedBy" @input="update">
    </div>
    <small v-if="hint" :id="`${id}-hint`">{{ hint }}</small>
    <small v-if="error" :id="`${id}-error`" class="error" role="alert">{{ error }}</small>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: var(--space-xs);
  min-width: 0;
}

.control {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--outline);
  border-radius: var(--radius-default);
  background: var(--surface);
}

input,
select {
  width: 100%;
  min-width: 44px;
  min-height: 44px;
  border: 0;
  background: transparent;
  color: var(--on-surface);
  font: inherit;
  font-variant-numeric: tabular-nums;
}

input:disabled,
select:disabled {
  opacity: .55;
  cursor: not-allowed;
}

.error {
  color: var(--destructive);
}

.invalid {
  border-color: var(--destructive);
}
</style>
