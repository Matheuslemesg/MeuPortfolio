<script setup lang="ts">
import { computed, ref } from 'vue'
import gsap from 'gsap'
import { projectsData } from '@/data/projects'
import type { ProjectItem } from '@/types/portfolio'
import { useGsapContext } from '@/composables/useGsapReveal'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const emit = defineEmits<{
  (e: 'select-project', project: ProjectItem): void
}>()

const sectionRef = ref<HTMLElement | null>(null)
const selectedFilter = ref<string>('Todos')

const filterOptions = ['Todos', 'C#', 'Vue.js', 'QA', 'SQL Server']

const visibleProjects = computed(() => {
  if (selectedFilter.value === 'Todos') return projectsData
  return projectsData.filter((project) =>
    project.technologies.some(
      (tech) => tech.toLowerCase() === selectedFilter.value.toLowerCase(),
    ),
  )
})

useGsapContext(sectionRef, (_ctx, el) => {
  const cards = el.querySelectorAll('[data-project-card]')
  gsap.from(cards, {
    y: 26,
    opacity: 0,
    duration: 0.65,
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
  <section id="projetos" ref="sectionRef" class="section section--alt">
    <div class="container">
      <SectionHeader
        index="04"
        eyebrow="Projetos"
        title="Entregas e casos em destaque"
        subtitle="Sistemas, módulos interativos e iniciativas técnicas desenvolvidas em ambiente corporativo — clique em qualquer card para ver o detalhamento completo."
      />

      <div class="projects__filters" role="group" aria-label="Filtrar projetos por tecnologia">
        <button
          v-for="option in filterOptions"
          :key="option"
          type="button"
          :class="['projects__filter', { 'projects__filter--active': selectedFilter === option }]"
          @click="selectedFilter = option"
        >
          {{ option }}
        </button>
      </div>

      <div class="projects__grid">
        <article
          v-for="project in visibleProjects"
          :key="project.slug"
          class="project-card surface-card surface-card--interactive"
          data-project-card
        >
          <div :class="['project-card__visual', `project-card__visual--${project.accent}`]" aria-hidden="true">
            <!-- SST Compliance Diagram -->
            <svg v-if="project.visualType === 'sst'" viewBox="0 0 360 130" class="project-card__svg">
              <rect x="20" y="20" width="94" height="36" rx="8" class="svg-box" />
              <text x="67" y="42" text-anchor="middle" class="svg-label">PGR / LTCAT</text>
              <rect x="134" y="20" width="94" height="36" rx="8" class="svg-box svg-box--accent" />
              <text x="181" y="42" text-anchor="middle" class="svg-label svg-label--accent">PCMSO / ASO</text>
              <rect x="248" y="20" width="92" height="36" rx="8" class="svg-box" />
              <text x="294" y="42" text-anchor="middle" class="svg-label">eSocial</text>
              <path d="M114 38H134M228 38H248" class="svg-line" />
              <rect x="44" y="76" width="272" height="32" rx="8" class="svg-box" />
              <text x="180" y="96" text-anchor="middle" class="svg-label">C# (.NET) API • Vue.js • SQL Server</text>
              <path d="M181 56V76" class="svg-line svg-line--accent" />
            </svg>

            <!-- Interactive Audiometry & AET Curve -->
            <svg v-else-if="project.visualType === 'audiometry'" viewBox="0 0 360 130" class="project-card__svg">
              <g class="svg-grid">
                <line x1="30" y1="24" x2="330" y2="24" />
                <line x1="30" y1="54" x2="330" y2="54" />
                <line x1="30" y1="84" x2="330" y2="84" />
                <line x1="30" y1="108" x2="330" y2="108" />
              </g>
              <polyline points="42,40 100,48 158,36 216,66 274,78 320,62" class="svg-curve svg-curve--secondary" />
              <polyline points="42,58 100,64 158,52 216,80 274,90 320,76" class="svg-curve svg-curve--primary" />
              <circle cx="158" cy="36" r="4.5" class="svg-dot svg-dot--secondary" />
              <circle cx="216" cy="66" r="4.5" class="svg-dot svg-dot--secondary" />
              <circle cx="274" cy="90" r="4.5" class="svg-dot svg-dot--primary" />
              <text x="34" y="122" class="svg-caption">250Hz · 500Hz · 1kHz · 2kHz · 4kHz · 8kHz</text>
            </svg>

            <!-- QA Automation Pipeline -->
            <svg v-else-if="project.visualType === 'qa'" viewBox="0 0 360 130" class="project-card__svg">
              <rect x="24" y="24" width="312" height="24" rx="6" class="svg-box" />
              <circle cx="40" cy="36" r="5" class="svg-dot svg-dot--primary" />
              <text x="54" y="40" class="svg-caption">PASS • Suite Selenium: Fluxo SST &amp; Homologação</text>
              <rect x="24" y="56" width="312" height="24" rx="6" class="svg-box" />
              <circle cx="40" cy="68" r="5" class="svg-dot svg-dot--primary" />
              <text x="54" y="72" class="svg-caption">PASS • Robot Framework: Regressão Produção</text>
              <rect x="24" y="88" width="312" height="24" rx="6" class="svg-box svg-box--accent" />
              <circle cx="40" cy="100" r="5" class="svg-dot svg-dot--secondary" />
              <text x="54" y="104" class="svg-caption">SYNC • Especificações P.O. + Kanban JIRA</text>
            </svg>

            <!-- BI Analytics Bars -->
            <svg v-else viewBox="0 0 360 130" class="project-card__svg">
              <rect x="44" y="64" width="34" height="44" rx="5" class="svg-bar" />
              <rect x="94" y="46" width="34" height="62" rx="5" class="svg-bar svg-bar--primary" />
              <rect x="144" y="54" width="34" height="54" rx="5" class="svg-bar" />
              <rect x="194" y="30" width="34" height="78" rx="5" class="svg-bar svg-bar--secondary" />
              <rect x="244" y="40" width="34" height="68" rx="5" class="svg-bar svg-bar--primary" />
              <rect x="294" y="22" width="26" height="86" rx="5" class="svg-bar" />
              <line x1="30" y1="108" x2="332" y2="108" class="svg-line" />
              <text x="34" y="123" class="svg-caption">SQL Server / MySQL → MyBI • Relatórios Gerenciais</text>
            </svg>
          </div>

          <div class="project-card__body">
            <div class="project-card__meta">
              <BaseBadge :variant="project.accent === 'primary' ? 'accent' : 'secondary'" mono>
                {{ project.category }}
              </BaseBadge>
              <span class="project-card__period mono">{{ project.period }}</span>
            </div>

            <h3 class="project-card__title">{{ project.title }}</h3>
            <p class="project-card__summary">{{ project.summary }}</p>

            <div class="project-card__tags">
              <BaseBadge v-for="tech in project.technologies" :key="tech" variant="neutral" mono>
                {{ tech }}
              </BaseBadge>
            </div>

            <div class="project-card__actions">
              <button
                type="button"
                class="project-card__cta"
                @click="emit('select-project', project)"
              >
                <span>Ver detalhes técnicos</span>
                <BaseIcon name="arrow-up-right" :size="16" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects__filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
}

.projects__filter {
  padding: 0.45rem 0.9rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  color: var(--text-secondary);
  font-size: var(--text-xs);
  font-weight: 600;
  font-family: var(--font-mono);
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.projects__filter:hover {
  border-color: var(--accent-primary-border);
  color: var(--text-primary);
}

.projects__filter--active {
  background-color: var(--accent-primary);
  border-color: var(--accent-primary);
  color: var(--text-on-accent);
}

.projects__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

@media (min-width: 820px) {
  .projects__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.project-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.project-card__visual {
  padding: var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
  background: linear-gradient(135deg, var(--bg-secondary), var(--bg-code));
}

.project-card__svg {
  width: 100%;
  height: auto;
  max-height: 140px;
}

.svg-box {
  fill: var(--bg-surface);
  stroke: var(--border-strong);
  stroke-width: 1.2;
}

.svg-box--accent {
  fill: var(--accent-primary-soft);
  stroke: var(--accent-primary);
}

.svg-label {
  fill: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 600;
}

.svg-label--accent {
  fill: var(--accent-primary);
}

.svg-caption {
  fill: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.svg-line {
  stroke: var(--border-strong);
  stroke-width: 1.5;
}

.svg-line--accent {
  stroke: var(--accent-primary);
}

.svg-grid line {
  stroke: var(--border-subtle);
  stroke-dasharray: 4 4;
}

.svg-curve {
  fill: none;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.svg-curve--primary {
  stroke: var(--accent-primary);
}

.svg-curve--secondary {
  stroke: var(--accent-secondary);
}

.svg-dot--primary {
  fill: var(--accent-primary);
}

.svg-dot--secondary {
  fill: var(--accent-secondary);
}

.svg-bar {
  fill: var(--border-strong);
}

.svg-bar--primary {
  fill: var(--accent-primary);
}

.svg-bar--secondary {
  fill: var(--accent-secondary);
}

.project-card__body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  flex: 1;
}

.project-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.project-card__period {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.project-card__title {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.25;
}

.project-card__summary {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.65;
  flex: 1;
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.project-card__actions {
  padding-top: var(--space-3);
  border-top: 1px solid var(--border-subtle);
}

.project-card__cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-primary);
  transition: gap var(--duration-fast) var(--ease-out);
}

.project-card__cta:hover {
  gap: var(--space-3);
}
</style>
