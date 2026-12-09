<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import BaseIcon from '@/components/ui/BaseIcon.vue'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-pressed="isDark"
    :aria-label="isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'"
    :title="isDark ? 'Tema claro' : 'Tema escuro'"
    @click="toggleTheme"
  >
    <span class="theme-toggle__icon">
      <BaseIcon :name="isDark ? 'sun' : 'moon'" :size="18" />
    </span>
    <span class="theme-toggle__label">{{ isDark ? 'Claro' : 'Escuro' }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 38px;
  padding-inline: 0.75rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-size: var(--text-xs);
  font-weight: 600;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.theme-toggle:hover {
  border-color: var(--accent-primary-border);
  color: var(--accent-primary);
  background-color: var(--bg-surface-hover);
}

.theme-toggle__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.theme-toggle__label {
  display: none;
}

@media (min-width: 1024px) {
  .theme-toggle__label {
    display: inline;
  }
}
</style>
