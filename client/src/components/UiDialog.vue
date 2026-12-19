<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
const props = withDefaults(defineProps<{
  modelValue: boolean
  title: string
  titleId: string
  dismissible?: boolean
  sheet?: boolean
}>(), {
  dismissible: true
})
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()
const dialog = ref<HTMLDialogElement>()
let previousFocus: HTMLElement | null = null
watch(() => props.modelValue, async (open) => {
  await nextTick()
  if (open !== props.modelValue) return
  if (open && dialog.value && !dialog.value.open) {
    previousFocus = document.activeElement as HTMLElement | null
    dialog.value.showModal()
  }
  if (!open && dialog.value?.open) dialog.value.close()
}, {
  immediate: true
})

function cancel(event: Event) {
  if (!props.dismissible) event.preventDefault()
}

function close() {
  emit('update:modelValue', false)
  previousFocus?.focus()
}

function dismiss() {
  emit('update:modelValue', false)
}

function trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !dialog.value) return
  const controls = Array.from(dialog.value.querySelectorAll<HTMLElement>(
    'button, input, select, textarea, a[href], [tabindex]',
  )).filter((element) =>
    element.tabIndex >= 0 &&
    !element.matches(':disabled') &&
    !element.closest('[inert]') &&
    element.getClientRects().length > 0 &&
    getComputedStyle(element).visibility === 'visible',
  ).sort((first, second) => {
    const firstOrder = first.tabIndex || Infinity
    const secondOrder = second.tabIndex || Infinity
    return firstOrder - secondOrder
  })
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (!first || !last) {
    event.preventDefault()
    dialog.value.focus()
    return
  }
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>
<template>
  <dialog ref="dialog" :class="{ sheet }" :aria-labelledby="titleId" @cancel="cancel" @close="close"
    @keydown="trapFocus">
    <div v-if="sheet" class="handle" aria-hidden="true"></div>
    <button v-if="dismissible" class="close" type="button" aria-label="Close dialog"
      @click="dismiss">×</button>
    <h2 :id="titleId" class="type-headline-md">{{ title }}</h2>
    <slot />
    <footer>
      <slot name="actions" />
    </footer>
  </dialog>
</template>
<style scoped>
dialog {
  width: min(32rem, calc(100% - 2rem));
  max-height: calc(100% - 2rem);
  overflow: auto;
  padding: 24px;
  border: 1px solid var(--outline);
  border-radius: var(--radius-xl);
  background: var(--surface);
  color: var(--on-surface);
}

dialog::backdrop {
  background: rgb(0 0 0 / 50%);
}

footer {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-lg);
}

.close {
  float: right;
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--outline);
  border-radius: var(--radius-default);
  background: var(--surface);
  color: var(--on-surface);
  font-size: 1.5rem;
}

.handle {
  display: none;
  width: 40px;
  height: 4px;
  margin: 0 auto 12px;
  border-radius: var(--radius-full);
  background: var(--outline);
}

@media (max-width: 639px) {
  .handle {
    display: block;
  }
  dialog.sheet {
    position: fixed;
    inset: auto 0 0;
    width: 100%;
    max-width: 100%;
    max-height: 90%;
    margin: 0;
    padding: 16px;
    border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  }
}
</style>
