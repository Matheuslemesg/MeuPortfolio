<script setup lang="ts">
import { RouterView } from 'vue-router'
import { sectionIds } from '@/data/profile'
import { useScrollSpy } from '@/composables/useScrollSpy'
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'

const { activeSection } = useScrollSpy(sectionIds, 'inicio')

function skipToMain(): void {
  const main = document.getElementById('conteudo-principal')
  if (main) {
    main.setAttribute('tabindex', '-1')
    main.focus({ preventScroll: false })
  }
}
</script>

<template>
  <a href="#conteudo-principal" class="skip-link" @click.prevent="skipToMain">
    Pular para o conteúdo principal
  </a>
  <TheNavbar :active-section="activeSection" />
  <RouterView />
  <TheFooter />
</template>
