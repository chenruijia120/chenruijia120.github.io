<template>
  <section aria-labelledby="name">
    <div class="portrait">
      <img src="@/assets/profile/photo2503.jpg" alt="Ruijia Chen" width="240" height="240" />
      <div class="contacts">
        <a
          href="mailto:ruijia.chen@wisc.edu"
          aria-label="Email Ruijia Chen"
          title="Email"
          class="icon-button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="4.5" width="20" height="15" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/ruijia-chen-094b48249/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          class="icon-button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" class="solid">
            <circle cx="4.5" cy="4.5" r="2.3" />
            <path
              d="M2.5 8h4v13h-4zM9 8h3.9v1.8C14 8.2 15.4 7.6 17 7.6c3.6 0 4.6 2.4 4.6 5.9V21h-4.1v-7.1c0-1.9-.6-2.9-2-2.9S13 12 13 14v7H9Z"
            />
          </svg>
        </a>
        <a
          href="https://scholar.google.com/citations?user=jEHV3ucAAAAJ&amp;hl=en&amp;authuser=1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Google Scholar"
          title="Google Scholar"
          class="icon-button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m1 9 11-5 11 5-11 5Z M5 11v6q7 5 14 0v-6m3-1v6" />
          </svg>
        </a>
        <a
          href="https://github.com/chenruijia120"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          class="icon-button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" class="solid">
            <path
              d="M12 1a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.73 2.64 1.23 3.29.94.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.26-5.13-5.58 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.99 0 0 .95-.3 3.1 1.16a10.6 10.6 0 0 1 5.65 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.56.23 2.71.11 2.99.72.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.29-5.15 5.57.41.35.76 1.04.76 2.1v3.09c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 1Z"
            />
          </svg>
        </a>
      </div>
    </div>
    <div>
      <h1 id="name">Ruijia Chen</h1>
      <p>Welcome! My name is Ruijia Chen, pronounced as ray-jar (in Chinese: <span lang="zh">陈睿嘉</span>).</p>
      <p>
        I am a fourth-year Ph.D. student in the
        <a href="https://madability.cs.wisc.edu/" target="_blank" rel="noopener noreferrer">MadAbility Lab</a>
        in Computer Sciences at the University of Wisconsin–Madison, advised by
        <a href="https://www.yuhangz.com/" target="_blank" rel="noopener noreferrer">Prof. Yuhang Zhao</a>.
        Previously, I completed my B.E. in Computer Science at Tsinghua University, advised by
        <a
          href="https://pi.cs.tsinghua.edu.cn/lab/people/YuntaoWang/en/"
          target="_blank"
          rel="noopener noreferrer"
        >Prof. Yuntao Wang</a>.
      </p>
      <p>
        My research interests lie in
        <strong>human-computer interaction</strong>, especially
        <strong>augmented reality and accessibility</strong>. I design and build mixed-initiative AI systems
        that both respond to users' inquiries and proactively
        intervene when appropriate. By coordinating visual augmentations with audio narration, I aim to create
        intelligent systems that help people perceive, interpret, and interact with their surroundings more
        accessibly.
      </p>
    </div>
  </section>
</template>

<script>
export default { name: 'ProfileSection' }
</script>

<style scoped>
@font-face {
  font-family: 'Gabriola';
  src: local('Gabriola'), url('../../assets/fonts/Gabriola.ttf') format('truetype');
  font-display: swap;
}

section {
  scroll-margin-top: 4rem;
  display: grid;
  grid-template-columns: 23% 1fr;
  align-items: center;
  gap: 5%;
}

img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 1rem;
}

.contacts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 0.8rem;
  gap: 0.3rem;
}

.contacts a {
  color: var(--text);
}
.contacts a:hover,
strong {
  color: var(--accent);
}
strong {
  font-weight: 600;
}
.solid {
  fill: currentColor;
  stroke: none;
}

h1 {
  font: bold clamp(2rem, 4vw, 2.5rem) / 1.2 'Gabriola', var(--serif);
  letter-spacing: normal;
  margin-bottom: 0.5rem;
}

p + p {
  margin-top: 1rem;
}

@media (max-width: 54rem) {
  section {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
  .portrait {
    width: min(100%, 11rem);
    margin: auto;
  }
  h1 {
    text-align: center;
  }
}
</style>
