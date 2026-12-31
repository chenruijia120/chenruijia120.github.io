<template>
  <section>
    <h2>{{ title }}</h2>
    <article v-for="entry in entries" :key="entry.organization">
      <div class="headline">
        <h3>{{ entry.role }}</h3>
        <p class="period">{{ entry.period }}</p>
      </div>
      <p class="organization">{{ entry.organization }}</p>
      <p class="advisors">Advised by {{ entry.advisors }}</p>
      <p class="description">{{ entry.description }}</p>
    </article>
  </section>
</template>

<script>
export default {
  name: 'ExperienceSection',
  props: {
    title: { type: String, required: true },
    entries: { type: Array, required: true },
  },
}
</script>

<style scoped>
.headline {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
}

.period {
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 500;
}
.organization {
  margin-top: 0.2rem;
  font-weight: 500;
}
.advisors {
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
  color: var(--muted);
}

.description {
  white-space: pre-line;
}

article + article {
  border-top: 1px solid var(--line);
  margin-top: 1.5rem;
  padding-top: 1.5rem;
}
</style>
