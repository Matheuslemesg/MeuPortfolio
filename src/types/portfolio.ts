export interface NavItem {
  id: string
  label: string
  to: string
  index: string
}

export interface HighlightMetric {
  value: string
  label: string
  detail: string
}

export interface CorePillar {
  title: string
  description: string
  icon: IconName
  tags: string[]
}

export interface ProfileData {
  name: string
  shortName: string
  monogram: string
  role: string
  tagline: string
  availability: string
  location: string
  email: string
  phoneDisplay: string
  phoneHref: string
  whatsappHref: string
  githubUrl: string
  githubHandle: string
  summaryParagraphs: string[]
  metrics: HighlightMetric[]
  pillars: CorePillar[]
}

export interface ExperienceItem {
  id: string
  period: string
  role: string
  company: string
  stage: string
  summary: string
  highlights: string[]
  technologies: string[]
  isCurrent?: boolean
}

export type SkillCategory =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'qa'
  | 'bi-tools'

export type SkillLevel = 'Competente' | 'Básico' | 'Prática diária'

export interface SkillItem {
  id: string
  name: string
  category: Exclude<SkillCategory, 'all'>
  categoryLabel: string
  level: SkillLevel
  levelRank: number
  description: string
}

export interface SkillFilterOption {
  id: SkillCategory
  label: string
}

export interface ProjectItem {
  slug: string
  title: string
  subtitle: string
  category: string
  period: string
  context: string
  summary: string
  challenge: string
  solution: string
  deliverables: string[]
  technologies: string[]
  accent: 'primary' | 'secondary'
  visualType: 'sst' | 'audiometry' | 'qa' | 'bi'
  repoUrl?: string
}

export interface EducationItem {
  id: string
  year: string
  title: string
  institution: string
  type: string
  description: string
  featured?: boolean
}

export type IconName =
  | 'github'
  | 'mail'
  | 'phone'
  | 'map-pin'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'copy'
  | 'check'
  | 'arrow-up-right'
  | 'arrow-up'
  | 'arrow-right'
  | 'briefcase'
  | 'graduation-cap'
  | 'code'
  | 'layers'
  | 'shield-check'
  | 'database'
  | 'spark'
  | 'search'
  | 'send'
  | 'chevron-right'
