<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { navItems, profileData } from '@/data/profile'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'

defineProps<{
  activeSection: string
}>()

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

function handleScroll(): void {
  isScrolled.value = window.scrollY > 16
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

function closeMenu(): void {
  mobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header :class="['navbar', { 'navbar--scrolled': isScrolled }]">
    <div class="container navbar__inner">
      <RouterLink to="/" class="navbar__brand" aria-label="Ir para o início" @click="closeMenu">
        <span class="navbar__monogram mono">{{ profileData.monogram }}</span>
        <span class="navbar__brand-text">
          <span class="navbar__name">{{ profileData.shortName }}</span>
          <span class="navbar__role mono">Full Stack Dev</span>
        </span>
      </RouterLink>

      <nav class="navbar__nav" aria-label="Navegação principal">
        <RouterLink
          v-for="item in navItems"
          :key="item.id"
          :to="item.to"
          :class="['navbar__link', { 'navbar__link--active': activeSection === item.id }]"
        >
          <span class="navbar__link-index mono">{{ item.index }}.</span>
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="navbar__actions">
        <ThemeToggle />

        <button
          type="button"
          class="navbar__menu-btn"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-navigation"
          :aria-label="mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <BaseIcon :name="mobileMenuOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>

    <Transition name="drawer-slide">
      <div
        v-if="mobileMenuOpen"
        id="mobile-navigation"
        class="mobile-drawer"
        @click.self="closeMenu"
      >
        <nav class="mobile-drawer__panel" aria-label="Navegação mobile">
          <div class="mobile-drawer__top">
            <span class="mono mobile-drawer__heading">Navegação</span>
            <button
              type="button"
              class="navbar__menu-btn"
              aria-label="Fechar menu"
              @click="closeMenu"
            >
              <BaseIcon name="close" :size="20" />
            </button>
          </div>

          <div class="mobile-drawer__links">
            <RouterLink
              v-for="item in navItems"
              :key="item.id"
              :to="item.to"
              :class="[
                'mobile-drawer__link',
                { 'mobile-drawer__link--active': activeSection === item.id },
              ]"
              @click="closeMenu"
            >
              <span class="mono mobile-drawer__index">{{ item.index }}</span>
              <span>{{ item.label }}</span>
              <BaseIcon name="chevron-right" :size="16" class="mobile-drawer__chevron" />
            </RouterLink>
          </div>

          <div class="mobile-drawer__footer">
            <a
              :href="profileData.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mobile-drawer__social"
            >
              <BaseIcon name="github" :size="18" />
              <span>{{ profileData.githubHandle }}</span>
            </a>
            <a :href="`mailto:${profileData.email}`" class="mobile-drawer__social">
              <BaseIcon name="mail" :size="18" />
              <span>{{ profileData.email }}</span>
            </a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-navbar);
  height: var(--navbar-height);
  display: flex;
  align-items: center;
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out),
    backdrop-filter var(--duration-base) var(--ease-out);
}

.navbar--scrolled {
  background-color: var(--bg-elevated);
  border-bottom-color: var(--border-subtle);
  backdrop-filter: blur(14px);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.navbar__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
}

.navbar__monogram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  color: #ffffff;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  box-shadow: var(--shadow-sm);
}

.navbar__brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.navbar__name {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--text-primary);
}

.navbar__role {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.navbar__nav {
  display: none;
  align-items: center;
  gap: var(--space-1);
}

@media (min-width: 860px) {
  .navbar__nav {
    display: flex;
  }
}

.navbar__link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.45rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.navbar__link:hover {
  color: var(--text-primary);
  background-color: var(--bg-secondary);
}

.navbar__link--active {
  color: var(--accent-primary);
  background-color: var(--accent-primary-soft);
}

.navbar__link-index {
  font-size: 0.72rem;
  color: var(--accent-primary);
  opacity: 0.8;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.navbar__menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  color: var(--text-primary);
}

@media (min-width: 860px) {
  .navbar__menu-btn {
    display: none;
  }
}

.mobile-drawer {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
  background-color: rgba(2, 6, 23, 0.62);
  backdrop-filter: blur(6px);
  display: flex;
  justify-content: flex-end;
}

.mobile-drawer__panel {
  width: min(85vw, 320px);
  height: 100%;
  background-color: var(--bg-surface);
  border-left: 1px solid var(--border-subtle);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-6);
}

.mobile-drawer__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
}

.mobile-drawer__heading {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--accent-primary);
}

.mobile-drawer__links {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  flex: 1;
}

.mobile-drawer__link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  font-weight: 500;
  color: var(--text-secondary);
  border: 1px solid transparent;
}

.mobile-drawer__link--active {
  color: var(--accent-primary);
  background-color: var(--accent-primary-soft);
  border-color: var(--accent-primary-border);
}

.mobile-drawer__index {
  font-size: var(--text-xs);
  color: var(--accent-primary);
}

.mobile-drawer__chevron {
  margin-left: auto;
  opacity: 0.55;
}

.mobile-drawer__footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-subtle);
}

.mobile-drawer__social {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--text-secondary);
}
</style>
