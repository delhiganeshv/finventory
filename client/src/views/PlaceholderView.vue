<script setup lang="ts">
import { useAppearance } from '../composables/useAppearance'

const { appearance, setAppearance } = useAppearance()

function changeAppearance(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  if (value === 'system' || value === 'light' || value === 'dark') setAppearance(value)
}
</script>

<template>
  <main class="container">
    <h1 class="type-headline-lg">Finventory</h1>
    <p>The client is running.</p>
    <label for="appearance" class="type-label-lg">Appearance</label>
    <select id="appearance" :value="appearance" @change="changeAppearance">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  </main>
</template>

<style scoped lang="scss">
main {
  display: grid;
  min-height: 100svh;
  place-content: center;
  gap: var(--space-md);
  text-align: center;
  overflow-wrap: anywhere;
}
h1, p { margin: 0; }
p { color: var(--on-surface-muted); }
select {
  min-height: 44px;
  min-width: 0;
  max-width: 100%;
  padding: var(--space-sm) var(--space-md);
  background-color: var(--surface);
  color: var(--on-surface);
  border: 1px solid var(--outline);
  border-radius: var(--radius-default);
  transition: background-color var(--motion-state-change) var(--motion-state-change-easing);
}
</style>
