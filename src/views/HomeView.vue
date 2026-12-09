<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { projectsData } from '@/data/projects'
import type { ProjectItem } from '@/types/portfolio'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import EducationSection from '@/components/sections/EducationSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import ProjectModal from '@/components/ui/ProjectModal.vue'

const route = useRoute()
const router = useRouter()

const activeProject = computed<ProjectItem | null>(() => {
  const slug = route.params.slug
  if (typeof slug !== 'string') return null
  return projectsData.find((p) => p.slug === slug) ?? null
})

function openProject(project: ProjectItem): void {
  router.push({ name: 'projeto-detalhe', params: { slug: project.slug } })
}

function closeProject(): void {
  router.push({ name: 'projetos' })
}
</script>

<template>
  <main id="conteudo-principal">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <ProjectsSection @select-project="openProject" />
    <EducationSection />
    <ContactSection />

    <ProjectModal :project="activeProject" @close="closeProject" />
  </main>
</template>
