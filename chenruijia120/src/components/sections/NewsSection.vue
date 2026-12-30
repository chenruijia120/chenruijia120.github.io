<template>
  <section aria-labelledby="news-title">
    <h2 id="news-title">News</h2>
    <ul id="news" ref="list" role="list">
      <li v-for="(item, index) in visibleNews" :key="item.date" :tabindex="index === previewCount ? -1 : null">
        <time :datetime="item.date">{{ formatDate(item.date) }}</time>
        <p>
          <template v-for="(part, i) in item.parts">
            <a
              v-if="part.href"
              :key="i"
              :href="part.href"
              target="_blank"
              rel="noopener noreferrer"
              v-text="part.text"
            ></a>
            <span v-else :key="i">{{ part }}</span>
          </template>
        </p>
      </li>
    </ul>
    <button
      v-if="newsCount > previewCount"
      ref="toggle"
      type="button"
      aria-controls="news"
      :aria-expanded="String(expanded)"
      @click="toggleNews"
    >
      {{ expanded ? 'Show less' : 'Show all news' }}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
  </section>
</template>

<script>
import news from '@/data/news'

const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export default {
  name: 'NewsSection',
  data: () => ({ expanded: false, previewCount: 3, newsCount: news.length }),
  computed: {
    visibleNews() {
      return this.expanded ? news : news.slice(0, this.previewCount)
    },
  },
  methods: {
    async toggleNews() {
      this.expanded = !this.expanded
      await this.$nextTick()
      const target = this.expanded ? this.$refs.list.children[this.previewCount] : this.$refs.toggle
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: this.expanded ? 'start' : 'nearest' })
    },
    formatDate(date) {
      return formatter.format(new Date(date))
    },
  },
}
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}
li {
  display: grid;
  grid-template-columns: 8.5rem 1fr;
  align-items: baseline;
}

li + li {
  margin-top: 1rem;
}

time {
  font-size: 0.925rem;
  color: var(--accent);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

button {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.8rem;
  min-height: 2.5rem;
  font-weight: 600;
  font-size: 0.95rem;
}

button:hover {
  text-decoration: underline;
}
button[aria-expanded='true'] svg {
  transform: rotate(180deg);
}

@media (max-width: 40rem) {
  li {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>
