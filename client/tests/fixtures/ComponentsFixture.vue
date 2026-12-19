<script setup lang="ts">
import { ref } from 'vue'
import UiBadge from '../../src/components/UiBadge.vue'
import UiButton from '../../src/components/UiButton.vue'
import UiCard from '../../src/components/UiCard.vue'
import UiChip from '../../src/components/UiChip.vue'
import UiDialog from '../../src/components/UiDialog.vue'
import UiField from '../../src/components/UiField.vue'
import UiState from '../../src/components/UiState.vue'
import { useAppearance } from '../../src/composables/useAppearance'

useAppearance()

const description = ref('')
const amount = ref('12458900.00')
const date = ref('2026-12-19')
const account = ref('cash')
const selected = ref(false)
const confirmationOpen = ref(false)
const unsavedOpen = ref(false)
const deleted = ref(false)
const retries = ref(0)

function toggleIncome() {
  selected.value = !selected.value
}

function openConfirmation() {
  confirmationOpen.value = true
}

function cancelConfirmation() {
  confirmationOpen.value = false
}

function confirmDeletion() {
  deleted.value = true
  confirmationOpen.value = false
}

function openUnsaved() {
  unsavedOpen.value = true
}

function closeUnsaved() {
  unsavedOpen.value = false
}

function retry() {
  retries.value += 1
}
</script>

<template>
  <main class="container component-fixture">
    <h1 class="type-headline-lg">Component verification</h1>
    <section aria-labelledby="controls-heading">
      <h2 id="controls-heading" class="type-headline-md">Controls</h2>
      <div class="fixture-row">
        <UiButton>Save entry</UiButton>
        <UiButton><span aria-hidden="true">+</span> Add entry</UiButton>
        <UiButton variant="secondary">Edit entry</UiButton>
        <UiButton variant="tertiary">Details</UiButton>
        <UiButton variant="destructive">Remove</UiButton>
        <UiButton variant="secondary" label="Refresh">
          <span aria-hidden="true">↻</span>
        </UiButton>
        <UiButton disabled>Unavailable</UiButton>
        <UiButton loading>Processing</UiButton>
      </div>
      <UiField id="description" v-model="description" label="Description" required error="Required description" hint="Use a short label." />
      <UiField id="amount" v-model="amount" label="Amount" kind="amount" />
      <UiField id="date" v-model="date" label="Date" kind="date" />
      <UiField id="account" v-model="account" label="Account" kind="select">
        <option value="cash">Cash</option>
        <option value="wallet">Wallet</option>
      </UiField>
      <UiField id="disabled" model-value="Read only" label="Unavailable field" disabled />
    </section>

    <section aria-labelledby="card-heading">
      <h2 id="card-heading" class="type-headline-md">Cards and filters</h2>
      <UiCard>
        <p>Sample balance</p>
        <p class="numeric type-display-lg-mobile">₹1,24,58,900.00</p>
        <UiBadge tone="income"><span aria-hidden="true">↑</span> Income</UiBadge>
      </UiCard>
      <UiCard interactive>Account details</UiCard>
      <div class="fixture-row">
        <UiBadge tone="expense"><span aria-hidden="true">↓</span> Expense</UiBadge>
        <UiBadge tone="warning"><span aria-hidden="true">!</span> Reconciliation required</UiBadge>
        <UiChip :selected="selected" @click="toggleIncome">Income only</UiChip>
        <UiChip disabled>Unavailable filter</UiChip>
      </div>
    </section>

    <section aria-labelledby="states-heading">
      <h2 id="states-heading" class="type-headline-md">Application states</h2>
      <UiState kind="loading" title="Loading entries" />
      <UiState kind="empty" title="No entries" message="Use Save entry to begin." />
      <UiState kind="success" title="Entry saved" />
      <UiState kind="error" title="Unable to load" message="Try again.">
        <UiButton variant="secondary" @click="retry">Retry</UiButton>
        <p>Retries: {{ retries }}</p>
      </UiState>
      <UiState kind="offline" title="You are offline" message="Connect to continue." />
      <UiButton variant="destructive" @click="openConfirmation">Open confirmation</UiButton>
      <UiButton variant="secondary" @click="openUnsaved">Leave form</UiButton>
      <UiState v-if="deleted" kind="success" title="Entry deleted" />
    </section>

    <UiDialog v-model="confirmationOpen" title="Delete entry?" title-id="delete-title" sheet>
      <p>The synthetic entry will be permanently deleted.</p>
      <template #actions>
        <UiButton variant="secondary" @click="cancelConfirmation">Keep entry</UiButton>
        <UiButton variant="destructive" @click="confirmDeletion">Delete entry</UiButton>
      </template>
    </UiDialog>

    <UiDialog v-model="unsavedOpen" title="Unsaved changes" title-id="unsaved-title" :dismissible="false">
      <p>Discard the synthetic draft?</p>
      <template #actions>
        <UiButton variant="secondary" @click="closeUnsaved">Continue editing</UiButton>
        <UiButton variant="destructive" @click="closeUnsaved">Discard changes</UiButton>
        <button type="button" tabindex="-1">Programmatic focus target</button>
      </template>
    </UiDialog>
  </main>
</template>

<style scoped lang="scss">
.component-fixture, .component-fixture section {
  display: grid;
  gap: var(--space-lg);
  min-width: 0;
}
.component-fixture {
  padding-block: var(--space-lg);
}
.fixture-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
p { margin: 0; }
</style>
