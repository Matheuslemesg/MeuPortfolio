<script setup lang="ts">
withDefaults(
  defineProps<{
    index: string
    eyebrow: string
    title: string
    subtitle?: string
    align?: 'left' | 'center'
  }>(),
  {
    align: 'left',
  },
)
</script>

<template>
  <header :class="['section-header', { 'section-header--center': align === 'center' }]">
    <p class="section-header__eyebrow mono">
      <span class="section-header__index">{{ index }}</span>
      <span class="section-header__slash" aria-hidden="true">//</span>
      <span>{{ eyebrow }}</span>
    </p>
    <h2 class="section-header__title">{{ title }}</h2>
    <p v-if="subtitle" class="section-header__subtitle">
      {{ subtitle }}
    </p>
  </header>
</template>

<style scoped>
.section-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: clamp(2rem, 4vw, 3rem);
  max-width: 44rem;
}

.section-header--center {
  margin-inline: auto;
  text-align: center;
  align-items: center;
}

.section-header__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-primary);
}

.section-header__slash {
  opacity: 0.55;
}

.section-header__title {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.section-header__subtitle {
  font-size: var(--text-lead);
  color: var(--text-secondary);
  line-height: 1.65;
}
</style>
