<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import { profileData } from '@/data/profile'
import { useGsapContext } from '@/composables/useGsapReveal'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const sectionRef = ref<HTMLElement | null>(null)
const workflowTools = ['Kanban', 'GitHub', 'JIRA', 'Slack', 'Bitrix24']

useGsapContext(sectionRef, (_ctx, el) => {
  const revealEls = el.querySelectorAll('[data-about-reveal]')
  gsap.from(revealEls, {
    y: 24,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: el,
      start: 'top 78%',
      once: true,
    },
  })
})
</script>

<template>
  <section id="sobre" ref="sectionRef" class="section">
    <div class="container">
      <SectionHeader
        index="01"
        eyebrow="Sobre"
        title="Visão de produto construída da base ao Full Stack"
        subtitle="Da proximidade com usuários e dados até a automação de QA e a engenharia de sistemas web corporativos."
      />

      <div class="about__grid">
        <div class="about__narrative" data-about-reveal>
          <p v-for="paragraph in profileData.summaryParagraphs" :key="paragraph" class="about__text">
            {{ paragraph }}
          </p>

          <div class="about__workflow surface-card">
            <p class="about__workflow-label mono">Metodologias Ágeis &amp; Colaboração</p>
            <div class="about__workflow-tags">
              <BaseBadge v-for="tool in workflowTools" :key="tool" variant="neutral" mono>
                {{ tool }}
              </BaseBadge>
            </div>
          </div>

          <div class="about__metrics">
            <article
              v-for="metric in profileData.metrics"
              :key="metric.label"
              class="metric-card surface-card"
            >
              <span class="metric-card__value">{{ metric.value }}</span>
              <h3 class="metric-card__label">{{ metric.label }}</h3>
              <p class="metric-card__detail">{{ metric.detail }}</p>
            </article>
          </div>
        </div>

        <div class="about__pillars">
          <article
            v-for="pillar in profileData.pillars"
            :key="pillar.title"
            class="pillar-card surface-card surface-card--interactive"
            data-about-reveal
          >
            <div class="pillar-card__icon">
              <BaseIcon :name="pillar.icon" :size="20" />
            </div>
            <div class="pillar-card__content">
              <h3 class="pillar-card__title">{{ pillar.title }}</h3>
              <p class="pillar-card__desc">{{ pillar.description }}</p>
              <div class="pillar-card__tags">
                <BaseBadge v-for="tag in pillar.tags" :key="tag" variant="accent" mono>
                  {{ tag }}
                </BaseBadge>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  align-items: start;
}

@media (min-width: 960px) {
  .about__grid {
    grid-template-columns: 1.15fr 0.95fr;
    gap: var(--space-10);
  }
}

.about__narrative {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.about__text {
  color: var(--text-secondary);
  line-height: 1.75;
}

.about__workflow {
  padding: var(--space-4) var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.about__workflow-label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
}

.about__workflow-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.about__metrics {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 560px) {
  .about__metrics {
    grid-template-columns: repeat(3, 1fr);
  }
}

.metric-card {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.metric-card__value {
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--accent-primary);
  line-height: 1.1;
}

.metric-card__label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-primary);
}

.metric-card__detail {
  font-size: var(--text-xs);
  color: var(--text-muted);
  line-height: 1.45;
}

.about__pillars {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.pillar-card {
  padding: var(--space-5);
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
}

.pillar-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
  border: 1px solid var(--accent-primary-border);
  flex-shrink: 0;
}

.pillar-card__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.pillar-card__title {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: 700;
  color: var(--text-primary);
}

.pillar-card__desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

.pillar-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-1);
}
</style>
