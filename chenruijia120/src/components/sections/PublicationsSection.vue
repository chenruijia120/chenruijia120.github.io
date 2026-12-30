<template>
  <section aria-labelledby="publications-title">
    <h2 id="publications-title">Publications</h2>
    <div class="filters" role="group" aria-label="Filter publications">
      <button
        v-for="(label, tag) in filters"
        :key="tag"
        type="button"
        :aria-pressed="String(filter === tag)"
        @click="filter = tag"
      >
        {{ label }}
      </button>
    </div>
    <p class="legend">
      * Equal contribution &nbsp; † Mentoring role
      <!-- <span aria-live="polite">{{ results.length }} publications</span> -->
    </p>
    <article v-for="paper in results" :key="paper.title">
      <button
        type="button"
        class="figure"
        aria-haspopup="dialog"
        :aria-label="'Enlarge figure for ' + paper.title"
        @click="preview(paper)"
      >
        <img :src="paper.image" :alt="paper.alt" :width="paper.width" :height="paper.height" loading="lazy" />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10" cy="10" r="6" />
          <path d="m15 15 6 6M7 10h6m-3-3v6" />
        </svg>
      </button>
      <div>
        <h3>{{ paper.title }}</h3>
        <p class="venue">
          <strong v-if="paper.award">{{ paper.award }} ·</strong>
          {{ paper.venue }}
        </p>
        <p class="authors">
          <span
            v-for="(part, i) in paper.authors.split(/(Ruijia Chen)/)"
            :key="i"
            :class="{ highlighted: part === 'Ruijia Chen' }"
            v-text="part"
          ></span>
        </p>
        <p>{{ paper.summary }}</p>
        <div class="resources">
          <a
            v-for="(url, label) in paper.links"
            :key="label"
            :href="url"
            :aria-label="label + ' – ' + paper.title"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ label }}
          </a>
        </div>
      </div>
    </article>
    <dialog
      ref="dialog"
      aria-labelledby="preview-title"
      aria-describedby="figure-description"
      @click.self="$refs.dialog.close()"
      @close="selected = null"
    >
      <figure v-if="selected">
        <div class="preview-header">
          <h3 id="preview-title">{{ selected.title }}</h3>
          <button class="icon-button" type="button" aria-label="Close preview" @click="$refs.dialog.close()">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
          </button>
        </div>
        <img :src="selected.image" alt="" />
        <figcaption id="figure-description">{{ selected.alt }}</figcaption>
      </figure>
    </dialog>
  </section>
</template>

<script>
import publications from '@/data/publications'

export default {
  name: 'PublicationsSection',
  data() {
    return {
      filter: 'all',
      filters: {
        all: 'All publications',
        full: 'Full papers',
        posters: 'Posters',
        mr: 'Mixed Reality',
        a11y: 'Accessibility',
        perception: 'User Perception',
        gaze: 'Eye Tracking',
      },
      selected: null,
    }
  },
  computed: {
    results() {
      return publications.filter((paper) => this.filter === 'all' || paper.tags.includes(this.filter))
    },
  },
  methods: {
    async preview(paper) {
      this.selected = paper
      await this.$nextTick()
      this.$refs.dialog.showModal()
      this.$refs.dialog.scrollTop = 0
    },
  },
}
</script>

<style scoped>
.filters,
.resources,
.legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filters button {
  padding: 0.4rem 0.85rem;
  color: var(--text);
  border: 1px solid var(--control-border);
  border-radius: 0.5rem;
  font-size: 0.925rem;
  font-weight: 500;
}

.filters button:hover {
  background: var(--tint);
}

.filters button[aria-pressed='true'] {
  color: var(--background);
  background: var(--accent);
  border-color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.legend {
  justify-content: space-between;
  margin-top: 1rem;
  font-size: 0.9rem;
  color: var(--muted);
}

article {
  display: grid;
  grid-template-columns: 29% 1fr;
  gap: 2rem;
  align-items: start;
  padding-top: 2rem;
}

article + article {
  border-top: 1px solid var(--line);
  margin-top: 2rem;
}

.figure {
  position: relative;
  cursor: zoom-in;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  overflow: hidden;
}

img {
  display: block;
  width: 100%;
  height: auto;
  background: white;
}

.figure svg {
  position: absolute;
  bottom: 0.4rem;
  right: 0.4rem;
  padding: 0.25rem;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 0.4rem;
  background: var(--background);
}

.figure:hover {
  border-color: var(--accent);
}

.venue,
.authors {
  font-size: 0.93rem;
  line-height: 1.55;
  margin-top: 0.45rem;
}

.venue {
  color: var(--accent);
  font-weight: 500;
}
.authors {
  color: var(--muted);
  margin-bottom: 0.6rem;
}
.highlighted {
  color: var(--heading);
  text-decoration: underline;
  font-weight: 600;
}
.resources {
  margin-top: 0.5rem;
  gap: 1rem;
  font-size: 0.95rem;
  font-weight: 600;
}

dialog {
  width: min(90vw, 70rem);
  max-height: 90vh;
  padding: 0;
  border: 0;
  border-radius: 0.8rem;
  background: var(--background);
  color: var(--text);
}

dialog::backdrop {
  background: rgb(10 6 16 / 75%);
}
figure {
  padding: 0 1.25rem 1.25rem;
}
.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  background: var(--background);
  padding-block: 1rem;
}
.preview-header button {
  flex: none;
}

@media (min-width: 48rem) and (min-height: 32rem) {
  .preview-header {
    position: sticky;
    top: 0;
  }
}
dialog img {
  max-height: 60vh;
  object-fit: contain;
}
figcaption {
  margin-top: 1rem;
}

@media (max-width: 48rem) {
  article {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .figure {
    width: min(100%, 26rem);
  }
  .filters button {
    padding-inline: 0.65rem;
  }
  .preview-header h3 {
    font-size: 1rem;
  }
}
</style>
