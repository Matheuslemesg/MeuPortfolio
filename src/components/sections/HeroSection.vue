<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import { profileData } from '@/data/profile'
import { useGsapContext } from '@/composables/useGsapReveal'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'

const heroRef = ref<HTMLElement | null>(null)

const coreStack = ['C# / .NET', 'Vue.js', 'TypeScript', 'SQL Server', 'Selenium', 'Robot Framework']

const careerSteps = [
  { year: '2021', role: 'Analista de Sistemas' },
  { year: '2022', role: 'Analista de Teste (QA)' },
  { year: '2025+', role: 'Dev Full Stack', active: true },
]

useGsapContext(heroRef, (_ctx, el) => {
  const items = el.querySelectorAll('[data-hero-reveal]')
  gsap.from(items, {
    y: 22,
    opacity: 0,
    duration: 0.72,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  })

  const card = el.querySelector('[data-hero-card]')
  if (card) {
    gsap.from(card, {
      y: 28,
      opacity: 0,
      scale: 0.98,
      duration: 0.85,
      delay: 0.18,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
  }
})
</script>

<template>
  <section id="inicio" ref="heroRef" class="hero">
    <div class="hero__grid-bg" aria-hidden="true" />
    <div class="hero__glow hero__glow--primary" aria-hidden="true" />
    <div class="hero__glow hero__glow--secondary" aria-hidden="true" />

    <div class="container hero__inner">
      <div class="hero__content">
        <div class="hero__status" data-hero-reveal>
          <span class="hero__pulse" aria-hidden="true" />
          <span class="mono">{{ profileData.availability }}</span>
        </div>

        <h1 class="hero__title" data-hero-reveal>
          {{ profileData.name }}
        </h1>

        <p class="hero__role" data-hero-reveal>
          Desenvolvedor <span class="hero__highlight-secondary">C#</span>
          <span class="hero__sep" aria-hidden="true">|</span>
          Desenvolvedor <span class="hero__highlight-primary">Full Stack</span>
        </p>

        <p class="hero__tagline" data-hero-reveal>
          {{ profileData.tagline }}
        </p>

        <div class="hero__cta" data-hero-reveal>
          <BaseButton to="/projetos" variant="primary" size="md">
            <span>Explorar Projetos</span>
            <BaseIcon name="arrow-right" :size="17" />
          </BaseButton>
          <BaseButton to="/contato" variant="secondary" size="md">
            <BaseIcon name="mail" :size="16" />
            <span>Entrar em Contato</span>
          </BaseButton>
          <BaseButton :href="profileData.githubUrl" external variant="ghost" size="md">
            <BaseIcon name="github" :size="17" />
            <span>GitHub</span>
          </BaseButton>
        </div>

        <div class="hero__meta" data-hero-reveal>
          <span class="hero__meta-item">
            <BaseIcon name="map-pin" :size="15" />
            <span>{{ profileData.location }}</span>
          </span>
          <span class="hero__meta-dot" aria-hidden="true" />
          <span class="hero__meta-item">
            <BaseIcon name="graduation-cap" :size="15" />
            <span>Análise e Desenvolvimento de Sistemas</span>
          </span>
        </div>
      </div>

      <aside class="hero__visual" data-hero-card aria-label="Resumo técnico do perfil">
        <div class="blueprint surface-card">
          <div class="blueprint__bar">
            <div class="blueprint__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span class="blueprint__filename mono">matheus.profile.ts</span>
            <BaseBadge variant="accent" mono>SST • Web</BaseBadge>
          </div>

          <div class="blueprint__body">
            <div class="blueprint__section">
              <p class="blueprint__label mono">// stack principal</p>
              <div class="blueprint__tags">
                <BaseBadge
                  v-for="(tech, idx) in coreStack"
                  :key="tech"
                  :variant="idx === 0 ? 'secondary' : idx === 1 ? 'accent' : 'neutral'"
                  mono
                >
                  {{ tech }}
                </BaseBadge>
              </div>
            </div>

            <div class="blueprint__section">
              <p class="blueprint__label mono">// evolução no grupo soitic</p>
              <ol class="blueprint__track">
                <li
                  v-for="step in careerSteps"
                  :key="step.year"
                  :class="['blueprint__step', { 'blueprint__step--active': step.active }]"
                >
                  <span class="blueprint__step-dot" aria-hidden="true" />
                  <span class="blueprint__step-year mono">{{ step.year }}</span>
                  <span class="blueprint__step-role">{{ step.role }}</span>
                </li>
              </ol>
            </div>

            <div class="blueprint__focus">
              <div class="blueprint__focus-icon">
                <BaseIcon name="layers" :size="18" />
              </div>
              <div>
                <p class="blueprint__focus-title">Domínio Especializado em SST</p>
                <p class="blueprint__focus-desc mono">
                  PGR · LTCAT · PCMSO · ASO · eSocial · Audiometria · AET
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-top: calc(var(--navbar-height) + clamp(3rem, 7vw, 5.25rem));
  padding-bottom: clamp(4rem, 8vw, 6.25rem);
  border-bottom: 1px solid var(--border-subtle);
}

.hero__grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 35%, #000 30%, transparent 100%);
}

.hero__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(88px);
  pointer-events: none;
}

.hero__glow--primary {
  top: -120px;
  left: -80px;
  width: 420px;
  height: 420px;
  background-color: var(--glow-primary);
}

.hero__glow--secondary {
  bottom: -140px;
  right: -60px;
  width: 380px;
  height: 380px;
  background-color: var(--glow-secondary);
}

.hero__inner {
  position: relative;
  z-index: var(--z-base);
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2.25rem, 5vw, 3.5rem);
  align-items: center;
}

@media (min-width: 960px) {
  .hero__inner {
    grid-template-columns: 1.2fr 0.92fr;
  }
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-5);
}

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.42rem 0.9rem;
  border-radius: var(--radius-full);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  font-size: var(--text-xs);
  color: var(--text-secondary);
  box-shadow: var(--shadow-sm);
}

.hero__pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--accent-primary);
  box-shadow: 0 0 0 4px var(--accent-primary-soft);
}

.hero__title {
  font-family: var(--font-display);
  font-size: var(--text-hero);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.hero__role {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2.2vw, 1.5rem);
  font-weight: 700;
  color: var(--text-secondary);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.hero__highlight-primary {
  color: var(--accent-primary);
}

.hero__highlight-secondary {
  color: var(--accent-secondary);
}

.hero__sep {
  opacity: 0.4;
}

.hero__tagline {
  font-size: var(--text-lead);
  color: var(--text-secondary);
  max-width: 38rem;
  line-height: 1.7;
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-subtle);
  width: 100%;
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.hero__meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.hero__meta-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: var(--border-strong);
}

/* Blueprint Card */
.blueprint {
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.blueprint__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background-color: var(--bg-secondary);
  border-bottom: 1px solid var(--border-subtle);
}

.blueprint__dots {
  display: inline-flex;
  gap: 6px;
}

.blueprint__dots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: var(--border-strong);
}

.blueprint__dots span:first-child {
  background-color: var(--accent-primary);
}

.blueprint__dots span:nth-child(2) {
  background-color: var(--accent-secondary);
}

.blueprint__filename {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.blueprint__body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.blueprint__section {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.blueprint__label {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.blueprint__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.blueprint__track {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-left: var(--space-2);
  border-left: 2px solid var(--border-subtle);
}

.blueprint__step {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-left: var(--space-3);
  position: relative;
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.blueprint__step-dot {
  position: absolute;
  left: -7px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--bg-surface);
  border: 2px solid var(--border-strong);
}

.blueprint__step--active {
  color: var(--text-primary);
  font-weight: 600;
}

.blueprint__step--active .blueprint__step-dot {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  box-shadow: 0 0 0 4px var(--accent-primary-soft);
}

.blueprint__step-year {
  font-size: var(--text-xs);
  color: var(--accent-primary);
  min-width: 44px;
}

.blueprint__focus {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
}

.blueprint__focus-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
  flex-shrink: 0;
}

.blueprint__focus-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-primary);
}

.blueprint__focus-desc {
  margin-top: 2px;
  font-size: 0.72rem;
  color: var(--text-muted);
  line-height: 1.5;
}
</style>
