<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import type { ProjectItem } from '@/types/portfolio'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'

const props = defineProps<{
  project: ProjectItem | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.project) {
    emit('close')
  }
}

watch(
  () => props.project,
  (current) => {
    if (typeof document === 'undefined') return
    if (current) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeydown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="project"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`modal-title-${project.slug}`"
        @click.self="emit('close')"
      >
        <div class="modal-dialog surface-card">
          <div class="modal-dialog__header">
            <div class="modal-dialog__meta">
              <BaseBadge :variant="project.accent === 'primary' ? 'accent' : 'secondary'" mono>
                {{ project.category }}
              </BaseBadge>
              <span class="modal-dialog__period mono">{{ project.period }}</span>
            </div>
            <button
              type="button"
              class="modal-dialog__close"
              aria-label="Fechar detalhes do projeto"
              @click="emit('close')"
            >
              <BaseIcon name="close" :size="20" />
            </button>
          </div>

          <div class="modal-dialog__body">
            <h3 :id="`modal-title-${project.slug}`" class="modal-dialog__title">
              {{ project.title }}
            </h3>
            <p class="modal-dialog__subtitle">{{ project.subtitle }} — {{ project.context }}</p>

            <div class="modal-dialog__grid">
              <div class="modal-dialog__block">
                <h4 class="modal-dialog__label mono">Desafio</h4>
                <p class="modal-dialog__text">{{ project.challenge }}</p>
              </div>
              <div class="modal-dialog__block">
                <h4 class="modal-dialog__label mono">Solução Técnica</h4>
                <p class="modal-dialog__text">{{ project.solution }}</p>
              </div>
            </div>

            <div class="modal-dialog__deliverables">
              <h4 class="modal-dialog__label mono">Principais Entregas</h4>
              <ul class="modal-dialog__list">
                <li v-for="item in project.deliverables" :key="item" class="modal-dialog__list-item">
                  <BaseIcon name="check" :size="16" class="modal-dialog__check" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div class="modal-dialog__stack">
              <h4 class="modal-dialog__label mono">Tecnologias Utilizadas</h4>
              <div class="modal-dialog__tags">
                <BaseBadge v-for="tech in project.technologies" :key="tech" variant="neutral" mono>
                  {{ tech }}
                </BaseBadge>
              </div>
            </div>
          </div>

          <div class="modal-dialog__footer">
            <BaseButton v-if="project.repoUrl" :href="project.repoUrl" external variant="primary">
              <BaseIcon name="github" :size="16" />
              <span>Ver no GitHub</span>
            </BaseButton>
            <BaseButton variant="secondary" @click="emit('close')">Fechar</BaseButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background-color: rgba(2, 6, 23, 0.7);
  backdrop-filter: blur(8px);
}

.modal-dialog {
  width: 100%;
  max-width: 720px;
  max-height: min(88vh, 820px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.modal-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-5) var(--space-6);
  border-bottom: 1px solid var(--border-subtle);
}

.modal-dialog__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.modal-dialog__period {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.modal-dialog__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.modal-dialog__close:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background-color: var(--bg-secondary);
}

.modal-dialog__body {
  padding: var(--space-6);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.modal-dialog__title {
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--text-primary);
}

.modal-dialog__subtitle {
  margin-top: calc(var(--space-4) * -1);
  color: var(--text-secondary);
  font-size: var(--text-sm);
}

.modal-dialog__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 640px) {
  .modal-dialog__grid {
    grid-template-columns: 1fr 1fr;
  }
}

.modal-dialog__block {
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.modal-dialog__label {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
}

.modal-dialog__text {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.65;
}

.modal-dialog__deliverables,
.modal-dialog__stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.modal-dialog__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.modal-dialog__list-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--text-primary);
}

.modal-dialog__check {
  margin-top: 3px;
  color: var(--accent-primary);
}

.modal-dialog__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.modal-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--border-subtle);
  background-color: var(--bg-secondary);
}
</style>
