<template>
  <div id="app">
    <a class="skip-link" href="#home">Skip to main content</a>
    <SiteHeader />
    <main class="container">
      <ProfileSection id="home" tabindex="-1" />
      <NewsSection />
      <PublicationsSection id="pubSection" tabindex="-1" />
      <ExperienceSection id="internshipSection" tabindex="-1" title="Internships" :entries="internships" />
      <ExperienceSection id="experiencesSection" tabindex="-1" title="Research Experiences" :entries="research" />
      <ServicesSection id="servicesSection" tabindex="-1" />
    </main>
  </div>
</template>

<script>
import SiteHeader from './components/SiteHeader.vue'
import ProfileSection from './components/sections/ProfileSection.vue'
import NewsSection from './components/sections/NewsSection.vue'
import PublicationsSection from './components/sections/PublicationsSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import ServicesSection from './components/sections/ServicesSection.vue'
import { internships, research } from './data/experience'

export default {
  name: 'App',
  components: {
    SiteHeader,
    ProfileSection,
    NewsSection,
    PublicationsSection,
    ExperienceSection,
    ServicesSection,
  },
  data: () => ({ internships, research }),
}
</script>
