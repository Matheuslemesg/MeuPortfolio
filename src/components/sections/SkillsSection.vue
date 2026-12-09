<script setup lang="ts">
import { computed, ref } from 'vue'
import { skillFilters, skillsData } from '@/data/skills'
import type { SkillCategory } from '@/types/portfolio'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const activeCategory = ref<SkillCategory>('all')
const searchQuery = ref('')

const categoryCounts = computed<Record<SkillCategory, number>>(() => {
  const counts: Record<SkillCategory, number> = {
    all: skillsData.length,
    frontend: 0,
    backend: 0,
    qa: 0,
    'bi-tools': 0,
  }
  for (const skill of skillsData) {
    counts[skill.category] += 1
  }
  return counts
})

const filteredSkills = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return skillsData.filter((skill) => {
    const matchesCategory =
      activeCategory.value === 'all' || skill.category === activeCategory.value
    const matchesQuery =
      !query ||
      skill.name.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query) ||
      skill.categoryLabel.toLowerCase().includes(query) ||
      skill.level.toLowerCase().includes(query)
    return matchesCategory && matchesQuery
  })
})

function resetFilters(): void {
  activeCategory.value = 'all'
  searchQuery.value = ''
}
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <SectionHeader
        index="03"
        eyebrow="Skills"
        title="Competências técnicas e ferramentas"
        subtitle="Filtre por especialidade ou busque uma tecnologia para visualizar minha experiência prática e nível de proficiência."
      />

      <div class="skills__toolbar">
        <div class="skills__tabs" role="tablist" aria-label="Filtrar competências por categoria">
          <button
            v-for="filter in skillFilters"
            :key="filter.id"
            type="button"
            role="tab"
            :aria-selected="activeCategory === filter.id"
            :class="['skills__tab', { 'skills__tab--active': activeCategory === filter.id }]"
            @click="activeCategory = filter.id"
          >
            <span>{{ filter.label }}</span>
            <span class="skills__tab-count mono">{{ categoryCounts[filter.id] }}</span>
          </button>
        </div>

        <label class="skills__search">
          <span class="sr-only">Buscar competência</span>
          <BaseIcon name="search" :size="16" class="skills__search-icon" />
          <input
            v-model="searchQuery"
            type="search"
            class="skills__search-input"
            placeholder="Buscar tecnologia..."
          />
          <button
            v-if="searchQuery"
            type="button"
            class="skills__search-clear"
            aria-label="Limpar busca"
            @click="searchQuery = ''"
          >
            <BaseIcon name="close" :size="14" />
          </button>
        </label>
      </div>

      <TransitionGroup
        v-if="filteredSkills.length > 0"
        name="skill-grid"
        tag="div"
        class="skills__grid"
      >
        <article
          v-for="skill in filteredSkills"
          :key="skill.id"
          class="skill-card surface-card surface-card--interactive"
        >
          <div class="skill-card__head">
            <h3 class="skill-card__name">{{ skill.name }}</h3>
            <BaseBadge
              :variant="
                skill.level === 'Competente'
                  ? 'accent'
                  : skill.level === 'Prática diária'
                    ? 'secondary'
                    : 'neutral'
              "
              mono
            >
              {{ skill.level }}
            </BaseBadge>
          </div>

          <p class="skill-card__desc">{{ skill.description }}</p>

          <div class="skill-card__footer">
            <span class="skill-card__cat mono">{{ skill.categoryLabel }}</span>
            <div class="skill-card__meter" :aria-label="`Nível: ${skill.level}`">
              <span
                v-for="bar in 3"
                :key="bar"
                :class="[
                  'skill-card__bar',
                  { 'skill-card__bar--filled': bar <= skill.levelRank },
                ]"
              />
            </div>
          </div>
        </article>
      </TransitionGroup>

      <div v-else class="skills__empty surface-card">
        <p class="skills__empty-text">
          Nenhuma competência encontrada para "{{ searchQuery }}".
        </p>
        <button type="button" class="skills__empty-btn" @click="resetFilters">
          Limpar filtros
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills__toolbar {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

@media (min-width: 860px) {
  .skills__toolbar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.skills__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.skills__tab {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.52rem 0.92rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  color: var(--text-secondary);
  font-size: var(--text-sm);
  font-weight: 500;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.skills__tab:hover {
  border-color: var(--accent-primary-border);
  color: var(--text-primary);
}

.skills__tab--active {
  background-color: var(--accent-primary);
  border-color: var(--accent-primary);
  color: var(--text-on-accent);
}

.skills__tab-count {
  font-size: 0.7rem;
  opacity: 0.85;
}

.skills__search {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 280px;
}

.skills__search-icon {
  position: absolute;
  left: 0.85rem;
  color: var(--text-muted);
  pointer-events: none;
}

.skills__search-input {
  width: 100%;
  height: 40px;
  padding: 0 2.2rem 0 2.45rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  font-size: var(--text-sm);
  color: var(--text-primary);
  transition: border-color var(--duration-fast) var(--ease-out);
}

.skills__search-input::placeholder {
  color: var(--text-muted);
}

.skills__search-input:focus {
  outline: none;
  border-color: var(--accent-primary);
}

.skills__search-clear {
  position: absolute;
  right: 0.65rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--text-muted);
}

.skills__search-clear:hover {
  color: var(--text-primary);
  background-color: var(--bg-secondary);
}

.skills__grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 600px) {
  .skills__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 980px) {
  .skills__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.skill-card {
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
}

.skill-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.skill-card__name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
}

.skill-card__desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.55;
  flex: 1;
}

.skill-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--border-subtle);
}

.skill-card__cat {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.skill-card__meter {
  display: inline-flex;
  gap: 4px;
}

.skill-card__bar {
  width: 14px;
  height: 5px;
  border-radius: var(--radius-full);
  background-color: var(--border-subtle);
}

.skill-card__bar--filled {
  background-color: var(--accent-primary);
}

.skills__empty {
  padding: var(--space-8);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.skills__empty-text {
  color: var(--text-secondary);
}

.skills__empty-btn {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-primary);
  text-decoration: underline;
}
</style>
