<template>
  <header @keydown.esc="closeMenu" @focusout="onFocusOut">
    <div class="container">
      <button
        ref="menu"
        type="button"
        class="menu icon-button"
        aria-controls="navigation"
        :aria-expanded="String(open)"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path :d="open ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'" />
        </svg>
      </button>
      <nav id="navigation" aria-label="Main" :class="{ open }" @click="open = false">
        <a
          v-for="(label, id) in sections"
          :key="id"
          :href="'#' + id"
          :aria-current="active === id ? 'location' : null"
        >
          {{ label }}
        </a>
        <a
          href="https://drive.google.com/file/d/1a8mV8ntZzEHoXsRal8r_m023pGHoJWkt/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
        </a>
      </nav>
      <ThemeToggle />
    </div>
    <a v-if="active !== 'home'" class="back icon-button" href="#home" aria-label="Back to top">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11l7-7 7 7M12 4v16" /></svg>
    </a>
  </header>
</template>

<script>
import ThemeToggle from './ThemeToggle.vue'

export default {
  name: 'SiteHeader',
  components: { ThemeToggle },
  data() {
    return {
      open: false,
      active: 'home',
      sections: {
        home: 'Home',
        pubSection: 'Publications',
        internshipSection: 'Internships',
        experiencesSection: 'Research',
        servicesSection: 'Services & Teaching',
      },
    }
  },
  mounted() {
    this.targets = Object.keys(this.sections).map((id) => document.getElementById(id))
    this.updateActive()
    window.addEventListener('scroll', this.updateActive, { passive: true })
    window.addEventListener('resize', this.updateActive)
    window.addEventListener('hashchange', this.updateActive)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.updateActive)
    window.removeEventListener('resize', this.updateActive)
    window.removeEventListener('hashchange', this.updateActive)
  },
  methods: {
    updateActive() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const header = this.$el.offsetHeight
      if (bottom) {
        // Several short sections can share the same scroll position near the end.
        const target = this.targets.find((el) => '#' + el.id === location.hash)
        this.active = target && target.getBoundingClientRect().top >= header ? target.id : 'servicesSection'
        return
      }
      const current = this.targets.filter((el) => el.getBoundingClientRect().top <= header + 48)
      this.active = current.length ? current[current.length - 1].id : 'home'
    },
    closeMenu() {
      if (this.open) {
        this.open = false
        this.$refs.menu.focus()
      }
    },
    onFocusOut(event) {
      if (!this.$el.contains(event.relatedTarget)) this.open = false
    },
  },
}
</script>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--background);
  border-bottom: 1px solid var(--line);
}

.container,
nav,
nav a {
  display: flex;
  align-items: center;
}

.container {
  justify-content: space-between;
  gap: clamp(1rem, 3vw, 2.25rem);
  height: var(--header-height);
}

a {
  text-decoration: none;
}

nav {
  gap: clamp(1rem, 2.4vw, 2rem);
  height: 100%;
}

nav a {
  gap: 0.2rem;
  height: 100%;
  color: var(--text);
  font-size: 0.95rem;
  font-weight: 500;
}

nav svg {
  width: 0.95rem;
}

nav a:hover,
nav a[aria-current] {
  color: var(--accent);
}

nav a[aria-current] {
  box-shadow: inset 0 -2px var(--accent);
}

nav a:focus-visible {
  outline-offset: -2px;
}

.back {
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  border: 1px solid var(--line);
  background: var(--background);
}

.menu {
  display: none;
}

@media (max-width: 75rem) {
  .back {
    display: none;
  }
}

@media (max-width: 55rem) {
  .container {
    gap: 0.5rem;
  }
  .menu {
    display: grid;
  }
  nav {
    display: none;
    position: absolute;
    top: 100%;
    inset-inline: 0;
    height: auto;
    max-height: calc(100dvh - var(--header-height));
    overflow: auto;
    background: var(--background);
    border-block: 1px solid var(--line);
    padding: 0.5rem 5%;
  }
  nav.open {
    display: block;
  }
  nav a {
    padding: 0.65rem 0;
    height: auto;
  }
  nav a[aria-current] {
    box-shadow: none;
    font-weight: 700;
  }
}

@media (forced-colors: active) {
  nav a[aria-current] {
    text-decoration: underline;
  }
}
</style>
