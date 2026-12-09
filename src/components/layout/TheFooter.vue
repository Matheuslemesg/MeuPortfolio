<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { navItems, profileData } from '@/data/profile'
import BaseIcon from '@/components/ui/BaseIcon.vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <div class="footer__title-row">
          <span class="footer__monogram mono">{{ profileData.monogram }}</span>
          <div>
            <p class="footer__name">{{ profileData.name }}</p>
            <p class="footer__role">{{ profileData.role }}</p>
          </div>
        </div>
        <p class="footer__location">
          <BaseIcon name="map-pin" :size="15" />
          <span>{{ profileData.location }}</span>
        </p>
      </div>

      <nav class="footer__nav" aria-label="Navegação do rodapé">
        <RouterLink v-for="item in navItems" :key="item.id" :to="item.to" class="footer__link">
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="footer__actions">
        <a
          :href="profileData.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="footer__icon-btn"
          aria-label="GitHub de Matheus Lemes Guedes"
        >
          <BaseIcon name="github" :size="18" />
        </a>
        <a
          :href="`mailto:${profileData.email}`"
          class="footer__icon-btn"
          aria-label="Enviar e-mail"
        >
          <BaseIcon name="mail" :size="18" />
        </a>
        <RouterLink to="/" class="footer__top-btn" aria-label="Voltar ao topo">
          <BaseIcon name="arrow-up" :size="16" />
          <span>Topo</span>
        </RouterLink>
      </div>
    </div>

    <div class="container footer__bottom">
      <p class="footer__copy">
        © {{ currentYear }} {{ profileData.name }}. Construído com Vue 3, TypeScript e GSAP.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border-subtle);
  background-color: var(--bg-secondary);
  padding-block: var(--space-12) var(--space-8);
}

.footer__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  align-items: center;
}

@media (min-width: 768px) {
  .footer__inner {
    grid-template-columns: 1.2fr auto auto;
  }
}

.footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.footer__title-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.footer__monogram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  color: #ffffff;
  font-size: var(--text-xs);
  font-weight: 700;
}

.footer__name {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text-primary);
}

.footer__role {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.footer__location {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.footer__nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
}

.footer__link {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  transition: color var(--duration-fast) var(--ease-out);
}

.footer__link:hover {
  color: var(--accent-primary);
}

.footer__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.footer__icon-btn,
.footer__top-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  color: var(--text-secondary);
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.footer__icon-btn {
  width: 38px;
}

.footer__top-btn {
  gap: var(--space-2);
  padding-inline: var(--space-3);
  font-size: var(--text-xs);
  font-weight: 600;
}

.footer__icon-btn:hover,
.footer__top-btn:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary-border);
}

.footer__bottom {
  margin-top: var(--space-8);
  padding-top: var(--space-6);
  border-top: 1px solid var(--border-subtle);
}

.footer__copy {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
</style>
