<script setup lang="ts">
const message = 'The client is running.'
</script>

<template>
  <main class="container">
    <h1>Finventory</h1>
    <p>{{ message }}</p>
  </main>
</template>

<style scoped lang="scss">
main {
  display: grid;
  min-height: 100svh;
  place-content: center;
  text-align: center;
  overflow-wrap: anywhere;
}

p {
  margin: 0;
  color: var(--bs-secondary-color);

  &::before {
    display: inline-block;
    width: 0.6em;
    height: 0.6em;
    margin-right: 0.5em;
    border-radius: 50%;
    background: var(--bs-success);
    content: "";
  }
}
</style>
