// Run before the first stylesheet paints, under the existing same-origin CSP.
(() => {
  let savedAppearance
  try {
    savedAppearance = localStorage.getItem('finventory.appearance')
  } catch {
    // Storage can be disabled; System remains the default.
  }
  const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  document.documentElement.dataset.bsTheme = savedAppearance === 'light' || savedAppearance === 'dark'
    ? savedAppearance
    : systemDark ? 'dark' : 'light'
})()
