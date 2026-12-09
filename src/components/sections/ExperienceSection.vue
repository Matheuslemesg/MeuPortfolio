<script setup lang="ts">
import { computed, ref } from 'vue'
import gsap from 'gsap'
import { experienceData } from '@/data/experience'
import { useGsapContext } from '@/composables/useGsapReveal'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const sectionRef = ref<HTMLElement | null>(null)
const selectedIndex = ref(0)

const activeExperience = computed(() => experienceData[selectedIndex.value])

function selectItem(index: number): void {
  selectedIndex.value = index
}

function stepTimeline(direction: -1 | 1): void {
  const next = selectedIndex.value + direction
  if (next >= 0 && next < experienceData.length) {
    selectedIndex.value = next
  }
}

function handleNodeKeydown(event: KeyboardEvent, index: number): void {
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    event.preventDefault()
    selectItem((index + 1) % experienceData.length)
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    event.preventDefault()
    selectItem((index - 1 + experienceData.length) % experienceData.length)
  }
}

useGsapContext(sectionRef, (_ctx, el) => {
  const progressBar = el.querySelector('[data-timeline-progress]')
  if (progressBar) {
    gsap.fromTo(
      progressBar,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      },
    )
  }

  const nodes = el.querySelectorAll('[data-timeline-node]')
  gsap.from(nodes, {
    x: -18,
    opacity: 0,
    duration: 0.55,
    stagger: 0.1,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: el,
      start: 'top 76%',
      once: true,
    },
  })
})
</script>

<template>
  <section id="experiencia" ref="sectionRef" class="section section--alt">
    <div class="container">
      <SectionHeader
        index="02"
        eyebrow="Experiência"
        title="Linha do tempo interativa"
        subtitle="Progressão de carreira no Grupo SOITIC desde 2021 — clique em cada etapa ou use as setas do teclado para explorar entregas e tecnologias."
      />

      <div class="timeline">
        <div class="timeline__rail" role="tablist" aria-label="Linha do tempo profissional">
          <div class="timeline__line" aria-hidden="true">
            <div class="timeline__line-progress" data-timeline-progress />
          </div>

          <button
            v-for="(item, idx) in experienceData"
            :id="`exp-tab-${item.id}`"
            :key="item.id"
            type="button"
            role="tab"
            :aria-selected="selectedIndex === idx"
            :aria-controls="`exp-panel-${item.id}`"
            :class="[
              'timeline__node',
              'surface-card',
              { 'timeline__node--active': selectedIndex === idx },
            ]"
            data-timeline-node
            @click="selectItem(idx)"
            @keydown="handleNodeKeydown($event, idx)"
          >
            <span class="timeline__marker" aria-hidden="true" />
            <div class="timeline__node-head">
              <span class="timeline__period mono">{{ item.period }}</span>
              <BaseBadge v-if="item.isCurrent" variant="accent" mono>Atual</BaseBadge>
            </div>
            <span class="timeline__role">{{ item.role }}</span>
            <span class="timeline__company">{{ item.company }}</span>
          </button>
        </div>

        <div class="timeline__detail-wrap">
          <Transition name="panel-switch" mode="out-in">
            <article
              :id="`exp-panel-${activeExperience.id}`"
              :key="activeExperience.id"
              role="tabpanel"
              :aria-labelledby="`exp-tab-${activeExperience.id}`"
              class="timeline__panel surface-card"
            >
              <div class="timeline__panel-top">
                <div class="timeline__panel-meta">
                  <BaseBadge variant="accent" mono>{{ activeExperience.stage }}</BaseBadge>
                  <span class="timeline__panel-period mono">{{ activeExperience.period }}</span>
                </div>

                <h3 class="timeline__panel-role">{{ activeExperience.role }}</h3>
                <p class="timeline__panel-company">
                  <BaseIcon name="briefcase" :size="16" />
                  <span>{{ activeExperience.company }}</span>
                </p>
              </div>

              <p class="timeline__panel-summary">{{ activeExperience.summary }}</p>

              <div class="timeline__panel-block">
                <h4 class="timeline__panel-label mono">Principais Responsabilidades &amp; Impactos</h4>
                <ul class="timeline__highlights">
                  <li
                    v-for="highlight in activeExperience.highlights"
                    :key="highlight"
                    class="timeline__highlight"
                  >
                    <BaseIcon name="check" :size="16" class="timeline__highlight-icon" />
                    <span>{{ highlight }}</span>
                  </li>
                </ul>
              </div>

              <div class="timeline__panel-block">
                <h4 class="timeline__panel-label mono">Stack &amp; Práticas</h4>
                <div class="timeline__techs">
                  <BaseBadge
                    v-for="tech in activeExperience.technologies"
                    :key="tech"
                    variant="neutral"
                    mono
                  >
                    {{ tech }}
                  </BaseBadge>
                </div>
              </div>

              <div class="timeline__controls">
                <button
                  type="button"
                  class="timeline__step-btn"
                  :disabled="selectedIndex === 0"
                  @click="stepTimeline(-1)"
                >
                  ← Mais recente
                </button>
                <span class="timeline__counter mono">
                  0{{ selectedIndex + 1 }} / 0{{ experienceData.length }}
                </span>
                <button
                  type="button"
                  class="timeline__step-btn"
                  :disabled="selectedIndex === experienceData.length - 1"
                  @click="stepTimeline(1)"
                >
                  Anterior na carreira →
                </button>
              </div>
            </article>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: start;
}

@media (min-width: 900px) {
  .timeline {
    grid-template-columns: 360px 1fr;
    gap: var(--space-8);
  }
}

.timeline__rail {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-left: var(--space-6);
}

.timeline__line {
  position: absolute;
  top: 22px;
  bottom: 22px;
  left: 7px;
  width: 2px;
  background-color: var(--border-strong);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.timeline__line-progress {
  width: 100%;
  height: 100%;
  transform-origin: top center;
  background: linear-gradient(180deg, var(--accent-primary), var(--accent-secondary));
}

.timeline__node {
  position: relative;
  text-align: left;
  padding: var(--space-4) var(--space-5);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.timeline__node:hover {
  border-color: var(--accent-primary-border);
  background-color: var(--bg-surface-hover);
}

.timeline__node--active {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-md);
}

.timeline__marker {
  position: absolute;
  left: calc(var(--space-6) * -1 + 1px);
  top: 22px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: var(--bg-surface);
  border: 2.5px solid var(--border-strong);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}

.timeline__node--active .timeline__marker {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  box-shadow: 0 0 0 5px var(--accent-primary-soft);
}

.timeline__node-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.timeline__period {
  font-size: var(--text-xs);
  color: var(--accent-primary);
  font-weight: 600;
}

.timeline__role {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.timeline__company {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.timeline__panel {
  padding: clamp(1.4rem, 3vw, 2.25rem);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  box-shadow: var(--shadow-md);
}

.timeline__panel-top {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--border-subtle);
}

.timeline__panel-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.timeline__panel-period {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.timeline__panel-role {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-top: var(--space-1);
}

.timeline__panel-company {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

.timeline__panel-summary {
  color: var(--text-secondary);
  line-height: 1.7;
}

.timeline__panel-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.timeline__panel-label {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
}

.timeline__highlights {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.timeline__highlight {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--text-primary);
  line-height: 1.6;
}

.timeline__highlight-icon {
  margin-top: 3px;
  color: var(--accent-primary);
}

.timeline__techs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.timeline__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-subtle);
}

.timeline__step-btn {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-secondary);
  padding: 0.45rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-secondary);
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.timeline__step-btn:hover:not(:disabled) {
  color: var(--accent-primary);
  border-color: var(--accent-primary-border);
}

.timeline__step-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.timeline__counter {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
</style>
