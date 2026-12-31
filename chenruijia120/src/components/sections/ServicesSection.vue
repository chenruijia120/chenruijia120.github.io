<template>
  <section aria-labelledby="services-title">
    <h2 id="services-title">Services and Teaching</h2>
    <div class="columns">
      <div>
        <div v-for="group in groups" :key="group.title" class="service">
          <h3>{{ group.title }}</h3>
          <dl>
            <div v-for="row in group.rows" :key="row.label" class="row">
              <dt>{{ row.label }}</dt>
              <dd>{{ row.venues.join(', ') }}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div class="teaching">
        <h3>Teaching</h3>
        <p>University of Wisconsin–Madison</p>
        <dl>
          <div v-for="course in courses" :key="course.code" class="course">
            <dt>
              <span>{{ course.code }}</span> {{ course.title }}
            </dt>
            <dd>
              Teaching Assistant · {{ course.terms.join(' · ') }}
            </dd>
            <dd v-if="course.code === 'CS 620'">
              Guest Lecturer on Accessibility · Nov 2026
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script>
import { reviewing, volunteering, courses } from '@/data/services'

export default {
  name: 'ServicesSection',
  data: () => ({
    groups: [
      { title: 'Reviewer', rows: reviewing },
      { title: 'Student Volunteer', rows: volunteering },
    ],
    courses,
  }),
}
</script>

<style scoped>
.columns {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 0%;
}

h3 {
  margin-bottom: 0.75rem;
}
.service + .service {
  margin-top: 1.75rem;
}

.row {
  display: grid;
  grid-template-columns: 5.5rem 1fr;
  align-items: baseline;
}

.row + .row {
  margin-top: 0.55rem;
}

.row dt,
.course span {
  font-size: 0.925rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
}

.teaching {
  padding-left: 9%;
  border-left: 1px solid var(--line);
}

.teaching p,
.course dd {
  color: var(--muted);
}
.course {
  margin-top: 1.25rem;
}
.course dt {
  font-weight: 600;
  color: var(--heading);
}
.course span {
  white-space: nowrap;
  margin-inline-end: 0.25rem;
}
.course dd {
  margin-top: 0.2rem;
  font-size: 0.95rem;
}

@media (max-width: 50rem) {
  .columns {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }
  .teaching {
    border: 0;
    padding: 0;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
  }
  .row dt {
    flex: 0 0 4.8rem;
  }
  .row dd {
    flex: 1 1 11rem;
  }
}
</style>
