<template>
  <button class="icon-button" type="button" :aria-label="label" :title="label" @click="toggle">
    <svg v-if="dark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z" />
    </svg>
  </button>
</template>

<script>
export default {
  name: 'ThemeToggle',
  data() {
    return { dark: document.documentElement.dataset.theme === 'dark' }
  },
  computed: {
    label() {
      return this.dark ? 'Switch to light mode' : 'Switch to dark mode'
    },
  },
  mounted() {
    this.systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    if (!document.documentElement.hasAttribute('data-theme')) {
      this.followSystem()
      this.systemTheme.addEventListener('change', this.followSystem)
    }
  },
  beforeDestroy() {
    this.systemTheme.removeEventListener('change', this.followSystem)
  },
  methods: {
    followSystem() {
      this.dark = this.systemTheme.matches
      document.documentElement.classList.toggle('system-dark', this.dark)
    },
    toggle() {
      this.systemTheme.removeEventListener('change', this.followSystem)
      this.dark = !this.dark
      const theme = this.dark ? 'dark' : 'light'
      document.documentElement.dataset.theme = theme
      try {
        localStorage.setItem('theme', theme)
      } catch {
        // Keep the selection for this page when storage is disabled.
      }
    },
  },
}
</script>

<style scoped>
button {
  background: var(--tint);
}
button:hover {
  box-shadow: inset 0 0 0 1px var(--accent);
}
</style>
