<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    to?: string
    href?: string
    external?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    external: false,
    type: 'button',
  },
)

const classes = computed(() => [
  'base-btn',
  `base-btn--${props.variant}`,
  `base-btn--${props.size}`,
])
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classes">
    <slot />
  </RouterLink>
  <a
    v-else-if="href"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes">
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-body);
  font-weight: 600;
  line-height: 1;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  white-space: nowrap;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}

.base-btn:active {
  transform: translateY(0);
}

.base-btn--sm {
  padding: 0.55rem 0.9rem;
  font-size: var(--text-sm);
}

.base-btn--md {
  padding: 0.78rem 1.25rem;
  font-size: var(--text-sm);
}

.base-btn--lg {
  padding: 0.92rem 1.5rem;
  font-size: var(--text-body);
}

.base-btn--primary {
  background-color: var(--accent-primary);
  color: var(--text-on-accent);
  box-shadow: var(--shadow-sm);
}

.base-btn--primary:hover {
  background-color: var(--accent-primary-hover);
  box-shadow: var(--shadow-accent);
  transform: translateY(-1px);
}

.base-btn--secondary {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.base-btn--secondary:hover {
  background-color: var(--bg-surface-hover);
  border-color: var(--accent-primary-border);
  color: var(--accent-primary);
  transform: translateY(-1px);
}

.base-btn--ghost {
  background-color: transparent;
  color: var(--text-secondary);
}

.base-btn--ghost:hover {
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
}
</style>
