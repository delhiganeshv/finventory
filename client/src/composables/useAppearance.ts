import { computed, onScopeDispose, ref, watchEffect } from 'vue'

export type Appearance = 'light' | 'dark' | 'system'
const storageKey = 'finventory.appearance'

function readAppearance(): Appearance {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Appearance remains usable when browser storage is unavailable.
  }
  return 'system'
}

export function useAppearance() {
  const appearance = ref<Appearance>(readAppearance())
  const media = window.matchMedia?.('(prefers-color-scheme: dark)')
  const systemDark = ref(media?.matches ?? false)
  const resolvedAppearance = computed(() =>
    appearance.value === 'system' ? (systemDark.value ? 'dark' : 'light') : appearance.value,
  )

  function updateSystem(event: MediaQueryListEvent) {
    systemDark.value = event.matches
  }

  media?.addEventListener('change', updateSystem)
  onScopeDispose(() => media?.removeEventListener('change', updateSystem))

  watchEffect(() => {
    document.documentElement.dataset.bsTheme = resolvedAppearance.value
  })

  function setAppearance(value: Appearance) {
    appearance.value = value
    try {
      localStorage.setItem(storageKey, value)
    } catch {
      // Keep the current selection in memory for this visit.
    }
  }

  return { appearance: computed(() => appearance.value), resolvedAppearance, setAppearance }
}
