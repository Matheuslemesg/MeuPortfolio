<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'neutral' | 'accent' | 'secondary' | 'outline'
    size?: 'sm' | 'md'
    mono?: boolean
  }>(),
  {
    variant: 'neutral',
    size: 'sm',
    mono: false,
  },
)
</script>

<template>
  <span
    :class="[
      'base-badge',
      `base-badge--${variant}`,
      `base-badge--${size}`,
      { 'base-badge--mono': mono },
    ]"
  >
    <slot />
  </span>
</template>

<style scoped>
.base-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border-radius: var(--radius-full);
  font-weight: 500;
  line-height: 1.2;
  border: 1px solid transparent;
  white-space: nowrap;
}

.base-badge--sm {
  padding: 0.28rem 0.68rem;
  font-size: var(--text-xs);
}

.base-badge--md {
  padding: 0.38rem 0.85rem;
  font-size: var(--text-sm);
}

.base-badge--mono {
  font-family: var(--font-mono);
}

.base-badge--neutral {
  background-color: var(--bg-secondary);
  color: var(--text-secondary);
  border-color: var(--border-subtle);
}

.base-badge--accent {
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
  border-color: var(--accent-primary-border);
}

.base-badge--secondary {
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  border-color: var(--accent-secondary-border);
}

.base-badge--outline {
  background-color: transparent;
  color: var(--text-secondary);
  border-color: var(--border-strong);
}
</style>
