<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import { educationData } from '@/data/education'
import { useGsapContext } from '@/composables/useGsapReveal'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const sectionRef = ref<HTMLElement | null>(null)

useGsapContext(sectionRef, (_ctx, el) => {
  const cards = el.querySelectorAll('[data-edu-card]')
  gsap.from(cards, {
    y: 22,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      once: true,
    },
  })
})
</script>

<template>
  <section id="formacao" ref="sectionRef" class="section">
    <div class="container">
      <SectionHeader
        index="05"
        eyebrow="Formação"
        title="Formação acadêmica e especializações"
        subtitle="Base teórica e técnica construída em análise de sistemas, bancos de dados e rotinas corporativas."
      />

      <div class="education__grid">
        <article
          v-for="item in educationData"
          :key="item.id"
          :class="[
            'edu-card',
            'surface-card',
            'surface-card--interactive',
            { 'edu-card--featured': item.featured },
          ]"
          data-edu-card
        >
          <div class="edu-card__top">
            <div class="edu-card__icon">
              <BaseIcon name="graduation-cap" :size="20" />
            </div>
            <div class="edu-card__badges">
              <BaseBadge :variant="item.featured ? 'accent' : 'neutral'" mono>
                {{ item.year }}
              </BaseBadge>
              <BaseBadge :variant="item.featured ? 'secondary' : 'outline'">
                {{ item.type }}
              </BaseBadge>
            </div>
          </div>

          <h3 class="edu-card__title">{{ item.title }}</h3>
          <p class="edu-card__institution">{{ item.institution }}</p>
          <p class="edu-card__desc">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.education__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

@media (min-width: 820px) {
  .education__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.edu-card {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.edu-card--featured {
  border-color: var(--accent-primary-border);
  box-shadow: var(--shadow-md);
}

.edu-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-2);
}

.edu-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
  border: 1px solid var(--accent-primary-border);
}

.edu-card__badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--space-2);
}

.edu-card__title {
  font-family: var(--font-display);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text-primary);
}

.edu-card__institution {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-primary);
}

.edu-card__desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.65;
  margin-top: auto;
  padding-top: var(--space-2);
}
</style>
